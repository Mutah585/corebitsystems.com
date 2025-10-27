// src/components/GDPRBanner.tsx
'use client'
import { useState, useEffect } from 'react'
import { gdprCookieManager, GDPRCookieConsent } from '@/lib/gdpr-cookies'

// Создаем тип для пользовательских настроек (без служебных полей)
type UserConsentSettings = Omit<GDPRCookieConsent, 'timestamp' | 'version'>

export default function GDPRBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [consent, setConsent] = useState<UserConsentSettings>({
    necessary: true,
    analytics: false,
    marketing: false,
    preferences: false,
  })

  useEffect(() => {
    // Инициализируем менеджер и проверяем статус согласия
    const currentConsent = gdprCookieManager.initialize()
    
    // Извлекаем только пользовательские настройки
    const userSettings: UserConsentSettings = {
      necessary: currentConsent.necessary,
      analytics: currentConsent.analytics,
      marketing: currentConsent.marketing,
      preferences: currentConsent.preferences,
    }
    
    setConsent(userSettings)

    // Показываем баннер только если согласие не было дано ранее
    // Используем метод shouldShowBanner из менеджера
    if (gdprCookieManager.shouldShowBanner()) {
      setIsVisible(true)
    }
  }, [])

  const handleAcceptAll = () => {
    const newConsent: UserConsentSettings = {
      necessary: true,
      analytics: true,
      marketing: true,
      preferences: true,
    }
    
    gdprCookieManager.setConsent(newConsent)
    setConsent(newConsent)
    setIsVisible(false)
  }

  const handleSavePreferences = () => {
    gdprCookieManager.setConsent(consent)
    setIsVisible(false)
  }

  const handleRejectAll = () => {
    const newConsent: UserConsentSettings = {
      necessary: true, // Обязательные всегда true
      analytics: false,
      marketing: false,
      preferences: false,
    }
    
    gdprCookieManager.setConsent(newConsent)
    setConsent(newConsent)
    setIsVisible(false)
  }

  const toggleCategory = (category: keyof UserConsentSettings) => {
    if (category === 'necessary') return // Нельзя отключить обязательные
    
    setConsent(prev => ({
      ...prev,
      [category]: !prev[category]
    }))
  }

  // Обработчик изменения чекбокса
  const handleCheckboxChange = (category: keyof UserConsentSettings) => (e: React.ChangeEvent<HTMLInputElement>) => {
    if (category === 'necessary') return // Нельзя отключить обязательные
    
    setConsent(prev => ({
      ...prev,
      [category]: e.target.checked
    }))
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-50 animate-in slide-in-from-bottom duration-300">
      <div className="max-w-7xl mx-auto p-6">
        {/* Основное сообщение */}
        {!showSettings ? (
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Ваша конфиденциальность важна для нас
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Мы используем файлы cookie для улучшения работы сайта, анализа трафика и персонализации контента. 
                Некоторые из них необходимы для работы сайта, другие помогают нам улучшать ваш опыт.
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <a 
                  href="/privacy-policy" 
                  className="text-[#00C2C2] hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Политика конфиденциальности
                </a>
                <span>•</span>
                <a 
                  href="/cookie-policy" 
                  className="text-[#00C2C2] hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Политика использования cookie
                </a>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setShowSettings(true)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Настроить
              </button>
              <button
                onClick={handleRejectAll}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Отклонить все
              </button>
              <button
                onClick={handleAcceptAll}
                className="px-6 py-2 bg-[#00C2C2] text-white rounded-lg hover:bg-[#00a8a8] transition-colors"
              >
                Принять все
              </button>
            </div>
          </div>
        ) : (
          /* Расширенные настройки */
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Настройки конфиденциальности
              </h3>
              <p className="text-sm text-gray-600">
                Выберите, какие типы cookie вы разрешаете использовать
              </p>
            </div>

            <div className="space-y-4">
              {/* Обязательные cookie */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-semibold text-gray-900">Обязательные</span>
                    <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded">Всегда включено</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Эти cookie необходимы для работы сайта. Без них некоторые функции могут быть недоступны.
                  </p>
                </div>
                {/* Кастомный отмеченный чекбокс */}
                <div 
                  className="w-5 h-5 bg-[#00C2C2] border border-[#00C2C2] rounded flex items-center justify-center"
                  title="Обязательные cookie всегда включены"
                  aria-label="Обязательные cookie всегда включены"
                >
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>

              {/* Аналитические cookie */}
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-semibold text-gray-900">Аналитические</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Помогают нам понимать, как посетители взаимодействуют с сайтом, чтобы мы могли улучшать его работу.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={consent.analytics}
                  onChange={handleCheckboxChange('analytics')}
                  className="w-5 h-5 text-[#00C2C2] bg-gray-100 border-gray-300 rounded focus:ring-[#00C2C2] cursor-pointer"
                  title="Включить аналитические cookie"
                  aria-label="Включить аналитические cookie"
                  id="analytics-cookie"
                />
              </div>

              {/* Маркетинговые cookie */}
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-semibold text-gray-900">Маркетинговые</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Используются для отслеживания посетителей на сайтах с целью показа релевантной рекламы.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={consent.marketing}
                  onChange={handleCheckboxChange('marketing')}
                  className="w-5 h-5 text-[#00C2C2] bg-gray-100 border-gray-300 rounded focus:ring-[#00C2C2] cursor-pointer"
                  title="Включить маркетинговые cookie"
                  aria-label="Включить маркетинговые cookie"
                  id="marketing-cookie"
                />
              </div>

              {/* Предпочтения cookie */}
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-semibold text-gray-900">Предпочтения</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Позволяют сайту запоминать сделанные вами выборы (язык, регион, настройки отображения).
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={consent.preferences}
                  onChange={handleCheckboxChange('preferences')}
                  className="w-5 h-5 text-[#00C2C2] bg-gray-100 border-gray-300 rounded focus:ring-[#00C2C2] cursor-pointer"
                  title="Включить cookie предпочтений"
                  aria-label="Включить cookie предпочтений"
                  id="preferences-cookie"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => setShowSettings(false)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Назад
              </button>
              <button
                onClick={handleRejectAll}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Отклонить все
              </button>
              <button
                onClick={handleSavePreferences}
                className="flex-1 px-6 py-2 bg-[#00C2C2] text-white rounded-lg hover:bg-[#00a8a8] transition-colors"
              >
                Сохранить настройки
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}