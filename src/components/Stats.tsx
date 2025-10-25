// src/components/Stats.tsx
export default function Stats() {
  const stats = [
    { label: 'Projects Completed', value: '400+', itemProp: 'numberOfProjects' },
    { label: 'Successful Years', value: '15+', itemProp: 'foundingDate' },
    { label: 'Client Retention', value: '98%', itemProp: 'retentionRate' },
    { label: 'Countries', value: '30+', itemProp: 'areaServed' },
  ]

  return (
    <section 
      className="bg-[#0a0a0a] text-[#ededed] py-20 px-6"
      itemScope 
      itemType="https://schema.org/Organization"
    >
      <meta itemProp="name" content="Corebit Systems" />
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row text-center">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`flex-1 py-8 px-4 flex flex-col items-center justify-center ${
              index < stats.length - 1 ? 'border-b md:border-b-0 md:border-r' : ''
            } border-[#333333]`}
          >
            <div 
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#00C2C2] mb-2"
              itemProp={stat.itemProp}
            >
              <strong>{stat.value}</strong>
            </div>
            <h3 className="text-[#cccccc] text-xs sm:text-sm uppercase tracking-widest">
              {stat.label}
            </h3>
          </div>
        ))}
      </div>
    </section>
  )
}