/* ============================================================
 * Terms Acceptance Manager
 * ============================================================ */

export type TermsAcceptanceSource =
  | 'gdpr-banner'
  | 'footer'
  | 'modal'
  | 'api'
  | 'unknown';

/* ------------------------------------------------------------
 * Versions
 * ---------------------------------------------------------- */
export const TERMS_VERSIONS = {
  V1_1: 'v1.1',
} as const;

export type TermsVersion =
  typeof TERMS_VERSIONS[keyof typeof TERMS_VERSIONS];

/* ------------------------------------------------------------
 * Record
 * ---------------------------------------------------------- */
export interface TermsAcceptanceRecord {
  accepted: true;
  acceptedAt: string;
  version: TermsVersion;
  source: TermsAcceptanceSource;
}

/* ------------------------------------------------------------
 * Config
 * ---------------------------------------------------------- */
const STORAGE_KEY = 'corebit_terms_acceptance';
const CURRENT_TERMS_VERSION: TermsVersion = TERMS_VERSIONS.V1_1;

/* ------------------------------------------------------------
 * Helpers
 * ---------------------------------------------------------- */
function nowISO(): string {
  return new Date().toISOString();
}

function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

/* ------------------------------------------------------------
 * Read
 * ---------------------------------------------------------- */
export function getTermsAcceptance(): TermsAcceptanceRecord | null {
  if (!isBrowser()) return null;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as TermsAcceptanceRecord;

    if (
      parsed.accepted === true &&
      typeof parsed.acceptedAt === 'string' &&
      typeof parsed.version === 'string'
    ) {
      return parsed;
    }

    return null;
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------
 * Write
 * ---------------------------------------------------------- */
export function acceptTerms(
  source: TermsAcceptanceSource = 'unknown',
  version: TermsVersion = CURRENT_TERMS_VERSION,
): TermsAcceptanceRecord | null {
  if (!isBrowser()) return null;

  const record: TermsAcceptanceRecord = {
    accepted: true,
    acceptedAt: nowISO(),
    version,
    source,
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(record));

    // 🔔 notify app
    window.dispatchEvent(
      new CustomEvent('terms_accepted', { detail: record }),
    );

    return record;
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------
 * Checks
 * ---------------------------------------------------------- */
export function hasAcceptedTerms(
  expectedVersion: TermsVersion = CURRENT_TERMS_VERSION,
): boolean {
  const record = getTermsAcceptance();
  if (!record) return false;

  return record.accepted === true && record.version === expectedVersion;
}

/* ------------------------------------------------------------
 * Maintenance
 * ---------------------------------------------------------- */
export function clearTermsAcceptance(): void {
  if (!isBrowser()) return;
  localStorage.removeItem(STORAGE_KEY);
}

/* ------------------------------------------------------------
 * Debug
 * ---------------------------------------------------------- */
export function getTermsAcceptanceDebug() {
  return {
    storageKey: STORAGE_KEY,
    currentVersion: CURRENT_TERMS_VERSION,
    record: getTermsAcceptance(),
  };
}
