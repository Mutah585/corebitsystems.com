// src/lib/gdpr-cookies.ts
'use client';

import Cookies from 'js-cookie';

/* ============================================================
   TYPES
============================================================ */
export interface GDPRCookieConsent {
  necessary: true; // intentionally strict
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
  timestamp: number;
  version: string;
}

export interface GDPRPreferences {
  language?: string;
  theme?: 'light' | 'dark';
}

export type AnalyticsData =
  | string
  | number
  | boolean
  | string[]
  | number[]
  | Record<string, unknown>
  | null;

/* ============================================================
   CONSTANTS
============================================================ */
const CONSENT_KEY = 'gdpr_consent';
const PREFERENCES_KEY = 'gdpr_preferences';
const SESSION_KEY = 'gdpr_session';

const FALLBACK_VERSION = '2025-01';

// TTL consent — 180 дней (единый источник истины)
const CONSENT_TTL_DAYS = 180;
const CONSENT_TTL_MS = 1000 * 60 * 60 * 24 * CONSENT_TTL_DAYS;

const MAX_COOKIE_SIZE = 4000;

// SameSite policy (универсально и безопасно)
// Если хочешь “жёстко”: поменяй PROD_SAMESITE на 'strict'
const PROD_SAMESITE: 'lax' | 'strict' = 'lax';

const COOKIE_DEFAULTS = {
  path: '/',
  sameSite: (process.env.NODE_ENV === 'production' ? PROD_SAMESITE : 'lax') as
    | 'lax'
    | 'strict',
  secure: process.env.NODE_ENV === 'production',
};

// Strictly necessary cookies (точные имена)
const NECESSARY_COOKIE_NAMES = new Set<string>([
  CONSENT_KEY,
  SESSION_KEY,
  'NEXT_LOCALE',
  'lang',
]);

// Patterns by category (расширяемо)
const COOKIE_PATTERNS = {
  analytics: [/^_ga/, /^_gid/, /^_gat/, /^_ym/, /^_hj/, /^_clck/, /^_pk/],
  marketing: [/^_fb/, /^_fbc/, /^_fbp/, /^_gcl/, /^_uetsid/],
  preferences: [new RegExp(`^${PREFERENCES_KEY}$`)],
};

/* ============================================================
   UTILS
============================================================ */
const isBrowser = () => typeof window !== 'undefined';

const safeJSONParse = <T>(value?: string): T | null => {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
};

const safeJSONStringify = (value: unknown): string | null => {
  try {
    return JSON.stringify(value);
  } catch {
    return null;
  }
};

/**
 * Domain candidates for removal.
 * NOTE: без Public Suffix List нельзя идеально определить eTLD+1.
 * Мы делаем универсально: пробуем домены, оставляя минимум 2 лейбла.
 */
const getDomainCandidates = (hostname: string): string[] => {
  const parts = hostname.split('.').filter(Boolean);
  if (parts.length < 2) return [];

  const candidates: string[] = [];
  for (let i = 0; i <= parts.length - 2; i++) {
    candidates.push(parts.slice(i).join('.')); // a.b.c -> a.b.c, b.c
  }

  // уникализируем
  return Array.from(new Set(candidates));
};

/* ============================================================
   MANAGER
============================================================ */
class GDPRCookieManager {
  private policyVersion = FALLBACK_VERSION;

  // Cross-tab sync safety
  private storageListenerRegistered = false;
  private lastAppliedTs = 0;

  /* --------------------------------------------------------
     CONFIG
  -------------------------------------------------------- */
  setPolicyVersion(version?: string) {
    if (version) this.policyVersion = version;
  }

  /* --------------------------------------------------------
     INIT
  -------------------------------------------------------- */
  initialize(version?: string): GDPRCookieConsent {
    if (!isBrowser()) return this.getDefaultConsent();

    if (version) this.setPolicyVersion(version);

    this.listenStorage();

    const consent = this.getConsent();
    this.ensureSessionCookie();
    this.applyConsent(consent, { source: 'init' });

    return consent;
  }

  /* --------------------------------------------------------
     DEFAULTS
  -------------------------------------------------------- */
  private getDefaultConsent(): GDPRCookieConsent {
    return {
      necessary: true,
      analytics: false,
      marketing: false,
      preferences: false,
      timestamp: 0,
      version: this.policyVersion,
    };
  }

  /* --------------------------------------------------------
     CONSENT
  -------------------------------------------------------- */
  getConsent(): GDPRCookieConsent {
    if (!isBrowser()) return this.getDefaultConsent();

    const stored = Cookies.get(CONSENT_KEY);
    const parsed = safeJSONParse<GDPRCookieConsent>(stored);

    if (parsed) return parsed;

    // corrupted cookie → remove once
    if (stored) {
      Cookies.remove(CONSENT_KEY, { path: '/' });
      if (process.env.NODE_ENV !== 'production') {
        console.warn('GDPR: corrupted consent cookie removed');
      }
    }

    return this.getDefaultConsent();
  }

