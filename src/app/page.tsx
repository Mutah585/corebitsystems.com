export const metadata = {
  title: 'Corebit Systems — Международная IT-инфраструктура',
  description:
    'Corebit Systems — международная структура, объединяющая IT-экспертизу, юридическую прозрачность и современные SaaS-решения.',
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Hero-блок */}
      <section className="py-20 px-6 text-center bg-gray-50">
        <h1 className="text-5xl font-bold mb-4">Corebit Systems</h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">
          Международная IT-инфраструктура для бизнеса: от цифровых решений до юридической безопасности
        </p>
        </section>

        {/* О компании */}
        <section className="py-16 px-6 max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6">О компании</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Corebit Systems строит прозрачную и масштабируемую IT-экосистему с инфраструктурой в Болгарии и Черногории.
            Мы объединяем техническую экспертизу, юридическую безопасность и экспортную ориентацию для международного бизнеса.
          </p>
        </section>

        {/* Услуги */}
        <section className="py-16 px-6 bg-gray-50">
          <h2 className="text-3xl font-semibold mb-6 text-center">Наши услуги</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {/* Add your service cards/components here */}
            </div>
        </section>
      </main>