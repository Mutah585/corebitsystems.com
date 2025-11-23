// src/components/GDPRBanner.tsx
'use client'

import { useState, useEffect } from 'react'
import { gdprCookieManager, GDPRCookieConsent } from '@/lib/gdpr-cookies'
import type { Dictionary } from '@/types/i18n'

type UserConsentSettings = Omit<GDPRCookieConsent, 'timestamp' | 'version'>

interface GDPRBannerProps {
  t?: Dictionary['gdpr'] // ← ? — защита
  lang: string
}

export default function GDPRBanner({ t, lang }: GDPRBannerProps) {
  // ЗАЩИТА: если t или t.gdpr нет — используем fallback
  const fallback = {
    banner: {
      title: 'Your privacy matters',
      description: 'We use cookies to improve your experience.',
      privacyLink: 'Privacy Policy',
      cookieLink: 'Cookie Policy',
      settings: 'Settings',
      rejectAll: 'Reject All',
      acceptAll: 'Accept All',
    },
    settings: {
      title: 'Privacy Settings',
      description: 'Choose your preferences',
      back: 'Back',
      rejectAll: 'Reject All',
      save: 'Save',
      categories: {
        necessary: { title: 'Necessary', alwaysOn: 'Always On', description: 'Required for site to work.' },
        analytics: { title: 'Analytics', description: 'Help us improve the site.' },
        marketing: { title: 'Marketing', description: 'Personalized ads.' },
        preferences: { title: 'Preferences', description: 'Remember your settings.' },
      },
    },
  }

  const safeT = t ?? fallback

  const [isVisible, setIsVisible] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [consent, setConsent] = useState<UserConsentSettings>({
    necessary: true,
    analytics: false,
    marketing: false,
    preferences: false,
  })

  useEffect(() => {
    const current = gdprCookieManager.initialize()
    setConsent({
      necessary: current.necessary,
      analytics: current.analytics,
      marketing: current.marketing,
      preferences: current.preferences,
    })
    if (gdprCookieManager.shouldShowBanner()) {
      setIsVisible(true)
    }
  }, [])

  const handleAcceptAll = () => {
    const all = { necessary: true, analytics: true, marketing: true, preferences: true }
    gdprCookieManager.setConsent(all)
    setConsent(all)
    setIsVisible(false)
  }

  const handleSave = () => {
    gdprCookieManager.setConsent(consent)
    setIsVisible(false)
  }

  const handleRejectAll = () => {
    const none = { necessary: true, analytics: false, marketing: false, preferences: false }
    gdprCookieManager.setConsent(none)
    setConsent(none)
    setIsVisible(false)
  }

  const toggle = (key: keyof UserConsentSettings) => {
    if (key === 'necessary') return
    setConsent(prev => ({ ...prev, [key]: !prev[key] }))
  }

  if (!isVisible) return null

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="gdpr-title"
      aria-describedby="gdpr-desc"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-50"
    >
      <div className="max-w-7xl mx-auto p-6">
        {!showSettings ? (
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex-1">
              <h3 id="gdpr-title" className="text-lg font-semibold text-gray-900 mb-2">
                {safeT.banner.title}
              </h3>
              <p id="gdpr-desc" className="text-sm text-gray-600 mb-4">
                {safeT.banner.description}
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-500">
  <a
    href={`/${lang}/privacy`}
    className="text-[#00C2C2] hover:underline"
    target="_blank"
    rel="noopener"
  >
    {safeT.banner.privacyLink}
  </a>
  <span>•</span>
  <a
    href={`/${lang}/cookie-policy`}
    className="text-[#00C2C2] hover:underline"
    target="_blank"
    rel="noopener"
  >
    {safeT.banner.cookieLink}
  </a>
</div>

            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={() => setShowSettings(true)} className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                {safeT.banner.settings}
              </button>
              <button onClick={handleRejectAll} className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                {safeT.banner.rejectAll}
              </button>
              <button onClick={handleAcceptAll} className="px-6 py-2 bg-[#00C2C2] text-white rounded-lg hover:bg-[#00a8a8]">
                {safeT.banner.acceptAll}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{safeT.settings.title}</h3>
              <p className="text-sm text-gray-600">{safeT.settings.description}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-semibold text-gray-900">{safeT.settings.categories.necessary.title}</span>
                    <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded">
                      {safeT.settings.categories.necessary.alwaysOn}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{safeT.settings.categories.necessary.description}</p>
                </div>
                <div className="w-5 h-5 bg-[#00C2C2] rounded flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>

              {(['analytics', 'marketing', 'preferences'] as const).map(key => (
                <div key={key} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex-1">
                    <span className="font-semibold text-gray-900">{safeT.settings.categories[key].title}</span>
                    <p className="text-sm text-gray-600">{safeT.settings.categories[key].description}</p>
                  </div>
                  <input
  id={`gdpr-${key}`}
  type="checkbox"
  checked={consent[key]}
  onChange={() => toggle(key)}
  aria-label={safeT.settings.categories[key].title}
  className="w-5 h-5 text-[#00C2C2] rounded focus:ring-[#00C2C2] cursor-pointer"
/>
<label htmlFor={`gdpr-${key}`} className="sr-only">
  {safeT.settings.categories[key].title}
</label>

                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
              <button onClick={() => setShowSettings(false)} className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                {safeT.settings.back}
              </button>
              <button onClick={handleRejectAll} className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                {safeT.settings.rejectAll}
              </button>
              <button onClick={handleSave} className="flex-1 px-6 py-2 bg-[#00C2C2] text-white rounded-lg hover:bg-[#00a8a8]">
                {safeT.settings.save}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
