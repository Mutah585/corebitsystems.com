import Link from 'next/link'

export const metadata = {
  title: 'Privacy Policy — Corebit Systems',
  description: 'Политика конфиденциальности Corebit Systems: как мы обрабатываем данные и обеспечиваем безопасность.',
}

export default function PrivacyPolicyPage() {
  const lastUpdated = new Date().toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-10 text-center">
          Privacy Policy
        </h1>

        <div className="space-y-8 text-base sm:text-lg leading-relaxed text-[#cccccc]">
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">1. Introduction</h2>
            <p>
              Corebit Systems is committed to protecting your privacy. This policy explains how we collect, use, and safeguard your personal information.
            </p>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">2. Data We Collect</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Name and contact details (email, phone)</li>
              <li>Business information provided via forms</li>
              <li>Technical data (IP address, browser type)</li>
              <li>Usage data (pages visited, interactions)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">3. How We Use Your Data</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>To respond to inquiries and provide services</li>
              <li>To improve our website and user experience</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">4. Data Protection</h2>
            <p>
              We use secure servers, encrypted connections, and access controls to protect your data. We do not sell or share your personal information with third parties.
            </p>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">5. Your Rights</h2>
            <p>
              You have the right to access, correct, or delete your personal data. To exercise these rights, contact us at <Link href="mailto:info@corebitsystems.com" className="text-[#00C2C2] underline">info@corebitsystems.com</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">6. Updates</h2>
            <p>
              We may update this policy from time to time. Changes will be posted on this page with the updated date.
            </p>
          </section>
        </div>

        <p className="text-sm text-[#999999] mt-12 text-center">
          Last updated: {lastUpdated}
        </p>
      </div>
    </main>
  )
}