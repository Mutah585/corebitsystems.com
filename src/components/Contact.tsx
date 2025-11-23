// src/components/Contact.tsx
'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import SectionWrapper from '@/components/layout/SectionWrapper'

interface ContactProps {
  t: {
    title: string
    subtitle: string
    name: string
    email: string
    message: string
    send: string
  }
}

export default function Contact({ t }: ContactProps) {
  // Реф для отслеживания прокрутки этой секции
  const contactRef = useRef(null)

  // Прогресс прокрутки относительно этой секции
  const { scrollYProgress } = useScroll({
    target: contactRef,
    offset: ['start end', 'end start'],
  })

  // Параллакс: вертикальное смещение
  const y = useTransform(scrollYProgress, [0, 1], [80, -30])

  // Параллакс: прозрачность (не исчезает полностью)
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 1])

  return (
    <SectionWrapper
      parallax
      overlayOpacity={0.6}
      className="text-[#ededed] pt-10 pb-6"
    >
      <motion.div
        ref={contactRef}
        style={{ y, opacity }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex flex-col md:flex-row items-center justify-center gap-12"
      >
        {/* Левая колонка: контактная информация с анимацией */}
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
            viewport={{ once: false }}
          >
            {t.title}
          </motion.h2>

          <motion.p
            className="text-[#cccccc] text-base sm:text-lg mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: false }}
          >
            {t.subtitle}
          </motion.p>

          <motion.div
            className="space-y-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: false }}
          >
            <p className="text-sm">Email: info@corebitsystems.com</p>
            <p className="text-sm">Phone: +359 2 123 4567</p>
          </motion.div>
        </motion.div>

        {/* Правая колонка: форма обратной связи с анимацией */}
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
          >
            {/* Поле: имя */}
            <motion.div
              className="mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: false }}
            >
              <input
                type="text"
                placeholder={t.name}
                className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md focus:outline-none focus:ring-2 focus:ring-[#00C2C2] border border-[#333333]/50 backdrop-blur-sm transition-all duration-300"
              />
            </motion.div>

            {/* Поле: email */}
            <motion.div
              className="mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: false }}
            >
              <input
                type="email"
                placeholder={t.email}
                className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md focus:outline-none focus:ring-2 focus:ring-[#00C2C2] border border-[#333333]/50 backdrop-blur-sm transition-all duration-300"
              />
            </motion.div>

            {/* Поле: сообщение */}
            <motion.div
              className="mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              viewport={{ once: false }}
            >
              <textarea
                placeholder={t.message}
                className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md h-32 focus:outline-none focus:ring-2 focus:ring-[#00C2C2] border border-[#333333]/50 backdrop-blur-sm transition-all duration-300 resize-none"
              />
            </motion.div>

            {/* Кнопка отправки */}
            <motion.button
              type="submit"
              className="w-full bg-[#00C2C2] text-[#0a0a0a] p-3 rounded-md hover:bg-[#00a0a0] transition-colors duration-300 font-semibold relative overflow-hidden"
              whileHover={{
                scale: 1.02,
                boxShadow: '0 5px 15px rgba(0, 194, 194, 0.4)',
              }}
              whileTap={{ scale: 0.98 }}
            >
              {t.send}
            </motion.button>
          </motion.form>
        </motion.div>
      </motion.div>
    </SectionWrapper>
  )
}
