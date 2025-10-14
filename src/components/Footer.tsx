export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 text-sm mt-20">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Контакты */}
        <div className="text-center md:text-left">
          <p>📧 info@corebitsystems.com</p>
          <p>📞 +359 88 290 5657</p>
        </div>

        {/* Копирайт и принадлежность */}
        <div className="text-center md:text-right">
          <p>&copy; {new Date().getFullYear()} Corebit Systems</p>
          <p>Часть структуры VIP Transfer</p>
        </div>
      </div>
    </footer>
  )
}
