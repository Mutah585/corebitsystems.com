export const metadata = {
  title: 'Контакты Corebit Systems — часть VIP Transfer',
  description:
    'Свяжитесь с Corebit Systems — частью VIP Transfer. Офисы в Болгарии и Черногории, email, телефон и форма обратной связи.',
  openGraph: {
    title: 'Контакты Corebit Systems — часть VIP Transfer',
    description:
      'Свяжитесь с Corebit Systems — частью VIP Transfer. Офисы в Болгарии и Черногории, email, телефон и форма обратной связи.',
    url: 'https://corebitsystems.com/contact',
    siteName: 'Corebit Systems',
    locale: 'ru_RU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Контакты Corebit Systems — часть VIP Transfer',
    description:
      'Свяжитесь с Corebit Systems — частью VIP Transfer. Офисы в Болгарии и Черногории, email, телефон и форма обратной связи.',
  },
  metadataBase: new URL('https://corebitsystems.com'),
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="max-w-4xl mx-auto py-12 px-6">
        <h2 className="text-3xl font-semibold mb-6">Связаться с нами</h2>

        <div className="mb-8 space-y-2 text-gray-700">
          <p>📍 Офисы: Болгария, Черногория</p>
          <p>📧 Почта: <a href="mailto:info@corebitsystems.com" className="underline">info@corebitsystems.com</a></p>
          <p>📞 Телефон: <a href="tel:+359881234567" className="underline">+359 88 123 4567</a></p>
        </div>

        <form className="space-y-6" aria-label="Форма обратной связи">
          <div>
            <label className="block mb-1 font-medium" htmlFor="name">Имя</label>
            <input
              id="name"
              type="text"
              required
              className="w-full border rounded px-4 py-2"
              placeholder="Ваше имя"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              required
              className="w-full border rounded px-4 py-2"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium" htmlFor="message">Сообщение</label>
            <textarea
              id="message"
              required
              className="w-full border rounded px-4 py-2"
              rows={5}
              placeholder="Ваше сообщение..."
            />
          </div>

          <button
            type="submit"
            className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
          >
            Отправить
          </button>
        </form>
      </section>
    </main>
  )
}