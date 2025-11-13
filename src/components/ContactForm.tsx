'use client'
import { useState } from 'react'

interface ContactFormProps {
  t: {
    name: string
    email: string
    message: string
    send: string
    sending: string
    sent: string
    error: string
  }
}

export default function ContactForm({ t }: ContactFormProps) {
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
        placeholder={t.name}
        onChange={handleChange}
        value={form.name}
        required
        className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md focus:outline-none focus:ring-2 focus:ring-[#00C2C2] border border-[#333333]/50 backdrop-blur-sm transition-all duration-300"
      />

      {/* Поле: email */}
      <input
        name="email"
        type="email"
        placeholder={t.email}
        onChange={handleChange}
        value={form.email}
        required
        className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md focus:outline-none focus:ring-2 focus:ring-[#00C2C2] border border-[#333333]/50 backdrop-blur-sm transition-all duration-300"
      />

      {/* Поле: сообщение */}
      <textarea
        name="message"
        placeholder={t.message}
        onChange={handleChange}
        value={form.message}
        required
        className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md h-32 focus:outline-none focus:ring-2 focus:ring-[#00C2C2] border border-[#333333]/50 backdrop-blur-sm transition-all duration-300 resize-none"
      />

      {/* Кнопка отправки */}
      <button 
        type="submit" 
        className="w-full bg-[#00C2C2] text-[#0a0a0a] p-3 rounded-md hover:bg-[#00a0a0] transition-colors duration-300 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={status === 'sending'}
      >
        {status === 'sending' ? t.sending : t.send}
      </button>

      {/* Статусы отправки */}
      {status === 'sent' && (
        <p className="text-green-400 text-center">✅ {t.sent}</p>
      )}
      {status === 'error' && (
        <p className="text-red-400 text-center">❌ {t.error}</p>
      )}
    </form>
  )
}