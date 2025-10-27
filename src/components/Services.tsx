// src/components/Services.tsx
import Link from 'next/link'

export default function Services() {
  const categories = [
    { title: 'Web Development', desc: 'Custom websites and online stores.', icon: '🌐', slug: 'web-development' },
    { title: 'Mobile Apps', desc: 'Innovative apps for all platforms.', icon: '📱', slug: 'mobile-apps' },
    { title: 'Support & Maintenance', desc: 'Reliable site and hosting care.', icon: '🛠️', slug: 'support-maintenance' },
    { title: 'IT Integrations', desc: 'Seamless CRM and API solutions.', icon: '🔗', slug: 'it-integrations' },
    { title: 'Packages', desc: 'All-in-one bundled solutions.', icon: '📦', slug: 'packages' },
  ]

  return (
    <section className="bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a] text-[#ededed] py-16 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col h-full justify-center">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#00C2C2] text-center mb-12 animate-fade-in">
          Our Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {categories.map((category, index) => (
            <Link href={`/services/${category.slug}`} key={index}>
              <div 
                className="bg-[#1a1a1a]/80 backdrop-blur-sm p-6 rounded-2xl shadow-2xl border border-[#00C2C2]/20 hover:bg-[#00C2C2] hover:text-[#0a0a0a] hover:shadow-xl hover:border-[#00C2C2] transition-all duration-300 transform hover:scale-105 animate-slide-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="text-5xl mb-6 flex justify-center">{category.icon}</div>
                <h3 className="text-2xl font-semibold mb-4 text-center">{category.title}</h3>
                <p className="text-[#cccccc] text-base text-center leading-relaxed">{category.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}