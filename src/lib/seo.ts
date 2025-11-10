// lib/seo.ts
import type { Metadata } from 'next';

// Общая база URL
const baseUrl = 'https://corebitsystems.com';

// Общие OpenGraph поля
const commonOg = {
  url: baseUrl,
  siteName: 'Corebit Systems',
  type: 'website' as const,
};

// 🇬🇧 English
export const metadataEn: Metadata = {
  title: 'Corebit Systems — IT ecosystem by VIP Transfer',
  description:
    'Corebit Systems is part of VIP Transfer. An international IT structure with infrastructure in Bulgaria and Montenegro, combining technical expertise, legal transparency, and SaaS directions.',
  openGraph: {
    ...commonOg,
    title: 'Corebit Systems — IT ecosystem by VIP Transfer',
    description:
      'International IT structure with infrastructure in Bulgaria and Montenegro, combining technical expertise, legal transparency, and SaaS directions.',
    locale: 'en_US',
  },
};

// 🇧🇬 Bulgarian
export const metadataBg: Metadata = {
  title: 'Corebit Systems — IT екосистема от VIP Transfer',
  description:
    'Corebit Systems е част от VIP Transfer. Международна IT структура с инфраструктура в България и Черна гора, обединяваща техническа експертиза, правна прозрачност и SaaS направления.',
  openGraph: {
    ...commonOg,
    title: 'Corebit Systems — IT екосистема от VIP Transfer',
    description:
      'Международна IT структура с инфраструктура в България и Черна гора, обединяваща техническа експертиза, правна прозрачност и SaaS направления.',
    locale: 'bg_BG',
  },
};

// 🇷🇺 Russian
export const metadataRu: Metadata = {
  title: 'Corebit Systems — IT-экосистема от VIP Transfer',
  description:
    'Corebit Systems — часть VIP Transfer. Международная IT-структура с инфраструктурой в Болгарии и Черногории, объединяющая техническую экспертизу, юридическую прозрачность и SaaS-направления.',
  openGraph: {
    ...commonOg,
    title: 'Corebit Systems — IT-экосистема от VIP Transfer',
    description:
      'Международная IT-структура с инфраструктурой в Болгарии и Черногории, объединяющая техническую экспертизу, юридическую прозрачность и SaaS-направления.',
    locale: 'ru_RU',
  },
};