  setConsent(
    consent: Omit<GDPRCookieConsent, 'timestamp' | 'version'>
  ): GDPRCookieConsent {
    if (!isBrowser()) return this.getDefaultConsent();

    const now = Date.now();

    const newConsent: GDPRCookieConsent = {
      ...consent,
      necessary: true,
      timestamp: now,
      version: this.policyVersion,
    };

    Cookies.set(CONSENT_KEY, JSON.stringify(newConsent), {
      ...COOKIE_DEFAULTS,
      expires: CONSENT_TTL_DAYS,
    });

    // cleanup + events + multi-tab broadcast
    this.cleanupNonEssentialCookies(newConsent);
    this.applyConsent(newConsent, { source: 'local' });
    this.broadcastConsent(newConsent, now);

    return newConsent;
  }

  /* --------------------------------------------------------
     BANNER LOGIC
  -------------------------------------------------------- */
  shouldShowBanner(): boolean {
    if (!isBrowser()) return false;

    const consent = this.getConsent();

    if (!consent.timestamp) return true;
    if (consent.version !== this.policyVersion) return true;
    if (Date.now() - consent.timestamp > CONSENT_TTL_MS) return true;

    return false;
  }

  /* --------------------------------------------------------
     EVENTS
  -------------------------------------------------------- */
  private applyConsent(
    consent: GDPRCookieConsent,
    meta?: { source?: 'init' | 'local' | 'storage' }
  ): void {
    if (!isBrowser()) return;

    // last-write-wins guard (also protects against replays)
    const ts = consent.timestamp || 0;
    if (ts && ts < this.lastAppliedTs) return;
    if (ts) this.lastAppliedTs = ts;

    // Always notify: updated
    window.dispatchEvent(
      new CustomEvent('gdpr:consent-updated', {
        detail: { consent, source: meta?.source ?? 'unknown' },
      })
    );

    // Analytics on/off
    window.dispatchEvent(
      new CustomEvent(
        consent.analytics ? 'gdpr:analytics-enabled' : 'gdpr:analytics-disabled',
        { detail: consent }
      )
    );

    // Marketing on/off
    window.dispatchEvent(
      new CustomEvent(
        consent.marketing ? 'gdpr:marketing-enabled' : 'gdpr:marketing-disabled',
        { detail: consent }
      )
    );

    // Preferences on/off (useful for theme/language UI)
    window.dispatchEvent(
      new CustomEvent(
        consent.preferences
          ? 'gdpr:preferences-enabled'
          : 'gdpr:preferences-disabled',
        { detail: consent }
      )
    );
  }

  /* --------------------------------------------------------
     MULTI-TAB SYNC
  -------------------------------------------------------- */
  private broadcastConsent(consent: GDPRCookieConsent, ts: number) {
    try {
      localStorage.setItem(
        'gdpr_consent_update',
        JSON.stringify({ consent, ts })
      );

      // ✅ ULTRA: BroadcastChannel (instant cross-tab sync)
      try {
        const bc = new BroadcastChannel('corebit:gdpr');
        bc.postMessage({ type: 'gdpr_consent_update', consent, ts });
        bc.close();
      } catch {
        // ignore (older browsers)
      }

      // lightweight cleanup
      setTimeout(() => {
        try {
          localStorage.removeItem('gdpr_consent_update');
        } catch {}
      }, 500);
    } catch {}
  }

  private listenStorage() {
    if (!isBrowser() || this.storageListenerRegistered) return;
    this.storageListenerRegistered = true;

    window.addEventListener('storage', (e) => {
      if (e.key !== 'gdpr_consent_update' || !e.newValue) return;

      const payload = safeJSONParse<{
        consent: GDPRCookieConsent;
        ts: number;
      }>(e.newValue);

      if (!payload?.consent || !payload?.ts) return;

      // last write wins: ignore older updates
      const current = this.getConsent();
      const currentTs = current.timestamp || 0;
      if (!currentTs || payload.ts > currentTs) {
        // We do NOT set cookie here (storage is just a signal),
        // cookie itself will already exist if written by other tab.
        this.applyConsent(payload.consent, { source: 'storage' });
      }
    });
  }

  /* --------------------------------------------------------
     SESSION (STRICTLY NECESSARY)
  -------------------------------------------------------- */
  private ensureSessionCookie(): void {
    if (!isBrowser()) return;
    if (Cookies.get(SESSION_KEY)) return;

    Cookies.set(
      SESSION_KEY,
      `sess_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`,
      {
        ...COOKIE_DEFAULTS,
        expires: 1,
      }
    );
  }

