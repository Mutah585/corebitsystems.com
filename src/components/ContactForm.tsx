'use client'
import { useState } from 'react'

export default function ContactForm() {
  // Состояние формы: поля name, email, message
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  // Статус отправки: idle | sending | sent | error
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  /**
   * Обработчик изменения полей формы
   * Обновляет соответствующее поле в состоянии
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  /**
   * Обработчик отправки формы
   * Отправляет данные в Strapi API и обновляет статус
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch('http://localhost:1337/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: {
            ...form,
            source: 'Contact page', // можно использовать для фильтрации в админке
          },
        }),
      })

      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '', message: '' }) // ✅ очистка формы после успешной отправки
      } else {
        const errorText = await res.text()
        console.error('Ошибка ответа от сервера:', errorText)
        throw new Error('Failed')
      }
    } catch (err) {
      console.error('Ошибка запроса:', err)
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Поле: имя */}
      <input
        name="name"
        placeholder="Ваше имя"
        onChange={handleChange}
        value={form.name}
        required
        className="input"
      />

      {/* Поле: email */}
      <input
        name="email"
        type="email"
        placeholder="Email"
        onChange={handleChange}
        value={form.email}
        required
        className="input"
      />

      {/* Поле: сообщение */}
      <textarea
        name="message"
        placeholder="Сообщение"
        onChange={handleChange}
        value={form.message}
        required
        className="textarea"
      />

      {/* Кнопка отправки */}
      <button type="submit" className="btn" disabled={status === 'sending'}>
        {status === 'sending' ? 'Отправка...' : 'Отправить'}
      </button>

      {/* Статусы отправки */}
      {status === 'sent' && (
        <p className="text-green-600">✅ Сообщение отправлено!</p>
      )}
      {status === 'error' && (
        <p className="text-red-600">❌ Ошибка отправки. Проверь консоль.</p>
      )}
    </form>
  )
}