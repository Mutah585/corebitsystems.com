// src/components/Footer.tsx
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-[#ededed] py-6 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-sm">© 2025 Corebit Systems. All rights reserved.</p>
        </div>
        <div className="flex space-x-4">
          <Link href="mailto:info@corebitsystems.com" className="hover:text-[#00C2C2] transition">
            Email
          </Link>
          <Link href="https://twitter.com/corebitsystems" className="hover:text-[#00C2C2] transition">
            Twitter
          </Link>
          <Link href="https://linkedin.com/company/corebitsystems" className="hover:text-[#00C2C2] transition">
            LinkedIn
          </Link>
        </div>
      </div>
    </footer>
  )
}