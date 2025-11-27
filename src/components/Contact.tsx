'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import SectionWrapper from '@/components/layout/SectionWrapper'
import { validationMessages } from '@/lib/validation'

/* --------------------------------------------------------
 * Тип ответа от API /api/contact
 * ------------------------------------------------------ */
interface ContactApiResponse {
  ok: boolean
  error?: string
}

interface ContactProps {
  t: {
    title: string
    subtitle: string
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

export default function Contact({ t, lang }: ContactProps) {
  const contactRef = useRef(null)

  // Form state
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Validation dictionary
  const safeLocale = lang === 'en' || lang === 'ru' || lang === 'bg' ? lang : 'en'
  const errors = validationMessages[safeLocale]

  // Scroll animation
  const { scrollYProgress } = useScroll({
    target: contactRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [80, -30])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 1])

  /* --------------------------------------------------------
   * Handle Submit → calls Next.js API → Strapi
   * ------------------------------------------------------ */
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    // Frontend validation
    if (name.trim().length < 2) return setError(errors.nameRequired)
    if (!email.includes('@')) return setError(errors.emailInvalid)
    if (message.trim().length < 10) return setError(errors.messageShort)

    setLoading(true)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, lang: lang }),
      })

      let data: ContactApiResponse | null = null

      try {
        data = (await res.json()) as ContactApiResponse
      } catch {
        return setError(t.error)
      }

      if (!data.ok) {
        return setError(t.error)
      }

      // SUCCESS
      setSuccess(true)
      setName('')
      setEmail('')
      setMessage('')

      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      console.error(err)
      setError(t.error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <SectionWrapper parallax overlayOpacity={0.6} className="text-[#ededed] pt-10 pb-6">
      <motion.div
        ref={contactRef}
        style={{ y, opacity }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex flex-col md:flex-row items-center justify-center gap-12"
      >
        {/* LEFT COLUMN */}
        <motion.div
          className="md:w-1/2 flex flex-col justify-center"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#00C2C2] mb-6"
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            {t.title}
          </motion.h2>

          <motion.p
            className="text-[#cccccc] text-base sm:text-lg mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t.subtitle}
          </motion.p>

          <motion.div
            className="space-y-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="text-sm">Email: info@corebitsystems.com</p>
            <p className="text-sm">Phone: +359 2 123 4567</p>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN — FORM */}
        <motion.div
          className="md:w-1/2 flex items-center"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <motion.form
            className="bg-[#1a1a1a]/70 backdrop-blur-md p-6 rounded-lg w-full border border-[#333333]/50"
            whileHover={{ boxShadow: '0 10px 30px rgba(0, 194, 194, 0.2)' }}
            transition={{ duration: 0.3 }}
            onSubmit={handleSubmit}
          >
            {/* Success */}
            {success && (
              <motion.div
                className="mb-4 text-[#00C2C2] text-center font-medium"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                {t.sent}
              </motion.div>
            )}

            {/* Error */}
            {error && (
              <motion.div
                className="mb-4 text-red-400 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {error}
              </motion.div>
            )}

            {/* Name */}
            <div className="mb-4">
              <input
                type="text"
                placeholder={t.name}
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md focus:outline-none focus:ring-2 focus:ring-[#00C2C2] border border-[#333333]/50 backdrop-blur-sm transition-all duration-300"
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <input
                type="email"
                placeholder={t.email}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md focus:outline-none focus:ring-2 focus:ring-[#00C2C2] border border-[#333333]/50 backdrop-blur-sm transition-all duration-300"
              />
            </div>

            {/* Message */}
            <div className="mb-4">
              <textarea
                placeholder={t.message}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md h-32 focus:outline-none focus:ring-2 focus:ring-[#00C2C2] border border-[#333333]/50 backdrop-blur-sm transition-all duration-300 resize-none"
              />
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              className="w-full bg-[#00C2C2] text-[#0a0a0a] p-3 rounded-md hover:bg-[#00a0a0] transition-colors duration-300 font-semibold relative overflow-hidden disabled:opacity-70"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? t.sending : t.send}
            </motion.button>
          </motion.form>
        </motion.div>
      </motion.div>
    </SectionWrapper>
  )
}
