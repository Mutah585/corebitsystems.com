// src/app/cookie-policy/page.tsx
export default function CookiePolicy() {
  return (
    <div className="min-h-screen pt-20 px-6">
      <div className="max-w-4xl mx-auto py-16">
        <h1 className="text-4xl font-bold mb-8">Политика использования Cookie</h1>
        
        <div className="prose prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Что такое Cookie?</h2>
            <p className="text-gray-300 mb-4">
              Cookie — это небольшие текстовые файлы, которые сохраняются на вашем устройстве при посещении веб-сайтов. 
              Они помогают сайтам запоминать ваши предпочтения и улучшать пользовательский опыт.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Типы используемых Cookie</h2>
            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Обязательные</h3>
                <p className="text-gray-300">Необходимы для работы основных функций сайта.</p>
              </div>
              <div className="p-4 bg-white/5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Аналитические</h3>
                <p className="text-gray-300">Помогают нам понимать, как посетители взаимодействуют с сайтом.</p>
              </div>
              <div className="p-4 bg-white/5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Функциональные</h3>
                <p className="text-gray-300">Запоминают ваши предпочтения и настройки.</p>
              </div>
            </div>
          </section>

          {/* Добавьте остальные разделы */}
        </div>
      </div>
    </div>
  )
}