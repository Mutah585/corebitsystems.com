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
  lang: 'en' | 'ru' | 'bg'
}

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function ContactForm({ t, lang }: ContactFormProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [status, setStatus] = useState<Status>('idle')

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    // --- Client-side UX validation (НЕ security) ---
    if (
      form.name.trim().length < 2 ||
      !form.email.includes('@') ||
      form.message.trim().length < 10
    ) {
      setStatus('error')
      return
    }

    setStatus('sending')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          lang,
        }),
      })

      const data = await res.json().catch(() => null)

      if (!res.ok || !data?.ok) {
        setStatus('error')
        return
      }

      // success
      setForm({ name: '', email: '', message: '' })
      setStatus('sent')

      setTimeout(() => setStatus('idle'), 4000)
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" aria-live="polite">
      {/* Name */}
      <input
        name="name"
        placeholder={t.name}
        value={form.name}
        onChange={handleChange}
        required
        autoComplete="name"
        className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md
                   focus:outline-none focus:ring-2 focus:ring-[#00C2C2]
                   border border-[#333333]/50 backdrop-blur-sm transition-all"
      />

      {/* Email */}
      <input
        name="email"
        type="email"
        placeholder={t.email}
        value={form.email}
        onChange={handleChange}
        required
        autoComplete="email"
        className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md
                   focus:outline-none focus:ring-2 focus:ring-[#00C2C2]
                   border border-[#333333]/50 backdrop-blur-sm transition-all"
      />

      {/* Message */}
      <textarea
        name="message"
        placeholder={t.message}
        value={form.message}
        onChange={handleChange}
        required
        className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md h-32
                   focus:outline-none focus:ring-2 focus:ring-[#00C2C2]
                   border border-[#333333]/50 backdrop-blur-sm resize-none transition-all"
      />

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full bg-[#00C2C2] text-[#0a0a0a] p-3 rounded-md
                   hover:bg-[#00a0a0] transition-colors font-semibold
                   disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'sending' ? t.sending : t.send}
      </button>

      {/* Status */}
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
