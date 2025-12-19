'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

import { gdprCookieManager, GDPRCookieConsent } from '@/lib/gdpr-cookies';
import { acceptTerms } from '@/lib/terms-acceptance';
import type { Dictionary } from '@/types/i18n';

import ToggleSwitch from '@/components/ui/ToggleSwitch';
import { motion, AnimatePresence } from 'framer-motion';

/* --------------------------------------------------------
 * Types
 * ------------------------------------------------------ */
type UserConsentSettings = Omit<GDPRCookieConsent, 'timestamp' | 'version'>;

interface GDPRBannerProps {
  t?: Dictionary['gdpr'];
  lang: string;
}

/* --------------------------------------------------------
 * Component
 * ------------------------------------------------------ */
export default function GDPRBanner({ t, lang }: GDPRBannerProps) {
  /* --------------------------------------------------------
   * Fallback dictionary (only if dict not passed)
   * ------------------------------------------------------ */
  const fallback: Dictionary['gdpr'] = {
    banner: {
      title: 'Your privacy matters',
      description: 'We use cookies to improve your experience.',
      privacyLink: 'Privacy Policy',
      cookieLink: 'Cookie Policy',
      settings: 'Settings',
      rejectAll: 'Reject All',
      acceptAll: 'Accept All',
      termsAcceptance:
        'By clicking “Accept All”, you confirm that you have read and agree to our',
    },
    settings: {
      title: 'Privacy Settings',
      description: 'Choose your preferences',
      back: 'Back',
      rejectAll: 'Reject All',
      save: 'Save',
      categories: {
        necessary: {
          title: 'Necessary',
          alwaysOn: 'Always On',
          description: 'Required for the website to function.',
        },
        analytics: {
          title: 'Analytics',
          description: 'Help us improve our website.',
        },
        marketing: {
          title: 'Marketing',
          description: 'Personalized ads and tracking.',
        },
        preferences: {
          title: 'Preferences',
          description: 'Remember your settings and choices.',
        },
      },
    },
  };

  const safeT = t ?? fallback;

  /* --------------------------------------------------------
   * Hydration-safe guards
   * ------------------------------------------------------ */
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  /* --------------------------------------------------------
   * Consent state
   * ------------------------------------------------------ */
  const [consent, setConsent] = useState<UserConsentSettings>({
    necessary: true,
    analytics: false,
    marketing: false,
    preferences: false,
  });

  useEffect(() => {
    setIsMounted(true);

    const current = gdprCookieManager.initialize();
    setConsent({
      necessary: current.necessary,
      analytics: current.analytics,
      marketing: current.marketing,
      preferences: current.preferences,
    });

    if (gdprCookieManager.shouldShowBanner()) {
      setIsVisible(true);
    }
  }, []);

  /* --------------------------------------------------------
   * ULTRA SYNC (multi-tab + intra-tab)
   * ------------------------------------------------------ */
  useEffect(() => {
    if (!isMounted) return;

    const closeBanner = () => {
      setIsVisible(false);
    };

    // Intra-tab: fired by gdprCookieManager.applyConsent(...)
    window.addEventListener(
      'gdpr:consent-updated',
      closeBanner as EventListener
    );

    // Intra-tab: fired by acceptTerms(...)
    window.addEventListener('terms_accepted', closeBanner as EventListener);

    // Cross-tab: storage signal (cookie manager uses localStorage key)
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'gdpr_consent_update' && e.newValue) {
        closeBanner();
      }
    };
    window.addEventListener('storage', onStorage);

    // Cross-tab: BroadcastChannel (ULTRA)
    let bc: BroadcastChannel | null = null;
    try {
      bc = new BroadcastChannel('corebit:gdpr');
      bc.onmessage = (event) => {
        if (event?.data?.type === 'gdpr_consent_update') {
          closeBanner();
        }
      };
    } catch {
      // ignore (older browsers)
    }

    return () => {
      window.removeEventListener(
        'gdpr:consent-updated',
        closeBanner as EventListener
      );
      window.removeEventListener('terms_accepted', closeBanner as EventListener);
      window.removeEventListener('storage', onStorage);

      try {
        bc?.close();
      } catch {
        // ignore
      }
    };
  }, [isMounted]);

  /* --------------------------------------------------------
   * Handlers
   * ------------------------------------------------------ */
  const handleAcceptAll = () => {
    const all: UserConsentSettings = {
      necessary: true,
      analytics: true,
      marketing: true,
      preferences: true,
    };

    gdprCookieManager.setConsent(all);
    setConsent(all);

    // 🔐 Terms acceptance (explicit, source: GDPR banner)
    acceptTerms('gdpr-banner');

    setIsVisible(false);
  };

  const handleRejectAll = () => {
    const none: UserConsentSettings = {
      necessary: true,
      analytics: false,
      marketing: false,
      preferences: false,
    };

    gdprCookieManager.setConsent(none);
    setConsent(none);
    setIsVisible(false);
  };

  const handleSave = () => {
    gdprCookieManager.setConsent(consent);
    setIsVisible(false);
  };

  const toggle = (key: keyof UserConsentSettings) => {
    if (key === 'necessary') return;
    setConsent(prev => ({ ...prev, [key]: !prev[key] }));
  };

  /* --------------------------------------------------------
   * Guards
   * ------------------------------------------------------ */
  if (!isMounted || !isVisible) return null;

  /* --------------------------------------------------------
   * Render
   * ------------------------------------------------------ */
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="gdpr-title"
        aria-describedby="gdpr-desc"
        className="
          fixed bottom-0 left-0 right-0 z-50
          bg-[#0a0a0a]/95 backdrop-blur-xl
          border-t border-white/10
          shadow-[0_-4px_25px_rgba(0,0,0,0.5)]
        "
      >
        <div className="max-w-7xl mx-auto p-6">
          {!showSettings ? (
            /* =================================================
             * MAIN BANNER
             * =============================================== */
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex-1">
                <h3
                  id="gdpr-title"
                  className="text-xl font-semibold text-white mb-2"
                >
                  {safeT.banner.title}
                </h3>

                <p
                  id="gdpr-desc"
                  className="text-sm text-gray-300 mb-3 leading-relaxed"
                >
                  {safeT.banner.description}
                </p>

                {/* Terms acceptance — multilingual */}
                <p className="text-[11px] text-[#777] leading-relaxed mb-3">
                  {safeT.banner.termsAcceptance}{' '}
                  <Link
                    href={`/${lang}/terms`}
                    className="text-[#00C2C2] hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Terms of Use
                  </Link>
                  .
                </p>

                <div className="flex items-center gap-3 text-xs text-[#00C2C2]">
                  <Link
                    href={`/${lang}/privacy`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {safeT.banner.privacyLink}
                  </Link>
                  <span className="text-gray-500">•</span>
                  <Link
                    href={`/${lang}/cookie-policy`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {safeT.banner.cookieLink}
                  </Link>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setShowSettings(true)}
                  className="px-6 py-2 border border-white/15 rounded-lg
                             text-white hover:bg-white/10 transition"
                >
                  {safeT.banner.settings}
                </button>

                <button
                  onClick={handleRejectAll}
                  className="px-6 py-2 border border-white/15 rounded-lg
                             text-white hover:bg-white/10 transition"
                >
                  {safeT.banner.rejectAll}
                </button>

                <button
                  onClick={handleAcceptAll}
                  className="px-6 py-2 bg-[#00C2C2] text-black rounded-lg
                             hover:bg-[#00a0a0] transition"
                >
                  {safeT.banner.acceptAll}
                </button>
              </div>
            </div>
          ) : (
            /* =================================================
             * SETTINGS PANEL
             * =============================================== */
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">
                  {safeT.settings.title}
                </h3>
                <p className="text-sm text-gray-400">
                  {safeT.settings.description}
                </p>
              </div>

              <div className="space-y-4">
                {/* Necessary */}
                <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-semibold">
                        {safeT.settings.categories.necessary.title}
                      </span>
                      <span className="px-2 py-1 bg-white/10 text-gray-300 text-xs rounded">
                        {safeT.settings.categories.necessary.alwaysOn}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 mt-1">
                      {safeT.settings.categories.necessary.description}
                    </p>
                  </div>
                </div>

                {/* Optional categories */}
                {(['analytics', 'marketing', 'preferences'] as const).map(
                  key => (
                    <div
                      key={key}
                      className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl"
                    >
                      <div>
                        <span className="text-white font-semibold">
                          {safeT.settings.categories[key].title}
                        </span>
                        <p className="text-sm text-gray-400 mt-1">
                          {safeT.settings.categories[key].description}
                        </p>
                      </div>

                      <ToggleSwitch
                        checked={consent[key]}
                        onChange={() => toggle(key)}
                        label={safeT.settings.categories[key].title}
                      />
                    </div>
                  )
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
                <button
                  onClick={() => setShowSettings(false)}
                  className="px-6 py-2 border border-white/15 rounded-lg
                             text-white hover:bg-white/5 transition"
                >
                  {safeT.settings.back}
                </button>

                <button
                  onClick={handleRejectAll}
                  className="px-6 py-2 border border-white/15 rounded-lg
                             text-white hover:bg-white/5 transition"
                >
                  {safeT.settings.rejectAll}
                </button>

                <button
                  onClick={handleSave}
                  className="flex-1 px-6 py-2 bg-[#00C2C2] text-black
                             rounded-lg hover:bg-[#00a0a0] transition"
                >
                  {safeT.settings.save}
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