  /* --------------------------------------------------------
     COOKIE REMOVAL
  -------------------------------------------------------- */
  private removeCookieEverywhere(name: string) {
    if (!isBrowser()) return;

    // base remove
    Cookies.remove(name, { path: '/' });

    // try host + parent candidates
    try {
      const host = window.location.hostname;
      const candidates = getDomainCandidates(host);

      // remove with explicit domain and with dot-prefixed
      for (const domain of candidates) {
        Cookies.remove(name, { path: '/', domain });
        Cookies.remove(name, { path: '/', domain: `.${domain}` });
      }
    } catch {
      // ignore
    }
  }

  private cleanupNonEssentialCookies(consent: GDPRCookieConsent): void {
    if (!isBrowser()) return;

    const allCookies = Object.keys(Cookies.get());

    allCookies.forEach((name) => {
      if (NECESSARY_COOKIE_NAMES.has(name)) return;

      if (
        !consent.analytics &&
        COOKIE_PATTERNS.analytics.some((rx) => rx.test(name))
      ) {
        this.removeCookieEverywhere(name);
      }

      if (
        !consent.marketing &&
        COOKIE_PATTERNS.marketing.some((rx) => rx.test(name))
      ) {
        this.removeCookieEverywhere(name);
      }

      if (
        !consent.preferences &&
        COOKIE_PATTERNS.preferences.some((rx) => rx.test(name))
      ) {
        this.removeCookieEverywhere(name);
      }
    });
  }

  /* --------------------------------------------------------
     ANALYTICS (SAFE)
  -------------------------------------------------------- */
  setAnalyticsData(key: string, value: AnalyticsData): boolean {
    if (!isBrowser()) return false;

    const consent = this.getConsent();
    if (!consent.analytics) return false;

    const serialized = safeJSONStringify(value);
    if (!serialized) {
      if (process.env.NODE_ENV !== 'production') {
        console.warn('GDPR: analytics data not serializable');
      }
      return false;
    }

    if (serialized.length > MAX_COOKIE_SIZE) {
      if (process.env.NODE_ENV !== 'production') {
        console.warn('GDPR: analytics data too large, refused');
      }
      return false;
    }

    Cookies.set(key, serialized, {
      ...COOKIE_DEFAULTS,
      expires: 30,
    });

    return true;
  }

  getAnalyticsData<T = AnalyticsData>(key: string): T | null {
    if (!isBrowser()) return null;

    const consent = this.getConsent();
    if (!consent.analytics) return null;

    return safeJSONParse<T>(Cookies.get(key));
  }

  /* --------------------------------------------------------
     PREFERENCES
  -------------------------------------------------------- */
  setPreferences(prefs: GDPRPreferences): boolean {
    if (!isBrowser()) return false;

    const consent = this.getConsent();
    if (!consent.preferences) return false;

    const serialized = safeJSONStringify(prefs);
    if (!serialized) {
      if (process.env.NODE_ENV !== 'production') {
        console.warn('GDPR: preferences not serializable');
      }
      return false;
    }

    if (serialized.length > MAX_COOKIE_SIZE) {
      if (process.env.NODE_ENV !== 'production') {
        console.warn('GDPR: preferences too large, refused');
      }
      return false;
    }

    Cookies.set(PREFERENCES_KEY, serialized, {
      ...COOKIE_DEFAULTS,
      expires: 30,
    });

    return true;
  }

  getPreferences(): GDPRPreferences {
    if (!isBrowser()) return {};

    const consent = this.getConsent();
    if (!consent.preferences) return {};

    return safeJSONParse<GDPRPreferences>(Cookies.get(PREFERENCES_KEY)) ?? {};
  }

  /* --------------------------------------------------------
     GDPR RIGHTS
  -------------------------------------------------------- */
  clearAllUserData(options?: { keepConsent?: boolean }) {
    if (!isBrowser()) return;

    Object.keys(Cookies.get()).forEach((name) => {
      this.removeCookieEverywhere(name);
    });

    if (options?.keepConsent) {
      this.setConsent({
        necessary: true,
        analytics: false,
        marketing: false,
        preferences: false,
      });
    }
  }

  exportUserData() {
    return {
      consent: this.getConsent(),
      preferences: this.getPreferences(),
      cookies: isBrowser() ? Object.keys(Cookies.get()) : [],
      exportedAt: new Date().toISOString(),
    };
  }
}

/* ============================================================
   EXPORT
============================================================ */
export const gdprCookieManager = new GDPRCookieManager();
