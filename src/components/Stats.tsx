export default function Stats() {
  const stats = [
    { label: 'Проектов завершено', value: '400+' },
    { label: 'Лет опыта', value: '15+' },
    { label: 'Удовлетворённость клиентов', value: '97%' },
    { label: 'Отраслей охвачено', value: '30+' },
  ]

  return (
    <section className="bg-corebit-dark text-corebit-light py-16 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
        {stats.map((stat, index) => (
          <div key={index} className="border border-corebit-muted rounded-xl p-6">
            <div className="text-3xl font-bold text-corebit-accent mb-2">{stat.value}</div>
            <div className="text-corebit-muted text-sm">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}