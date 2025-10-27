// src/components/Services.tsx
import Link from 'next/link'

export default function Services() {
  const services = [
    { title: 'Website Development', desc: 'Custom websites tailored to your needs.', icon: '🌐', slug: 'website-development' },
    { title: 'Mobile Apps', desc: 'Innovative apps for iOS and Android.', icon: '📱', slug: 'mobile-apps' },
    { title: 'Site Administration', desc: 'Reliable maintenance and support.', icon: '🛠️', slug: 'site-administration' },
  ]

  return (
    <section className="bg-[#0a0a0a] text-[#ededed] py-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col h-full justify-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#00C2C2] text-center mb-12">
          Our Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Link href={`/services/${service.slug}`} key={index}>
              <div 
                className="bg-[#1a1a1a] p-6 rounded-lg text-center hover:bg-[#00C2C2] hover:text-[#0a0a0a] transition-colors duration-300 cursor-pointer"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-[#cccccc] text-sm">{service.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}