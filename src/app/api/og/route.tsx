// src/app/api/og/route.ts
import { ImageResponse } from "next/og";
import { checkRateLimit } from "@/lib/security/rateLimit";

export const runtime = "edge";

/* -------------------------------------------------------------
   SECURITY LIMITS (CRITICAL)
------------------------------------------------------------- */
const MAX_TITLE_LENGTH = 80;
const MAX_SUBTITLE_LENGTH = 160;

/**
 * Optional "hard" protection:
 * If you set OG_INTERNAL_TOKEN in env, we will require it for non-social bots.
 * Social crawlers (X/Twitter, Facebook, Slack, Discord, etc.) are allowed
 * WITHOUT token so link previews always work.
 */
const OG_TOKEN = process.env.OG_INTERNAL_TOKEN || "";

/* -------------------------------------------------------------
   TYPES
------------------------------------------------------------- */
type Lang = "en" | "ru" | "bg";

/* -------------------------------------------------------------
   IP HELPER (EDGE SAFE)
------------------------------------------------------------- */
function getClientIp(req: Request): string {
  const cf = req.headers.get("cf-connecting-ip");
  if (cf) return cf.trim();

  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();

  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();

  return "unknown";
}

/* -------------------------------------------------------------
   SOCIAL BOT DETECTION (for link previews)
------------------------------------------------------------- */
function isSocialBot(req: Request): boolean {
  const ua = (req.headers.get("user-agent") || "").toLowerCase();

  // X / Twitter
  if (ua.includes("twitterbot")) return true;

  // Meta / Facebook / Instagram
  if (ua.includes("facebookexternalhit") || ua.includes("facebot")) return true;

  // LinkedIn
  if (ua.includes("linkedinbot")) return true;

  // Slack
  if (ua.includes("slackbot") || ua.includes("slack-imgproxy")) return true;

  // Discord
  if (ua.includes("discordbot")) return true;

  // Telegram (link preview)
  if (ua.includes("telegrambot")) return true;

  // WhatsApp (sometimes)
  if (ua.includes("whatsapp")) return true;

  // Generic previewers
  if (ua.includes("embedly") || ua.includes("quora link preview")) return true;

  return false;
}

/* -------------------------------------------------------------
   AUTH (SAFE DEFAULT)
   - If OG_TOKEN is NOT set -> public (still rate-limited)
   - If OG_TOKEN IS set -> require token for normal clients
     but allow known social bots without token (previews must work)
------------------------------------------------------------- */
function isAuthorized(req: Request, searchParams: URLSearchParams): boolean {
  if (!OG_TOKEN) return true;

  // Social bots must work even if token exists
  if (isSocialBot(req)) return true;

  const token =
    searchParams.get("token") ||
    req.headers.get("x-og-token") ||
    req.headers.get("x-internal-token") ||
    "";

  return token === OG_TOKEN;
}

/* -------------------------------------------------------------
   HELPERS
------------------------------------------------------------- */
function safeText(input: string | null, max: number): string {
  if (!input) return "";
  return input
    .replace(/[\u0000-\u001F\u007F]/g, "") // control chars
    .slice(0, max);
}

function resolveLang(input: string | null): Lang {
  if (input === "ru" || input === "bg") return input;
  return "en";
}

function normalizeTagLabel(tag: string | null): string | null {
  if (!tag) return null;
  const trimmed = tag.trim();
  if (!trimmed || trimmed === "default") return null;
  return trimmed.replace(/[-_]/g, " ").toUpperCase().slice(0, 24);
}

