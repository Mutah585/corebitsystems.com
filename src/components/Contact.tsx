// src/components/Contact.tsx
'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Contact() {
  const contactRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: contactRef,
    offset: ["start end", "end start"]
  })

  // Parallax эффекты
  const y = useTransform(scrollYProgress, [0, 1], [80, -30])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 1]) // Убрал исчезновение

  return (
    <motion.section 
      ref={contactRef}
      style={{ opacity }}
      className="text-[#ededed] pt-10 pb-6 px-6 min-h-[500px] relative"
    >
      {/* Полупрозрачный оверлей поверх глобального фона */}
      <div className="absolute inset-0 bg-[#0a0a0a]/60 -z-10"></div>
      
      <motion.div 
        style={{ y }}
        className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 relative z-10"
      >
        {/* Contact information с анимацией */}
        <motion.div 
          className="md:w-1/2 flex flex-col justify-center"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: false, amount: 0.3 }} // Убрал once, добавил amount
        >
          <motion.h2 
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#00C2C2] mb-6"
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: false }}
          >
            Contact Us
          </motion.h2>
          <motion.p 
            className="text-[#cccccc] text-base sm:text-lg mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: false }}
          >
            Ready to collaborate? Write to us, and we will get back to you soon.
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

        {/* Form с анимацией */}
        <motion.div 
          className="md:w-1/2 flex items-center"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <motion.form 
            className="bg-[#1a1a1a]/70 backdrop-blur-md p-6 rounded-lg w-full border border-[#333333]/50"
            whileHover={{ boxShadow: "0 10px 30px rgba(0, 194, 194, 0.2)" }}
            transition={{ duration: 0.3 }}
          >
            <motion.div 
              className="mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: false }}
            >
              <input
                type="text"
                placeholder="Your name"
                className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md focus:outline-none focus:ring-2 focus:ring-[#00C2C2] border border-[#333333]/50 backdrop-blur-sm transition-all duration-300"
              />
            </motion.div>
            <motion.div 
              className="mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: false }}
            >
              <input
                type="email"
                placeholder="Your email"
                className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md focus:outline-none focus:ring-2 focus:ring-[#00C2C2] border border-[#333333]/50 backdrop-blur-sm transition-all duration-300"
              />
            </motion.div>
            <motion.div 
              className="mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              viewport={{ once: false }}
            >
              <textarea
                placeholder="Your message"
                className="w-full p-3 bg-[#0a0a0a]/50 text-[#ededed] rounded-md h-32 focus:outline-none focus:ring-2 focus:ring-[#00C2C2] border border-[#333333]/50 backdrop-blur-sm transition-all duration-300 resize-none"
              />
            </motion.div>
            <motion.button
              type="submit"
              className="w-full bg-[#00C2C2] text-[#0a0a0a] p-3 rounded-md hover:bg-[#00a0a0] transition-colors duration-300 font-semibold relative overflow-hidden"
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 5px 15px rgba(0, 194, 194, 0.4)"
              }}
              whileTap={{ scale: 0.98 }}
            >
              Send
            </motion.button>
          </motion.form>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}