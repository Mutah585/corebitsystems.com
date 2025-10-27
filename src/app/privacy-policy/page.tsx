// src/app/privacy-policy/page.tsx
export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen pt-20 px-6">
      <div className="max-w-4xl mx-auto py-16">
        <h1 className="text-4xl font-bold mb-8">Политика конфиденциальности</h1>
        
        <div className="prose prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Общие положения</h2>
            <p className="text-gray-300 mb-4">
              Corebit Systems уважает вашу конфиденциальность и обязуется защищать ваши персональные данные. 
              Настоящая Политика конфиденциальности объясняет, как мы собираем, используем и защищаем информацию о вас.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Собираемая информация</h2>
            <p className="text-gray-300 mb-4">
              Мы можем собирать следующие типы информации:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Техническая информация (IP-адрес, тип браузера, данные об устройстве)</li>
              <li>Информация о использовании сайта (просмотренные страницы, время посещения)</li>
              <li>Добровольно предоставленные данные (через формы обратной связи)</li>
            </ul>
          </section>

          {/* Добавьте остальные разделы политики */}
        </div>
      </div>
    </div>
  )
}