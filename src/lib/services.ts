// src/lib/services.ts

/* ---------- Types ---------- */

export type ServiceSlug =
  | 'web-development'
  | 'mobile-apps'
  | 'support-maintenance'
  | 'it-integrations'
  | 'packages'

export type ServiceItemKey =
  // Web
  | 'landing-1-page'
  | 'corporate-site-up-to-5-pages'
  | 'online-store'
  // Integrations
  | 'crm-integration'
  | 'api-integration'
  | 'process-automation'
  // Support
  | 'site-technical-support'
  | 'hosting-administration'
  | 'sla-support-priority'
  // Mobile
  | 'mvp-app'
  | 'corporate-app'
  | 'ecommerce-service-app'
  | 'custom-solution'
  // Packages
  | 'start'
  | 'business'
  | 'enterprise'
  | 'mobile'

export interface ServiceItem {
  name: ServiceItemKey
  price: string
  details?: string[]
}

export interface PricingCategory {
  category: string
  items: ServiceItem[]
}

export interface ServiceData {
  title: string
  description: string
  pricing: PricingCategory[]
}

export interface ServiceItemDetails {
  title: string
  description: string
  price: string
  benefits?: string[]
  deliverables?: string[]
}

/* ---------- Helpers ---------- */

export function slugifyItem(input: string): string {
  return input
}

/* ---------- Catalog (cards data for category pages) ---------- */

export const servicesData: Record<ServiceSlug, ServiceData> = {
  'web-development': {
    title: 'Веб‑разработка',
    description: 'Создание сайтов и интернет‑магазинов с акцентом на производительность и удобство.',
    pricing: [
      {
        category: 'Web',
        items: [
          { name: 'landing-1-page', price: 'от 1 500 €', details: ['1 страница', 'Быстрый запуск', 'SEO‑базовый'] },
          { name: 'corporate-site-up-to-5-pages', price: 'от 3 500 €', details: ['До 5 страниц', 'Дизайн под бренд', 'Базовые интеграции'] },
          { name: 'online-store', price: 'от 6 500 €', details: ['Каталог товаров', 'Оплаты и доставки', 'Быстрая корзина'] }
        ]
      }
    ]
  },
  'mobile-apps': {
    title: 'Мобильные приложения',
    description: 'Современные мобильные приложения для iOS и Android.',
    pricing: [
      {
        category: 'Mobile',
        items: [
          { name: 'mvp-app', price: 'от 6 000 €', details: ['MVP', 'Быстрый релиз', 'Базовые экраны'] },
          { name: 'corporate-app', price: 'от 12 000 €', details: ['Роли и доступ', 'Отчётность', 'Интеграции'] },
          { name: 'ecommerce-service-app', price: 'от 18 000 €', details: ['Каталог', 'Заказы', 'Оплаты'] },
          { name: 'custom-solution', price: 'от 25 000 €', details: ['Индивидуальная архитектура', 'Особые интеграции', 'Масштабируемость'] }
        ]
      }
    ]
  },
  'support-maintenance': {
    title: 'Поддержка и обслуживание',
    description: 'Надёжная поддержка сайтов, приложений и хостинга.',
    pricing: [
      {
        category: 'Support',
        items: [
          { name: 'site-technical-support', price: 'от 400 €/мес', details: ['Мониторинг', 'Фикс багов', 'Оптимизация'] },
          { name: 'hosting-administration', price: 'от 300 €/мес', details: ['Сервера', 'Бэкапы', 'Обновления'] },
          { name: 'sla-support-priority', price: 'от 800 €/мес', details: ['SLA', 'Приоритетные заявки', 'Канал связи 24/7'] }
        ]
      }
    ]
  },
  'it-integrations': {
    title: 'IT‑интеграции',
    description: 'CRM и API интеграции для автоматизации бизнеса.',
    pricing: [
      {
        category: 'Integrations',
        items: [
          { name: 'crm-integration', price: 'от 2 500 €', details: ['Синхронизация', 'Pipeline', 'Отчётность'] },
          { name: 'api-integration', price: 'от 3 000 €', details: ['Внешние сервисы', 'Платежи', 'Логирование'] },
          { name: 'process-automation', price: 'от 3 500 €', details: ['Сценарии', 'Webhook', 'Планировщики'] }
        ]
      }
    ]
  },
  packages: {
    title: 'Пакеты услуг',
    description: 'Готовые пакетные решения для вашего успеха.',
    pricing: [
      {
        category: 'Packages',
        items: [
          { name: 'start', price: 'от 2 500 €', details: ['Быстрый запуск', 'Базовый сайт', 'Лёгкая поддержка'] },
          { name: 'business', price: 'от 6 500 €', details: ['Корп. сайт', 'Интеграции', 'Поддержка'] },
          { name: 'enterprise', price: 'от 15 000 €', details: ['Сложная архитектура', 'Безопасность', 'SLA'] },
          { name: 'mobile', price: 'от 9 000 €', details: ['Приложение', 'Публикация', 'Аналитика'] }
        ]
      }
    ]
  }
}

