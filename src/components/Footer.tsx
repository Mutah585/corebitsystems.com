// src/components/Footer.tsx
'use client'
import Link from 'next/link'
import { useState } from 'react'
import EmailIcon from '@/components/icons/EmailIcon'
import PhoneIcon from '@/components/icons/PhoneIcon'
import TwitterIcon from '@/components/icons/TwitterIcon'
import InstagramIcon from '@/components/icons/InstagramIcon'
import FacebookIcon from '@/components/icons/FacebookIcon'
import LinkedInIcon from '@/components/icons/LinkedInIcon'

export default function Footer() {
  const [currentYear] = useState(new Date().getFullYear())

  return (
    <footer className="bg-gradient-to-t from-[#0a0a0a] to-[#151515] text-[#ededed] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00C2C2] to-transparent"></div>
      
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 border-2 border-[#00C2C2] rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-16 h-16 border border-[#00C2C2] rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-8 h-8 bg-[#00C2C2] rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] bg-clip-text text-transparent">
              Corebit Systems
            </h3>
            <p className="text-sm text-[#cccccc] leading-relaxed max-w-xs">
              International IT structure with infrastructure in Bulgaria and Montenegro. 
              We combine technical expertise, legal transparency and SaaS solutions.
            </p>
            <div className="flex space-x-3">
              {/* Social media icons with SVG */}
              {[
                { 
                  href: "mailto:info@corebitsystems.com", 
                  Icon: EmailIcon,
                  label: "Email",
                  bg: "hover:bg-blue-500/20"
                },
                { 
                  href: "tel:+359882905657", 
                  Icon: PhoneIcon,
                  label: "Phone", 
                  bg: "hover:bg-blue-500/20"
                },
                { 
                  href: "https://twitter.com/corebitsystems", 
                  Icon: TwitterIcon,
                  label: "Twitter", 
                  bg: "hover:bg-blue-500/20"
                },
                { 
                  href: "https://instagram.com/corebitsystems", 
                  Icon: InstagramIcon,
                  label: "Instagram", 
                  bg: "hhover:bg-blue-500/20"
                },
                { 
                  href: "https://facebook.com/corebitsystems", 
                  Icon: FacebookIcon,
                  label: "Facebook", 
                  bg: "hover:bg-blue-500/20"
                },
                { 
                  href: "https://linkedin.com/company/corebitsystems", 
                  Icon: LinkedInIcon,
                  label: "LinkedIn",
                  bg: "hover:bg-blue-500/20"
                }
              ].map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className={`
                    w-10 h-10 rounded-lg bg-white/5 border border-white/10 
                    flex items-center justify-center transition-all duration-300 
                    transform hover:scale-110 hover:border-[#00C2C2]/50 hover:text-[#00C2C2]
                    ${social.bg}
                  `}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white text-lg">Services</h4>
            <div className="space-y-3 text-sm">
              {[
                'Web Development',
                'Mobile Apps', 
                'Support & Maintenance',
                'IT Integrations',
                'Packages'
              ].map((service) => (
                <Link
                  key={service}
                  href={`/services/${service.toLowerCase().replace(/\s+/g, '-')}`}
                  className="block text-[#cccccc] hover:text-[#00C2C2] transition-all duration-300 transform hover:translate-x-2 group"
                >
                  <span className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-[#00C2C2] rounded-full opacity-0 group-hover:opacity-100 mr-3 transition-opacity duration-300"></div>
                    {service}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white text-lg">Navigation</h4>
            <div className="space-y-3 text-sm">
              {[
                { name: 'Home', href: '/' },
                { name: 'About', href: '/about' },
                { name: 'Services', href: '/services' },
                { name: 'Projects', href: '/projects' },
                { name: 'Contact', href: '/contact' }
              ].map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block text-[#cccccc] hover:text-[#00C2C2] transition-all duration-300 transform hover:translate-x-2 group"
                >
                  <span className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-[#00C2C2] rounded-full opacity-0 group-hover:opacity-100 mr-3 transition-opacity duration-300"></div>
                    {link.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white text-lg">Contact</h4>
            <div className="space-y-3 text-sm text-[#cccccc]">
              <div className="flex items-start space-x-3 group hover:text-[#00C2C2] transition-colors duration-300">
                <EmailIcon className="w-5 h-5 text-[#00C2C2] mt-0.5" />
                <a href="mailto:info@corebitsystems.com" className="hover:underline">
                  info@corebitsystems.com
                </a>
              </div>
              <div className="flex items-start space-x-3 group hover:text-[#00C2C2] transition-colors duration-300">
                <PhoneIcon className="w-5 h-5 text-[#00C2C2] mt-0.5" />
                <span>+359 88 290 5657</span>
              </div>
              <div className="flex items-start space-x-3 group hover:text-[#00C2C2] transition-colors duration-300">
                <svg className="w-5 h-5 text-[#00C2C2] mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Bulgaria, Burgas</span>
              </div>
              <div className="pt-4">
                <Link 
                  href="/contact"
                  className="inline-flex items-center bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] text-[#0a0a0a] font-bold px-6 py-3 rounded-lg hover:shadow-2xl hover:shadow-[#00C2C2]/30 transition-all duration-300 transform hover:scale-105 uppercase tracking-wide text-xs group"
                >
                  Contact Us
                  <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#333333]/50 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-[#999999]">
            <p>© {currentYear} Corebit Systems. All rights reserved.</p>
          </div>
          
          <div className="flex space-x-6 text-sm">
            <Link 
              href="/privacy" 
              className="text-[#999999] hover:text-[#00C2C2] transition-colors duration-300 hover:underline"
            >
              Privacy Policy
            </Link>
            <Link 
              href="/terms" 
              className="text-[#999999] hover:text-[#00C2C2] transition-colors duration-300 hover:underline"
            >
              Terms of Service
            </Link>
            <Link 
              href="/sitemap" 
              className="text-[#999999] hover:text-[#00C2C2] transition-colors duration-300 hover:underline"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}