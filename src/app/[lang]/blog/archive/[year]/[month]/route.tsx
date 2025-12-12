// src/app/api/og/blog/archive/[year]/[month]/route.tsx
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

/* -----------------------------------------
 * MONTH NAMES
 * -------------------------------------- */
const monthNames: Record<Locale, string[]> = {
  ru: [
    "Январь","Февраль","Март","Апрель","Май","Июнь",
    "Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"
  ],
  bg: [
    "Януари","Февруари","Март","Април","Май","Юни",
    "Юли","Август","Септември","Октомври","Ноември","Декември"
  ],
  en: [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ]
};

export async function GET(
  req: Request,
  props: { params: { year: string; month: string; lang: string } }
) {
  const { year, month, lang } = props.params;

  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale);

  const monthIndex = Number(month) - 1;
  const monthName = monthNames[locale][monthIndex] || month;

  /* -----------------------------------------
   * TITLE + SUBTITLE
   * -------------------------------------- */
  const title =
    locale === "ru" || locale === "bg"
      ? `${monthName} ${year}`
      : `${monthName} ${year}`;

  const subtitle =
    locale === "ru"
      ? "Архив по месяцам"
      : locale === "bg"
      ? "Месечен архив"
      : "Monthly Archive";

  /* -----------------------------------------
   * OG IMAGE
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
          background: "linear-gradient(140deg, #001018 0%, #00202A 100%)",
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
              "radial-gradient(circle at 35% 45%, rgba(0,194,194,0.35), transparent 65%)",
            filter: "blur(85px)",
          }}
        />

        {/* Neon lines */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "1px",
            background: "linear-gradient(to right, #00C2C2, transparent)",
            opacity: 0.4,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "90px",
            left: 0,
            right: 0,
            height: "1px",
            background: "linear-gradient(to right, transparent, #00C2C2)",
            opacity: 0.3,
          }}
        />

        {/* Calendar icon block */}
        <div
          style={{
            position: "absolute",
            top: "80px",
            right: "80px",
            width: "160px",
            height: "160px",
            borderRadius: "28px",
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(0,194,194,0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "64px",
            fontWeight: 300,
            letterSpacing: "-2px",
          }}
        >
          {String(month).padStart(2, "0")}
        </div>

        {/* Main Title */}
        <div
          style={{
            fontSize: "82px",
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