/* ---------- Item details (for item pages) ---------- */

// КЛЮЧЕВОЕ ИЗМЕНЕНИЕ: Partial<Record<...>>
export const serviceItemsData: Record<ServiceSlug, Partial<Record<ServiceItemKey, ServiceItemDetails>>> = {
  'web-development': {
    'landing-1-page': {
      title: 'Лендинг (1 страница)',
      description: 'Быстрый одностраничный сайт для презентации продукта или акции.',
      price: 'от 1 500 €',
      benefits: ['Быстрый релиз', 'Фокус на конверсию', 'Лёгкая поддержка'],
      deliverables: ['UI/UX + верстка', 'Контентные блоки', 'Базовая SEO‑оптимизация']
    },
    'corporate-site-up-to-5-pages': {
      title: 'Корпоративный сайт (до 5 страниц)',
      description: 'Структурированный сайт компании с ключевыми разделами.',
      price: 'от 3 500 €',
      benefits: ['Имидж и доверие', 'Простая навигация', 'Расширяемость'],
      deliverables: ['Главная, О компании, Услуги, Контакты', 'Адаптивная верстка', 'Подключение аналитики']
    },
    'online-store': {
      title: 'Интернет‑магазин',
      description: 'Полноценный e‑commerce с каталогом, корзиной и оплатами.',
      price: 'от 6 500 €',
      benefits: ['Онлайн‑продажи', 'Удобная воронка', 'Интеграции'],
      deliverables: ['Каталог и карточки товара', 'Корзина и оформление', 'Оплаты, доставки, уведомления']
    }
  },
  'mobile-apps': {
    'mvp-app': {
      title: 'MVP (простое приложение)',
      description: 'Минимально жизнеспособный продукт для быстрого выхода на рынок.',
      price: 'от 6 000 €',
      benefits: ['Быстрый запуск', 'Проверка гипотез', 'Оптимальные затраты'],
      deliverables: ['Базовая архитектура', 'Ключевые экраны', 'Публикация в сторах']
    },
    'corporate-app': {
      title: 'Корпоративное приложение',
      description: 'Приложение для внутренних процессов и сотрудников.',
      price: 'от 12 000 €',
      benefits: ['Роли и доступы', 'Отчёты и аналитика', 'Интеграции'],
      deliverables: ['Аккаунты и права', 'Дашборды', 'Интеграция с корпоративными системами']
    },
    'ecommerce-service-app': {
      title: 'Приложение для сервиса/магазина',
      description: 'Продажи, заказы и поддержка клиентов в мобильном формате.',
      price: 'от 18 000 €',
      benefits: ['Каталог и поиск', 'Оплаты и заказы', 'Уведомления'],
      deliverables: ['Каталог и карточки', 'Корзина/заказы', 'Push‑уведомления и аналитика']
    },
    'custom-solution': {
      title: 'Индивидуальное решение',
      description: 'Архитектура и функциональность под уникальные задачи.',
      price: 'от 25 000 €',
      benefits: ['Гибкость', 'Масштабируемость', 'Уникальные интеграции'],
      deliverables: ['Техническое проектирование', 'Кастомные модули', 'DevOps и безопасность']
    }
  },
  'support-maintenance': {
    'site-technical-support': {
      title: 'Техническая поддержка сайта',
      description: 'Регулярное обслуживание и мониторинг сайта.',
      price: 'от 400 €/мес',
      benefits: ['Стабильность', 'Оперативные фиксы', 'Повышение скорости'],
      deliverables: ['Мониторинг', 'Обновления', 'Оптимизация']
    },
    'hosting-administration': {
      title: 'Администрирование хостинга',
      description: 'Настройка серверов, бэкапы и безопасность.',
      price: 'от 300 €/мес',
      benefits: ['Надёжность', 'Предсказуемость', 'Безопасность'],
      deliverables: ['Настройка окружений', 'Бэкапы', 'Обновления']
    },
    'sla-support-priority': {
      title: 'SLA + приоритетная поддержка',
      description: 'Гарантированные сроки реакции и выделенная линия связи.',
      price: 'от 800 €/мес',
      benefits: ['Приоритетность', 'SLA', 'Доступ 24/7'],
      deliverables: ['SLA‑соглашение', 'Приоритетная очередь', 'Выделенный канал']
    }
  },
  'it-integrations': {
    'crm-integration': {
      title: 'CRM интеграция',
      description: 'Интеграция CRM для управления воронкой и данными.',
      price: 'от 2 500 €',
      benefits: ['Синхронизация', 'Автоматизация', 'Отчётность'],
      deliverables: ['Связка с CRM', 'Настройка воронки', 'Поля и отчёты']
    },
    'api-integration': {
      title: 'API интеграция',
      description: 'Подключение внешних сервисов и платёжных систем.',
      price: 'от 3 000 €',
      benefits: ['Расширяемость', 'Надёжный обмен', 'Логирование'],
      deliverables: ['Интеграция API', 'Обработка ошибок', 'Логи и мониторинг']
    },
    'process-automation': {
      title: 'Автоматизация процессов',
      description: 'Сценарии, вебхуки и планировщики для рутины.',
      price: 'от 3 500 €',
      benefits: ['Скорость', 'Снижение ручного труда', 'Прозрачность'],
      deliverables: ['Сценарии', 'Webhook', 'Планировщики задач']
    }
  },
  packages: {
    start: {
      title: 'Старт',
      description: 'Базовый пакет для быстрого запуска.',
      price: 'от 2 500 €',
      benefits: ['Минимальные сроки', 'Бюджетно', 'Просто'],
      deliverables: ['Базовый сайт', 'Контентные блоки', 'Лёгкая поддержка']
    },
    business: {
      title: 'Бизнес',
      description: 'Расширенные возможности для растущих компаний.',
      price: 'от 6 500 €',
      benefits: ['Интеграции', 'Надёжная основа', 'Поддержка'],
      deliverables: ['Корпоративный сайт', 'Интеграции', 'Сопровождение']
    },
    enterprise: {
      title: 'Энтерпрайз',
      description: 'Решения уровня предприятия с упором на безопасность.',
      price: 'от 15 000 €',
      benefits: ['Масштабируемость', 'Безопасность', 'SLA'],
      deliverables: ['Проектирование архитектуры', 'Безопасность', 'SLA‑поддержка']
    },
    mobile: {
      title: 'Мобильный пакет',
      description: 'Комплект для запуска мобильного приложения.',
      price: 'от 9 000 €',
      benefits: ['Публикация', 'Аналитика', 'Базовые интеграции'],
      deliverables: ['Приложение', 'Публикация', 'Аналитика']
    }
  }
}

/* ---------- API ---------- */

export function getServiceItemsMap(slug: ServiceSlug): Record<ServiceItemKey, true> | null {
  const entries = serviceItemsData[slug]
  if (!entries) return null
  return Object.keys(entries).reduce((acc, key) => {
    acc[key as ServiceItemKey] = true
    return acc
  }, {} as Record<ServiceItemKey, true>)
}

export function getServiceItem(slug: ServiceSlug, key: ServiceItemKey): ServiceItemDetails | null {
  const entries = serviceItemsData[slug]
  if (!entries) return null
  return (entries[key] as ServiceItemDetails) ?? null
}

/* ---------- Type Guards ---------- */

export function isServiceSlug(value: string): value is ServiceSlug {
  return value in servicesData
}

export function getAllItemKeys(): ServiceItemKey[] {
  return Object.values(serviceItemsData).flatMap((obj) =>
    Object.keys(obj) as ServiceItemKey[]
  )
}

const allItemKeysSet = new Set<ServiceItemKey>(getAllItemKeys())

export function isServiceItemKey(value: string): value is ServiceItemKey {
  return allItemKeysSet.has(value as ServiceItemKey)
}