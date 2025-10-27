// src/components/Header.tsx
'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleGetQuote = () => {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.location.href = '/contact'
    }
    setMenuOpen(false)
  }

  return (
    <header className={`
      fixed top-0 left-0 right-0 z-50 transition-all duration-500
      ${scrolled 
        ? 'bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-[#00C2C2]/20 py-3 shadow-2xl shadow-[#00C2C2]/5' 
        : 'bg-transparent border-b border-transparent py-5'
      }
    `}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo with circular design */}
        <Link 
          href="/" 
          className="flex items-center group relative"
          onClick={() => setMenuOpen(false)}
        >
          <div className="relative">
            {/* Circular container with gradient border */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] rounded-full scale-110 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Main logo container */}
            <div className="relative bg-[#0a0a0a] rounded-full p-1.5 group-hover:bg-[#0a0a0a]/90 transition-colors duration-300">
              <Image 
                src="/logo-dark.png"  
                alt="Corebit Systems Logo"
                width={44}
                height={44}
                className="rounded-full transition-all duration-500 group-hover:scale-110 group-hover:rotate-5"
                priority  
              />
            </div>
            
            {/* Glow effect */}
            <div className="absolute inset-0 bg-[#00C2C2] rounded-full opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-500 -z-10"></div>
          </div>
          
          {/* Text logo */}
          <span className={`
            text-2xl font-bold bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] bg-clip-text text-transparent 
            hidden sm:inline ml-4 tracking-tight transition-all duration-500
            ${scrolled ? 'text-lg' : 'text-xl'}
          `}>
            Corebit Systems
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-10">
          <nav className="flex space-x-10 text-sm font-medium">
            {['Home', 'Services', 'Contact'].map((item) => (
              <Link 
                key={item}
                href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                className="relative group text-[#cccccc] hover:text-white transition-all duration-300"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] transition-all duration-300 group-hover:w-full"></span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00C2C2] blur-sm transition-all duration-500 group-hover:w-full opacity-70"></span>
              </Link>
            ))}
          </nav>
          
          {/* Fixed CTA Button - текст всегда виден */}
          <button 
            onClick={handleGetQuote}
            className="relative bg-gradient-to-r from-[#00C2C2] via-[#00a8a8] to-[#00C2C2] text-[#0a0a0a] font-bold px-8 py-3.5 rounded-2xl hover:shadow-2xl hover:shadow-[#00C2C2]/30 transition-all duration-500 transform hover:scale-105 uppercase tracking-wider text-xs group overflow-hidden"
          >
            {/* Блестящий эффект - ПОД текстом */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-0"></div>
            
            {/* Текст поверх всех эффектов */}
            <span className="relative z-10 flex items-center">
              Get a Free Quote
              <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>
        </div>

        {/* Enhanced Burger Menu */}
        <div className="md:hidden">
          <button
            className="w-10 h-10 flex flex-col justify-center items-center space-y-1.5 group relative"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {/* Animated background */}
            <div className="absolute inset-0 bg-[#00C2C2]/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
            
            {/* Burger lines */}
            <span className={`
              w-6 h-0.5 bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] transition-all duration-500 transform
              ${menuOpen ? 'rotate-45 translate-y-2 w-7' : ''}
              group-hover:w-7
            `}></span>
            <span className={`
              w-6 h-0.5 bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] transition-all duration-300
              ${menuOpen ? 'opacity-0 translate-x-4' : 'opacity-100'}
              group-hover:w-7
            `}></span>
            <span className={`
              w-6 h-0.5 bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] transition-all duration-500 transform
              ${menuOpen ? '-rotate-45 -translate-y-2 w-7' : ''}
              group-hover:w-7
            `}></span>
          </button>
        </div>
      </div>

      {/* Enhanced Mobile Menu */}
      <div className={`
        md:hidden overflow-hidden transition-all duration-700 ease-out
        ${menuOpen 
          ? 'max-h-96 opacity-100 bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-[#00C2C2]/10' 
          : 'max-h-0 opacity-0'
        }
      `}>
        <nav className="px-6 pb-8 pt-4 space-y-6 text-lg font-medium">
          {['Home', 'Services', 'Contact'].map((item, index) => (
            <Link 
              key={item}
              href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
              className="block text-[#cccccc] hover:text-white transition-all duration-500 transform hover:translate-x-3 border-b border-[#333333]/30 pb-4 group"
              onClick={() => setMenuOpen(false)}
              style={{ transitionDelay: menuOpen ? `${index * 100}ms` : '0ms' }}
            >
              <span className="flex items-center">
                <div className="w-2 h-2 bg-[#00C2C2] rounded-full opacity-0 group-hover:opacity-100 transform group-hover:scale-150 transition-all duration-300 mr-3"></div>
                {item}
              </span>
            </Link>
          ))}
          
          {/* Mobile CTA Button - тоже исправлен */}
          <button 
            onClick={handleGetQuote}
            className="w-full bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] text-[#0a0a0a] font-bold px-8 py-4 rounded-2xl hover:shadow-2xl hover:shadow-[#00C2C2]/30 transition-all duration-500 transform hover:scale-105 uppercase tracking-wider text-xs mt-6 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-0"></div>
            <span className="relative z-10 flex items-center justify-center">
              Get a Free Quote
              <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>
        </nav>
      </div>
    </header>
  )
}