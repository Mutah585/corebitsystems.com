import ContactForm from '@/components/ContactForm'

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

        <ContactForm />
      </section>
    </main>
  )
}