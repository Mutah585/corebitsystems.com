// src/lib/seo.ts
import type { Metadata } from 'next';

const baseMetadata = {
  metadataBase: new URL('https://corebitsystems.com'),
  openGraph: {
    type: 'website',
    siteName: 'Corebit Systems',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Corebit Systems',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: '/og-image.jpg',
  },
  robots: {
    index: true,
    follow: true,
  },
} as const;

export const seoData = {
  en: {
    title: 'Corebit Systems — International IT Solutions',
    description: 'Custom software development from Bulgaria. Web, mobile, AI, blockchain.',
  },
  es: {
    title: 'Corebit Systems — Soluciones IT Internacionales',
    description: 'Desarrollo de software personalizado desde Bulgaria. Web, móvil, IA, blockchain.',
  },
  de: {
    title: 'Corebit Systems — Internationale IT-Lösungen',
    description: 'Maßgeschneiderte Softwareentwicklung aus Bulgarien. Web, Mobile, KI, Blockchain.',
  },
  fr: {
    title: 'Corebit Systems — Solutions IT Internationales',
    description: 'Développement logiciel sur mesure depuis la Bulgarie. Web, mobile, IA, blockchain.',
  },
  pt: {
    title: 'Corebit Systems — Soluções de TI Internacionais',
    description: 'Desenvolvimento de software personalizado da Bulgária. Web, mobile, IA, blockchain.',
  },
  bg: {
    title: 'Corebit Systems — Международни IT Решения',
    description: 'Персонализирана софтуерна разработка от България. Уеб, мобилни, AI, блокчейн.',
  },
  ru: {
    title: 'Corebit Systems — Международные IT-решения',
    description: 'Разработка ПО на заказ из Болгарии. Веб, мобильные, ИИ, блокчейн.',
  },
  sr: {
    title: 'Corebit Systems — Međunarodna IT rešenja',
    description: 'Prilagođeni razvoj softvera iz Bugarske. Web, mobilni, AI, blockchain.',
  },
  me: {
    title: 'Corebit Systems — Međunarodna IT rješenja',
    description: 'Prilagođeni razvoj softvera iz Bugarske. Web, mobilni, AI, blockchain.',
  },
  hr: {
    title: 'Corebit Systems — Međunarodna IT rješenja',
    description: 'Prilagođeni razvoj softvera iz Bugarske. Web, mobilni, AI, blockchain.',
  },
  sl: {
    title: 'Corebit Systems — Mednarodne IT rešitve',
    description: 'Razvoj programske opreme po meri iz Bolgarije. Splet, mobilni, AI, blockchain.',
  },
  pl: {
    title: 'Corebit Systems — Międzynarodowe rozwiązania IT',
    description: 'Tworzenie oprogramowania na zamówienie z Bułgarii. Web, mobile, AI, blockchain.',
  },
  it: {
    title: 'Corebit Systems — Soluzioni IT Internazionali',
    description: 'Sviluppo software personalizzato da Bulgaria. Web, mobile, AI, blockchain.',
  },
  nl: {
    title: 'Corebit Systems — Internationale IT-oplossingen',
    description: 'Maatwerk softwareontwikkeling uit Bulgarije. Web, mobiel, AI, blockchain.',
  },
  zh: {
    title: 'Corebit Systems — 国际 IT 解决方案',
    description: '来自保加利亚的定制软件开发。网页、移动、AI、区块链。',
  },
  ja: {
    title: 'Corebit Systems — 国際ITソリューション',
    description: 'ブルガリアからのカスタムソフトウェア開発。ウェブ、モバイル、AI、ブロックチェーン。',
  },
  ko: {
    title: 'Corebit Systems — 국제 IT 솔루션',
    description: '불가리아의 맞춤형 소프트웨어 개발. 웹, 모바일, AI, 블록체인.',
  },
  ar: {
    title: 'كوربيت سيستمز — حلول تكنولوجيا المعلومات الدولية',
    description: 'تطوير برمجيات مخصصة من بلغاريا. الويب، الموبايل، الذكاء الاصطناعي، البلوك تشين.',
  },
  tr: {
    title: 'Corebit Systems — Uluslararası BT Çözümleri',
    description: 'Bulgaristan’dan özel yazılım geliştirme. Web, mobil, yapay zeka, blockchain.',
  },
} as const;

export const getMetadata = (locale: keyof typeof seoData): Metadata => {
  const data = seoData[locale];
  return {
    ...baseMetadata,
    title: data.title,
    description: data.description,
    openGraph: {
      ...baseMetadata.openGraph,
      title: data.title,
      description: data.description,
      locale: locale === 'pt' ? 'pt_BR' : locale,
    },
    alternates: {
      canonical: `https://corebitsystems.com/${locale}`,
      languages: Object.fromEntries(
        Object.keys(seoData).map((lang) => [
          lang === 'pt' ? 'pt-BR' : lang,
          `https://corebitsystems.com/${lang}`,
        ])
      ),
    },
  };
};