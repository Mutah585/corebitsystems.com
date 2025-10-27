// src/components/Services.tsx
export default function Services() {
  const services = [
    { title: 'IT-инфраструктура', desc: 'Надёжные решения для вашей цифровой среды.', icon: '🌐' },
    { title: 'Юридическая безопасность', desc: 'Защита вашего бизнеса на всех уровнях.', icon: '⚖️' },
    { title: 'SaaS-направления', desc: 'Инновационные платформы для роста.', icon: '💻' },
  ]

  return (
    <section className="bg-[#0a0a0a] text-[#ededed] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#00C2C2] text-center mb-12">
          Наши Услуги
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-[#1a1a1a] p-6 rounded-lg text-center hover:bg-[#00C2C2] hover:text-[#0a0a0a] transition-colors duration-300"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-[#cccccc] text-sm">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}