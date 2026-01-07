// src/components/Footer.tsx
"use client";

import { useEffect } from "react";
import Link from "next/link";
import type { FooterSection } from "@/types/i18n";

import { acceptTerms, hasAcceptedTerms } from "@/lib/terms-acceptance";

import EmailIcon from "@/components/icons/EmailIcon";
import PhoneIcon from "@/components/icons/PhoneIcon";
import TwitterIcon from "@/components/icons/TwitterIcon";
import InstagramIcon from "@/components/icons/InstagramIcon";
import FacebookIcon from "@/components/icons/FacebookIcon";
import LinkedInIcon from "@/components/icons/LinkedInIcon";

interface FooterProps {
  dict: FooterSection;
  lang: string;
}

export default function Footer({ dict, lang }: FooterProps) {
  /* --------------------------------------------------------
   * Auto year (NOT i18n, NOT hardcoded)
   * ------------------------------------------------------ */
  const currentYear = new Date().getFullYear();

  /* --------------------------------------------------------
   * Implicit browse-wrap Terms acceptance
   * ------------------------------------------------------ */
  useEffect(() => {
    if (!hasAcceptedTerms()) {
      acceptTerms("footer");
    }
  }, []);

  return (
    <footer className="relative bg-[#0a0a0a] text-[#ededed]">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00C2C2]/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 py-12 sm:py-16">
        {/* MAIN */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          {/* Identity */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-[#00C2C2]">
              Corebit Systems
            </h3>

            <p className="text-sm text-[#bdbdbd] leading-relaxed max-w-xs">
              {dict.companyDescription}
            </p>

            <div className="flex items-center gap-3 pt-2">
              {[
                {
                  href: "mailto:info@corebitsystems.io",
                  Icon: EmailIcon,
                  label: "Email",
                },
                {
                  href: "tel:+359882905657",
                  Icon: PhoneIcon,
                  label: "Phone",
                },
                {
                  href: "https://twitter.com/corebitsystems",
                  Icon: TwitterIcon,
                  label: "Twitter",
                },
                {
                  href: "https://instagram.com/corebitsystems",
                  Icon: InstagramIcon,
                  label: "Instagram",
                },
                {
                  href: "https://facebook.com/corebitsystems",
                  Icon: FacebookIcon,
                  label: "Facebook",
                },
                {
                  href: "https://linkedin.com/company/corebitsystems",
                  Icon: LinkedInIcon,
                  label: "LinkedIn",
                },
              ].map(({ href, Icon, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    w-8 h-8 sm:w-9 sm:h-9
                    rounded-md
                    flex items-center justify-center
                    border border-white/10
                    text-[#cccccc]
                    hover:text-[#00C2C2]
                    hover:border-[#00C2C2]/40
                    transition-all duration-300
                  "
                >
                  <Icon className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white/90">
              {dict.services}
            </h4>

            <div className="space-y-2 text-sm">
              {[
                { label: dict.servicesList.web, slug: "web-development" },
                { label: dict.servicesList.mobile, slug: "mobile-apps" },
                { label: dict.servicesList.support, slug: "support-maintenance" },
                { label: dict.servicesList.integrations, slug: "it-integrations" },
                { label: dict.servicesList.packages, slug: "packages" },
              ].map((service) => (
                <Link
                  key={service.slug}
                  href={`/${lang}/services/${service.slug}`}
                  className="block text-[#bdbdbd] hover:text-[#00C2C2] transition-colors"
                >
                  {service.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white/90">
              {dict.navigation}
            </h4>

            <div className="space-y-2 text-sm">
              {[
                { name: dict.navList.services, href: "/services" },
                { name: dict.navList.blog, href: "/blog" },
                { name: dict.navList.projects, href: "/projects" },
                { name: dict.navList.contact, href: "/contact" },
              ].map((link) => (
                <Link
                  key={link.name}
                  href={`/${lang}${link.href}`}
                  className="block text-[#bdbdbd] hover:text-[#00C2C2] transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white/90">
              {dict.contact}
            </h4>

            <div className="space-y-2 text-sm text-[#bdbdbd]">
              <p>info@corebitsystems.io</p>
              <p>+359 88 290 5657</p>
              <p>Bulgaria, Burgas</p>
              <p className="pt-2 text-xs text-[#888]">{dict.replyTime}</p>
            </div>

            <div className="pt-3">
              <Link
                href={`/${lang}/contact`}
                className="
                  inline-flex items-center
                  px-4 py-2 sm:px-5 sm:py-2.5
                  rounded-full
                  border border-[#00C2C2]/40
                  text-[#00C2C2] text-sm font-medium
                  hover:bg-[#00C2C2]/10
                  transition-all duration-300
                "
              >
                {dict.contactUs}
              </Link>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 pt-4 sm:pt-6 flex flex-col gap-3 text-xs text-[#888]">
          <p>
            © {currentYear} Corebit Systems. {dict.rights}
          </p>

          {/* Explicit Terms acceptance */}
          <p className="text-[11px] text-[#777] leading-relaxed">
            {dict.termsAcceptance}{" "}
            <Link
              href={`/${lang}/terms`}
              className="text-[#00C2C2] hover:underline"
            >
              {dict.termsOfService}
            </Link>
            .
          </p>

          <div className="flex flex-wrap gap-4 pt-1">
            <Link href={`/${lang}/privacy`} className="hover:text-[#00C2C2]">
              {dict.privacyPolicy}
            </Link>
            <Link href={`/${lang}/terms`} className="hover:text-[#00C2C2]">
              {dict.termsOfService}
            </Link>
            <Link
              href={`/${lang}/cookie-policy`}
              className="hover:text-[#00C2C2]"
            >
              {dict.cookiePolicy}
            </Link>
            <Link href={`/${lang}/sitemap`} className="hover:text-[#00C2C2]">
              {dict.sitemap}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