function sanitizeAccent(accent: string | null): string {
  if (!accent) return "#00E2E2";
  if (/^#[0-9a-fA-F]{6}$/.test(accent)) return accent;
  return "#00E2E2";
}

/* -------------------------------------------------------------
   FONT SIZE
------------------------------------------------------------- */
function autoFontSize(title: string, lang: Lang) {
  const len = title.length;

  let base = len < 14 ? 92 : len < 22 ? 82 : len < 32 ? 70 : len < 42 ? 58 : 48;

  if ((lang === "ru" || lang === "bg") && base >= 82) {
    base -= 4;
  }

  return base;
}

/* -------------------------------------------------------------
   STYLES
------------------------------------------------------------- */
const createStyles = (
  accent: string,
  title: string,
  subtitle: string,
  lang: Lang,
  tagLabel: string | null,
) => {
  const titleFontSize = autoFontSize(title, lang);

  const contentMaxWidth = lang === "en" ? "72%" : lang === "ru" ? "66%" : "68%";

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
      paddingLeft: "120px",
      paddingRight: "80px",
      background: "linear-gradient(155deg, #020203, #05070B 55%, #020203)",
      fontFamily:
        "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      color: "white",
    },

    glow: {
      position: "absolute" as const,
      left: "-16%",
      top: "42%",
      width: "460px",
      height: "460px",
      borderRadius: "50%",
      background: `${accent}22`,
      filter: "blur(160px)",
      opacity: 0.65,
    },

    content: {
      position: "relative" as const,
      display: "flex",
      flexDirection: "column" as const,
      maxWidth: contentMaxWidth,
    },

    chip: {
      display: tagLabel ? "flex" : "none",
      alignSelf: "flex-start",
      padding: "7px 22px",
      borderRadius: "999px",
      border: `1px solid ${accent}55`,
      fontSize: 16,
      letterSpacing: "0.22em",
      marginBottom: "28px",
      textTransform: "uppercase" as const,
      opacity: 0.9,
    },

    title: {
      fontSize: titleFontSize,
      fontWeight: 700,
      color: accent,
      marginBottom: "18px",
      letterSpacing: "-0.02em",
      lineHeight: 1.1,
    },

    subtitle: {
      fontSize: 34,
      fontWeight: 300,
      maxWidth: subtitleMaxWidth,
      opacity: 0.88,
      lineHeight: 1.35,
    },
  };
};

/* -------------------------------------------------------------
   HANDLER
------------------------------------------------------------- */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  /* ---------------- AUTH (safe) ---------------- */
  if (!isAuthorized(req, searchParams)) {
    return new Response("Unauthorized", {
      status: 401,
      headers: { "Cache-Control": "no-store" },
    });
  }

  /* ---------------- RATE LIMIT (Upstash) ---------------- */
  const ip = getClientIp(req);
  const rate = await checkRateLimit("og", ip);

  if (!rate.success) {
    return new Response("Too Many Requests", {
      status: 429,
      headers: {
        "Retry-After": String(rate.reset ?? 60),
        "Cache-Control": "no-store",
      },
    });
  }

  /* ---------------- PARAMS ---------------- */
  const title =
    safeText(searchParams.get("title"), MAX_TITLE_LENGTH) || "Corebit Systems";

  const subtitle =
    safeText(searchParams.get("subtitle"), MAX_SUBTITLE_LENGTH) ||
    "Premium Web Development & Mobile Apps";

  const accent = sanitizeAccent(searchParams.get("accent"));
  const lang = resolveLang(searchParams.get("lang"));
  const tagLabel = normalizeTagLabel(searchParams.get("tag"));

  const styles = createStyles(accent, title, subtitle, lang, tagLabel);

  /* ---------------- IMAGE GENERATION ----------------
     Create ImageResponse first, then convert to bytes.
     This avoids some crawlers failing on streamed/chunked responses.
  --------------------------------------------------- */
  const img = new ImageResponse(
    <div style={styles.wrapper}>
      <div style={styles.glow} />

      <div style={styles.content}>
        {tagLabel && <div style={styles.chip}>{tagLabel}</div>}
        <div style={styles.title}>{title}</div>
        <div style={styles.subtitle}>{subtitle}</div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      // headers тут можно оставить, но ниже мы вернём свой Response с Content-Length
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
      },
    },
  );

  // ✅ Convert to concrete bytes (Edge-safe)
  const ab = await img.arrayBuffer();
  const bytes = new Uint8Array(ab);

  // ✅ Return a normal Response with explicit Content-Length
  // Meta/Facebook is much happier with this than a streamed ImageResponse.
  return new Response(bytes, {
    status: 200,
    headers: {
      "Content-Type": "image/png",
      "Content-Length": String(bytes.byteLength),
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
