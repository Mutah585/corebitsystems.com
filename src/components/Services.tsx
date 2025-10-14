export default function Services() {
  const items = [
    {
      title: 'IT-инфраструктура',
      desc: 'Разработка, сопровождение, автоматизация бизнес-процессов.',
    },
    {
      title: 'Юридическая безопасность',
      desc: 'Международные договоры, квалифицированная подпись, защита данных.',
    },
    {
      title: 'SaaS-направления',
      desc: 'Project Hub, Commerce Cloud, Integrator — запуск и развитие.',
    },
  ]

  return (
    <section className="py-16 px-6 bg-gray-50">
      <h2 className="text-3xl font-semibold mb-6 text-center">Наши услуги</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {items.map((item, i) => (
          <div key={i} className="border p-6 rounded shadow-sm bg-white">
            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            <p className="text-gray-700">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}