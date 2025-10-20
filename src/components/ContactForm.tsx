'use client'
import { useState } from 'react'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('http://localhost:1337/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: { ...form, source: 'Contact page' } }),
      })
      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '', message: '' }) // ✅ очистка формы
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
      <input
        name="name"
        placeholder="Ваше имя"
        onChange={handleChange}
        value={form.name}
        required
        className="input"
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        onChange={handleChange}
        value={form.email}
        required
        className="input"
      />
      <textarea
        name="message"
        placeholder="Сообщение"
        onChange={handleChange}
        value={form.message}
        required
        className="textarea"
      />
      <button type="submit" className="btn" disabled={status === 'sending'}>
        {status === 'sending' ? 'Отправка...' : 'Отправить'}
      </button>
      {status === 'sent' && <p className="text-green-600">✅ Сообщение отправлено!</p>}
      {status === 'error' && <p className="text-red-600">❌ Ошибка отправки. Проверь консоль.</p>}
    </form>
  )
}