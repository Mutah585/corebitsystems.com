// src/app/api/og/route.tsx
import { ImageResponse } from "next/og";

export const runtime = "edge";

type Lang = "en" | "ru" | "bg";

// ---------------- AUTO FONT SIZE (V3.2, с учётом языка) ----------------
function autoFontSize(title: string, lang: Lang) {
  const len = title.length;

  let base: number;

  if (len < 14) base = 92;      // очень короткие
  else if (len < 22) base = 82; // короткие
  else if (len < 32) base = 70; // средние
  else if (len < 42) base = 58; // длинные
  else base = 48;               // очень длинные

  // Для кириллицы чуть уменьшаем, чтобы не рвало строки
  if (lang === "ru" || lang === "bg") {
    if (base >= 82) return base - 4;
  }

  return base;
}

function resolveLang(input: string | null): Lang {
  if (input === "ru" || input === "bg") return input;
  return "en";
}

function normalizeTagLabel(tag: string | null): string | null {
  if (!tag) return null;
  if (tag === "default") return null;

  const trimmed = tag.trim();
  if (!trimmed) return null;

  // Нормальный human-readable вид: BLOG → BLOG, ai-ml → AI · ML, etc.
  if (trimmed.includes(" ")) {
    return trimmed.toUpperCase();
  }

  return trimmed.replace(/[-_]/g, " ").toUpperCase();
}

const createStyles = (
  accent: string,
  title: string,
  subtitle: string,
  lang: Lang,
  tagLabel: string | null
) => {
  const titleFontSize = autoFontSize(title, lang);

  // Немного подстраиваем ширину контента под язык
  const contentMaxWidth =
    lang === "en" ? "72%" : lang === "ru" ? "66%" : "68%";

  const subtitleMaxWidth =
    lang === "en" ? "80%" : lang === "ru" ? "78%" : "80%";

  return {
    wrapper: {
      width: "100%",
      height: "100%",
      position: "relative" as const,
      display: "flex",
      justifyContent: "center",
      flexDirection: "column" as const,
      paddingLeft: "90px",
      paddingRight: "90px",
      paddingTop: "32px",
      paddingBottom: "40px",
      background: "linear-gradient(155deg, #020203, #05070B 55%, #020203)",
      fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      color: "white",
    },

    vignette: {
      position: "absolute" as const,
      inset: 0,
      background:
        "radial-gradient(circle at 35% 40%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 85%)",
      opacity: 1,
    },

    glowSoft: {
      position: "absolute" as const,
      left: "-14%",
      top: "44%",
      width: "440px",
      height: "440px",
      borderRadius: "50%",
      background: `${accent}22`,
      filter: "blur(120px)",
      opacity: 0.5,
    },

    grid: {
      position: "absolute" as const,
      inset: 0,
      backgroundImage:
        "linear-gradient(115deg, rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(115deg, rgba(255,255,255,0.028) 1px, transparent 1px)",
      backgroundSize: "60px 60px",
      opacity: 0.16,
      transform: "skewY(5deg)",
    },

    sphere1: {
      position: "absolute" as const,
      right: "-110px",
      top: "44%",
      transform: "translateY(-50%)",
      width: "440px",
      height: "440px",
      borderRadius: "50%",
      border: `2px solid ${accent}35`,
      opacity: 0.34,
    },

    sphere2: {
      position: "absolute" as const,
      right: "-98px",
      top: "44%",
      transform: "translateY(-50%) rotate(16deg)",
      width: "440px",
      height: "440px",
      borderRadius: "50%",
      border: `2px solid ${accent}22`,
      opacity: 0.27,
    },

    sphere3: {
      position: "absolute" as const,
      right: "-86px",
      top: "44%",
      transform: "translateY(-50%) rotate(-16deg)",
      width: "440px",
      height: "440px",
      borderRadius: "50%",
      border: `2px solid ${accent}16`,
      opacity: 0.22,
    },

    rails1: {
      position: "absolute" as const,
      right: "-18%",
      bottom: "32%",
      width: "150%",
      height: "12px",
      background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
      filter: "blur(18px)",
      opacity: 0.26,
      transform: "rotate(-5deg)",
    },

    rails2: {
      position: "absolute" as const,
      right: "-18%",
      bottom: "46%",
      width: "150%",
      height: "10px",
      background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
      filter: "blur(15px)",
      opacity: 0.2,
      transform: "rotate(4deg)",
    },

    content: {
      position: "relative" as const,
      zIndex: 20,
      display: "flex",
      flexDirection: "column" as const,
      maxWidth: contentMaxWidth,
      marginTop: "-6px",
      lineHeight: 1.14,
    },

    categoryChip: {
      display: tagLabel ? "inline-flex" : "none",
      alignItems: "center",
      justifyContent: "center",
      padding: "6px 18px",
      borderRadius: "999px",
      border: `1px solid ${accent}66`,
      background: "rgba(2, 6, 10, 0.82)",
      fontSize: 18,
      fontWeight: 500,
      letterSpacing: "0.16em",
      textTransform: "uppercase" as const,
      color: "rgba(238, 244, 247, 0.96)",
      marginBottom: "24px",
      backdropFilter: "blur(12px)",
    },

    title: {
      fontSize: titleFontSize,
      fontWeight: 700,
      color: accent,
      textShadow: `0 0 36px ${accent}A0`,
      marginBottom: "16px",
    },

    subtitle: {
      fontSize: 34,
      fontWeight: 300,
      color: "rgba(228,230,233,0.96)",
      lineHeight: 1.34,
      maxWidth: subtitleMaxWidth,
    },

    accentBar: {
      position: "absolute" as const,
      left: "90px",
      right: "90px",
      bottom: "52px",
      height: "1px",
      background: `linear-gradient(90deg, transparent, ${accent}D0, transparent)`,
      opacity: 0.9,
    },

    accentDot: {
      position: "absolute" as const,
      left: "90px",
      bottom: "48px",
      width: "10px",
      height: "10px",
      borderRadius: "999px",
      backgroundColor: accent,
      boxShadow: `0 0 18px ${accent}CC`,
    },

    signature: {
      position: "absolute" as const,
      bottom: "64px",
      right: "90px",
      fontSize: 22,
      fontWeight: 500,
      letterSpacing: "0.9em",
      color: `${accent}33`,
    },
  };
};

// ---------------- HANDLER ----------------
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const title =
    searchParams.get("title")?.slice(0, 80) || "Corebit Systems";
  const subtitle =
    searchParams.get("subtitle")?.slice(0, 160) ||
    "Premium Web Development & Mobile Apps";

  const accent = searchParams.get("accent") || "#00E2E2";

  const langParam = searchParams.get("lang");
  const lang = resolveLang(langParam);

  const rawTag = searchParams.get("tag");
  const tagLabel = normalizeTagLabel(rawTag);

  const styles = createStyles(accent, title, subtitle, lang, tagLabel);

  return new ImageResponse(
    (
      <div style={styles.wrapper}>
        <div style={styles.vignette} />
        <div style={styles.glowSoft} />
        <div style={styles.grid} />

        <div style={styles.sphere1} />
        <div style={styles.sphere2} />
        <div style={styles.sphere3} />

        <div style={styles.rails1} />
        <div style={styles.rails2} />

        <div style={styles.content}>
          {tagLabel && (
            <div style={styles.categoryChip}>{tagLabel}</div>
          )}

          <h1 style={styles.title}>{title}</h1>
          <p style={styles.subtitle}>{subtitle}</p>
        </div>

        <div style={styles.accentBar} />
        <div style={styles.accentDot} />

        <div style={styles.signature}>COREBIT SYSTEMS</div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
