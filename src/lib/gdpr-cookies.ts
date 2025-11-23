// src/lib/gdpr-cookies.ts
import Cookies from 'js-cookie'

export interface GDPRCookieConsent {
  necessary: boolean
  analytics: boolean
  marketing: boolean
  preferences: boolean
  timestamp: number
  version: string
}

export interface GDPRPreferences {
  language?: string
  theme?: 'light' | 'dark'
}

// Типы для аналитических данных
export type AnalyticsData = string[] | number | boolean | object | null

class GDPRCookieManager {
  private readonly CONSENT_KEY = 'gdpr_consent'
  private readonly PREFERENCES_KEY = 'gdpr_preferences'
  private readonly SESSION_KEY = 'gdpr_session'
  private readonly VERSION = '1.0'

  // Инициализация менеджера
  initialize(): GDPRCookieConsent {
    // Устанавливаем обязательные куки сессии
    this.setSessionCookie()
    
    // Возвращаем текущее состояние согласия
    return this.getConsent()
  }

  // Получение текущего согласия
  getConsent(): GDPRCookieConsent {
    try {
      const stored = Cookies.get(this.CONSENT_KEY)
      if (stored) {
        return JSON.parse(stored) as GDPRCookieConsent
      }
    } catch (error) {
      console.warn('Error parsing GDPR consent:', error)
    }

    // Значения по умолчанию (только обязательные включены)
    return {
      necessary: true,
      analytics: false,
      marketing: false,
      preferences: false,
      timestamp: Date.now(),
      version: this.VERSION
    }
  }

  // Сохранение согласия
  setConsent(consent: Partial<GDPRCookieConsent>): GDPRCookieConsent {
    const current = this.getConsent()
    const newConsent: GDPRCookieConsent = {
      ...current,
      ...consent,
      timestamp: Date.now(),
      version: this.VERSION
    }

    // Сохраняем согласие
    Cookies.set(this.CONSENT_KEY, JSON.stringify(newConsent), {
      expires: 365, // 1 год
      sameSite: 'lax',
      path: '/',
      secure: process.env.NODE_ENV === 'production'
    })

    // Очищаем неразрешенные куки
    this.cleanupNonEssentialCookies(newConsent)

    return newConsent
  }

  // Установка обязательной сессионной куки
  private setSessionCookie(): void {
    if (!Cookies.get(this.SESSION_KEY)) {
      const sessionId = `sess_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      Cookies.set(this.SESSION_KEY, sessionId, {
        expires: 1, // 1 день
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production'
      })
    }
  }

  // Очистка неразрешенных куки
  private cleanupNonEssentialCookies(consent: GDPRCookieConsent): void {
    if (!consent.analytics) {
      Cookies.remove('visited_services')
      Cookies.remove('user_analytics')
    }
    
    if (!consent.marketing) {
      Cookies.remove('marketing_tracker')
      Cookies.remove('ad_campaign')
    }
    
    if (!consent.preferences) {
      Cookies.remove(this.PREFERENCES_KEY)
    }
  }

  // Безопасная установка аналитических куки
  setAnalyticsData(key: string, value: AnalyticsData): boolean {
    const consent = this.getConsent()
    if (consent.analytics) {
      Cookies.set(key, JSON.stringify(value), {
        expires: 30,
        sameSite: 'lax',
        path: '/'
      })
      return true
    }
    return false
  }

  // Безопасное получение аналитических данных
  getAnalyticsData<T = AnalyticsData>(key: string): T | null {
    const consent = this.getConsent()
    if (!consent.analytics) return null

    try {
      const data = Cookies.get(key)
      return data ? (JSON.parse(data) as T) : null
    } catch {
      return null
    }
  }

  // Отслеживание посещения сервиса (только с согласием)
  trackServiceVisit(serviceSlug: string): boolean {
    const currentVisits = this.getVisitedServices()
    const updatedVisits = [...currentVisits]
    
    if (!updatedVisits.includes(serviceSlug)) {
      updatedVisits.push(serviceSlug)
    }
    
    return this.setAnalyticsData('visited_services', updatedVisits)
  }

  // Получение истории посещений
  getVisitedServices(): string[] {
    return this.getAnalyticsData<string[]>('visited_services') || []
  }

  // Сохранение предпочтений
  setPreferences(prefs: GDPRPreferences): boolean {
    const consent = this.getConsent()
    if (consent.preferences) {
      Cookies.set(this.PREFERENCES_KEY, JSON.stringify(prefs), {
        expires: 30,
        sameSite: 'lax',
        path: '/'
      })
      return true
    }
    return false
  }

  // Получение предпочтений
  getPreferences(): GDPRPreferences {
    const consent = this.getConsent()
    if (!consent.preferences) return {}

    try {
      const prefs = Cookies.get(this.PREFERENCES_KEY)
      return prefs ? (JSON.parse(prefs) as GDPRPreferences) : {}
    } catch {
      return {}
    }
  }

  // Полная очистка (право на забвение)
  clearAllUserData(): void {
    // Получаем все куки
    const allCookies = document.cookie.split(';')
    
    allCookies.forEach(cookie => {
      const cookieName = cookie.split('=')[0]?.trim()
      if (cookieName) {
        // Удаляем куки, устанавливая прошлую дату expiration
        Cookies.remove(cookieName)
      }
    })
    
    // Устанавливаем только обязательные
    this.setConsent({
      necessary: true,
      analytics: false,
      marketing: false,
      preferences: false
    })
  }

  // Экспорт данных пользователя (право на переносимость)
  exportUserData() {
    const consent = this.getConsent()
    const preferences = this.getPreferences()
    const visitedServices = this.getVisitedServices()
    const sessionId = Cookies.get(this.SESSION_KEY)

    return {
      consent,
      preferences,
      analytics: {
        visitedServices,
        sessionId
      },
      exportedAt: new Date().toISOString()
    }
  }

  // Проверка, нужно ли показывать баннер
  shouldShowBanner(): boolean {
    const consent = this.getConsent()
    // Показываем баннер если:
    // 1. Нет timestamp (первое посещение)
    // 2. Прошло больше 30 дней с последнего согласия
    // 3. Не все категории отключены (пользователь ранее что-то выбирал)
    return !consent.timestamp || 
           Date.now() - consent.timestamp > 2592000000 || // 30 дней
           (!consent.analytics && !consent.marketing && !consent.preferences)
  }
}

// Создаем и экспортируем экземпляр
export const gdprCookieManager = new GDPRCookieManager()
