import Link from 'next/link'

export const metadata = {
  title: 'Terms of Service — Corebit Systems',
  description: 'Условия использования Corebit Systems: правила, ответственность, права и ограничения.',
}

export default function TermsPage() {
  const lastUpdated = new Date().toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-10 text-center">
          Terms of Service
        </h1>

        <div className="space-y-8 text-base sm:text-lg leading-relaxed text-[#cccccc]">
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing or using Corebit Systems, you agree to be bound by these Terms of Service and all applicable laws and regulations.
            </p>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">2. Services Provided</h2>
            <p>
              Corebit Systems offers digital services including web development, mobile apps, integrations, and support. Details are available on our <Link href="/services" className="text-[#00C2C2] underline">Services</Link> page.
            </p>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">3. User Responsibilities</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Provide accurate information when contacting us</li>
              <li>Respect intellectual property and usage limits</li>
              <li>Do not misuse or attempt to disrupt our services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">4. Intellectual Property</h2>
            <p>
              All content, code, and designs provided by Corebit Systems remain our intellectual property unless otherwise agreed in writing.
            </p>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">5. Limitation of Liability</h2>
            <p>
              Corebit Systems is not liable for any indirect or consequential damages arising from the use of our services.
            </p>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">6. Changes to Terms</h2>
            <p>
              We may update these terms periodically. Continued use of our services implies acceptance of the updated terms.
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