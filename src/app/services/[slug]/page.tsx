import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import SectionWrapper from '@/components/layout/SectionWrapper'

interface ServiceItem {
  name: string
  price: string
  details?: string[]
}

interface PricingCategory {
  category: string
  items: ServiceItem[]
}

interface ServiceData {
  title: string
  description: string
  pricing: PricingCategory[]
}

interface PageProps {
  params: { slug: string }
}

const servicesData: Record<string, ServiceData> = {
  'web-development': {
    title: 'Web Development',
    description: 'We create custom, responsive websites tailored to your business needs. From design to launch, we handle it all.',
    pricing: [
      {
        category: 'Web Development',
        items: [
          { name: 'Landing (1 page)', price: 'from 500 €' },
          { name: 'Corporate Site (up to 5 pages)', price: 'from 1200 €' },
          { name: 'Online Store', price: 'from 2000 €' },
        ],
      },
    ],
  },
  'it-integrations': {
    title: 'IT Integrations',
    description: 'Seamless integration solutions to boost your business efficiency.',
    pricing: [
      {
        category: 'IT Integrations',
        items: [
          { name: 'CRM Integration', price: 'from 600 €' },
          { name: 'API Integration', price: 'from 400 €' },
          { name: 'Process Automation', price: 'from 800 €' },
        ],
      },
    ],
  },
  'support-maintenance': {
    title: 'Support & Maintenance',
    description: 'Keep your website running smoothly with our ongoing care services.',
    pricing: [
      {
        category: 'Support & Maintenance',
        items: [
          { name: 'Site Technical Support', price: 'from 100 €/month' },
          { name: 'Hosting + Administration', price: 'from 50 €/month' },
          { name: 'SLA Support (Priority)', price: 'from 200 €/month' },
        ],
      },
    ],
  },
  'mobile-apps': {
    title: 'Mobile Apps',
    description: 'Develop high-quality apps for iOS, Android, and beyond with custom features.',
    pricing: [
      {
        category: 'Mobile Applications',
        items: [
          { name: 'MVP (Simple App)', price: 'from 6000 €' },
          { name: 'Corporate App', price: 'from 12 000 €' },
          { name: 'E-commerce/Service App', price: 'from 18 000 €' },
          { name: 'Custom Solution', price: 'from 25 000 €' },
        ],
      },
    ],
  },
  packages: {
    title: 'Packages',
    description: 'All-in-one solutions to kickstart or scale your digital presence.',
    pricing: [
      {
        category: 'Packages',
        items: [
          { name: 'START', price: 'from 600 €', details: ['Landing', 'Basic Hosting', 'Email (1 account)'] },
          { name: 'BUSINESS', price: 'from 1500 €', details: ['Corporate Site', 'CRM Integration', 'Support (100 €/month)'] },
          { name: 'ENTERPRISE', price: 'from 2500 €', details: ['Online Store', 'API Integrations', 'SLA Support'] },
          { name: 'MOBILE', price: 'from 6000 €', details: ['MVP App', 'Basic Backend', 'Store Publication'] },
        ],
      },
    ],
  },
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = params
  const service = servicesData[slug]

  if (!service) {
    return {
      title: 'Service Not Found - Corebit Systems',
    }
  }

  return {
    title: `${service.title} - Corebit Systems`,
    description: service.description,
  }
}

export default function ServicePage({ params }: PageProps) {
  const { slug } = params
  const service = servicesData[slug]

  if (!service) {
    notFound()
  }

  return (
    <main className="text-[#ededed] min-h-screen pt-16 relative">
      {/* Полупрозрачный оверлей поверх глобального фона */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 to-[#1a1a1a]/70 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Section */}
        <SectionWrapper className="max-w-2xl mx-auto text-center" parallax>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl animate-fade-in">
            {service.title}
          </h1>
          <p
            className="mt-4 text-xl text-[#cccccc] animate-fade-in"
            style={{ animationDelay: '0.2s' }}
          >
            {service.description}
          </p>
        </SectionWrapper>

        {/* Pricing Section */}
        <SectionWrapper className="mt-16" parallax>
          <h2
            id="pricing-heading"
            className="text-2xl font-semibold text-center animate-fade-in"
            style={{ animationDelay: '0.4s' }}
          >
            Pricing & Packages
          </h2>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.pricing.map((category, categoryIndex) =>
              category.items.map((item, itemIndex) => {
                const totalIndex = categoryIndex * category.items.length + itemIndex
                return (
                  <div
                    key={`${category.category}-${item.name}-${itemIndex}`}
                    className="bg-[#1a1a1a]/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-[#00C2C2]/20 hover:bg-[#00C2C2] hover:text-[#0a0a0a] hover:shadow-xl transition-all duration-300 animate-slide-up will-change-transform"
                    style={{ animationDelay: `${(totalIndex + 1) * 0.1}s` }}
                  >
                    <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                    <p className="text-2xl font-bold text-[#00C2C2] mb-4 group-hover:text-[#0a0a0a]">
                      {item.price}
                    </p>
                    {item.details && (
                      <ul className="text-sm text-[#cccccc] space-y-1 group-hover:text-[#0a0a0a]">
                        {item.details.map((detail, detailIndex) => (
                          <li key={detailIndex}>• {detail}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )
              })
            )}
          </div>
        </SectionWrapper>
      </div>
    </main>
  )
}