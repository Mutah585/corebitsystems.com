export default function ContactPage() {
  return (
    <section className="max-w-4xl mx-auto py-12">
      <h2 className="text-3xl font-semibold mb-6">Связаться с нами</h2>

      <div className="mb-8 space-y-2 text-gray-700">
        <p>📍 Офисы: Болгария, Черногория</p>
        <p>📧 Почта: info@corebitsystems.com</p>
        <p>📞 Телефон: +359 88 123 4567</p>
      </div>

      <form className="space-y-6">
        <div>
          <label className="block mb-1 font-medium">Имя</label>
          <input
            type="text"
            className="w-full border rounded px-4 py-2"
            placeholder="Ваше имя"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            className="w-full border rounded px-4 py-2"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Сообщение</label>
          <textarea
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
  )
}