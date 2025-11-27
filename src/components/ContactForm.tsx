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

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'

export default function ContactForm({ t }: ContactFormProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [status, setStatus] =
    useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // --- Validation
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error')
      return
    }

    if (!/^[\w.-]+@[\w.-]+\.\w{2,}$/.test(form.email)) {
      setStatus('error')
      return
    }

    setStatus('sending')

    try {
      const res = await fetch(`${STRAPI_URL}/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: {
            ...form,
            lang: document.documentElement.lang || 'en',
            source: 'Contact page',
            sentAt: new Date().toISOString(),
          },
        }),
      })

      if (!res.ok) {
        console.error('Strapi error:', await res.text())
        setStatus('error')
        return
      }

      // success
      setForm({ name: '', email: '', message: '' })
      setStatus('sent')

      setTimeout(() => setStatus('idle'), 4000)
    } catch (err) {
      console.error('Ошибка запроса:', err)
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" aria-live="polite">
      {/* Name */}
      <input
        name="name"
        placeholder={t.name}
        onChange={handleChange}
        value={form.name}
        required
        autoComplete="name"
        className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md
                   focus:outline-none focus:ring-2 focus:ring-[#00C2C2]
                   border border-[#333333]/50 backdrop-blur-sm transition-all duration-300"
      />

      {/* Email */}
      <input
        name="email"
        type="email"
        placeholder={t.email}
        onChange={handleChange}
        value={form.email}
        required
        autoComplete="email"
        className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md
                   focus:outline-none focus:ring-2 focus:ring-[#00C2C2]
                   border border-[#333333]/50 backdrop-blur-sm transition-all duration-300"
      />

      {/* Message */}
      <textarea
        name="message"
        placeholder={t.message}
        onChange={handleChange}
        value={form.message}
        required
        className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md h-32
                   focus:outline-none focus:ring-2 focus:ring-[#00C2C2]
                   border border-[#333333]/50 backdrop-blur-sm transition-all duration-300 resize-none"
      />

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full bg-[#00C2C2] text-[#0a0a0a] p-3 rounded-md
                   hover:bg-[#00a0a0] transition-colors duration-300 font-semibold
                   disabled:opacity-50 disabled:cursor-not-allowed relative"
      >
        {status === 'sending' ? t.sending : t.send}
      </button>

      {/* Status messages */}
      {status === 'sent' && (
        <p className="text-green-400 text-center font-medium">
          ✓ {t.sent}
        </p>
      )}
      {status === 'error' && (
        <p className="text-red-400 text-center font-medium">
          ✗ {t.error}
        </p>
      )}
    </form>
  )
}
