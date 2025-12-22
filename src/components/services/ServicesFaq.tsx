import type { ServicesFaqItem, ServicesUiSection } from "@/types/i18n";
import Link from "next/link";
import type { ReactNode } from "react";

interface ServicesFaqProps {
  faq?: ServicesFaqItem[];
  ui: ServicesUiSection["faq"];
  footerNote?: string;
  className?: string;
}

/* --------------------------------------------------------
 * Internal link map (longer phrases first!)
 * ------------------------------------------------------ */
const FAQ_LINKS = {
  "web platforms": "/services/web-development",
  "mobile applications": "/services/mobile-apps",
  "technical operations": "/services/support-maintenance",
  "service packages": "/services/packages",
  "integrations": "/services/it-integrations",
} as const;

/* --------------------------------------------------------
 * Render answer text with automatic internal links
 * ------------------------------------------------------ */
function renderAnswerWithLinks(text: string): ReactNode[] {
  if (!text) return [];

  const parts: ReactNode[] = [];
  let remainingText = text;

  while (remainingText.length > 0) {
    let earliestMatch:
      | { phrase: string; index: number; href: string }
      | null = null;

    for (const [phrase, href] of Object.entries(FAQ_LINKS)) {
      const index = remainingText
        .toLowerCase()
        .indexOf(phrase.toLowerCase());

      if (
        index !== -1 &&
        (earliestMatch === null || index < earliestMatch.index)
      ) {
        earliestMatch = { phrase, index, href };
      }
    }

    if (!earliestMatch) {
      parts.push(remainingText);
      break;
    }

    if (earliestMatch.index > 0) {
      parts.push(remainingText.slice(0, earliestMatch.index));
    }

    const matchedText = remainingText.slice(
      earliestMatch.index,
      earliestMatch.index + earliestMatch.phrase.length
    );

    parts.push(
      <Link
        key={`${earliestMatch.phrase}-${parts.length}`}
        href={earliestMatch.href}
        className="text-[#00C2C2] underline-offset-4 decoration-white/20 hover:underline transition-colors"
      >
        {matchedText}
      </Link>
    );

    remainingText = remainingText.slice(
      earliestMatch.index + earliestMatch.phrase.length
    );
  }

  return parts;
}

/* --------------------------------------------------------
 * Component
 * ------------------------------------------------------ */
export default function ServicesFaq({
  faq,
  ui,
  footerNote,
  className = "",
}: ServicesFaqProps) {
  if (!faq || faq.length === 0) return null;

  return (
    <section
      className={`mt-32 max-w-4xl ${className}`}
      aria-labelledby="services-faq-title"
    >
      {/* Section header */}
      <header className="mb-14 space-y-3">
        <span className="text-sm uppercase tracking-wider text-neutral-500">
          {ui.kicker}
        </span>

        <h2
          id="services-faq-title"
          className="text-3xl md:text-4xl font-light text-[#00C2C2]"
        >
          {ui.title}
        </h2>

        <p className="text-neutral-300 max-w-2xl">
          {ui.subtitle}
        </p>
      </header>

      {/* FAQ items */}
      <div className="divide-y divide-white/10 border-t border-white/10">
        {faq.map((item, index) => (
          <article
            key={index}
            id={`faq-${index}`}
            className="py-10 space-y-4"
          >
            <h3 className="text-lg md:text-xl text-neutral-100 font-medium">
              {item.question}
            </h3>

            <p className="text-neutral-400 leading-relaxed max-w-3xl">
              {renderAnswerWithLinks(item.answer)}
            </p>
          </article>
        ))}
      </div>

      {/* Footer note */}
      {footerNote && (
        <div className="pt-12">
          <p className="text-sm text-neutral-500 max-w-2xl">
            {footerNote}
          </p>
        </div>
      )}
    </section>
  );
}
