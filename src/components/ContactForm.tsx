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
      if (res.ok) setStatus('sent')
      else throw new Error('Failed')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input name="name" placeholder="Ваше имя" onChange={handleChange} required className="input" />
      <input name="email" type="email" placeholder="Email" onChange={handleChange} required className="input" />
      <textarea name="message" placeholder="Сообщение" onChange={handleChange} required className="textarea" />
      <button type="submit" className="btn">Отправить</button>
      {status === 'sent' && <p className="text-green-600">Сообщение отправлено!</p>}
      {status === 'error' && <p className="text-red-600">Ошибка отправки.</p>}
    </form>
  )
}