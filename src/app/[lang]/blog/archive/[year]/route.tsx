// src/app/api/og/blog/archive/[year]/route.tsx
import { ImageResponse } from "next/og";
import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

export const runtime = "edge";

/* -----------------------------------------
 * SAFE LOCALE CHECK
 * -------------------------------------- */
function isLocale(x: string): x is Locale {
  return locales.includes(x as Locale);
}

export async function GET(
  req: Request,
  props: { params: { year: string; lang: string } }
) {
  const { year, lang } = props.params;

  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale);

  /* -----------------------------------------
   * TITLE + SUBTITLE BY LOCALE
   * -------------------------------------- */
  const title =
    locale === "ru"
      ? `Архив ${year}`
      : locale === "bg"
      ? `Архив ${year}`
      : `Archive ${year}`;

  const subtitle =
    locale === "ru"
      ? "Архив блога Corebit Systems"
      : locale === "bg"
      ? "Архив на блога Corebit Systems"
      : "Corebit Systems Blog Archive";

  /* -----------------------------------------
   * OG IMAGE (1200×630)
   * -------------------------------------- */
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #001018 0%, #001F29 100%)",
          color: "white",
          fontFamily: "Geist, sans-serif",
          position: "relative",
        }}
      >
        {/* Glow background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 30% 40%, rgba(0,194,194,0.35), transparent 60%)",
            filter: "blur(80px)",
          }}
        />

        {/* Main Title */}
        <div
          style={{
            fontSize: "92px",
            fontWeight: 300,
            marginBottom: "20px",
            letterSpacing: "-1px",
          }}
        >
          {title}
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: "32px",
            opacity: 0.8,
            marginTop: "10px",
            letterSpacing: "0.5px",
          }}
        >
          {subtitle}
        </div>

        {/* Logo */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            right: 60,
            fontSize: 32,
            opacity: 0.8,
          }}
        >
          Corebit Systems
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
