import { ImageResponse } from "next/og";

export const runtime = "edge";

/* -------------------------------------------------------------
   SECURITY LIMITS (CRITICAL)
------------------------------------------------------------- */
const RATE_LIMIT_WINDOW = 60_000; // 1 минута
const RATE_LIMIT_MAX = 3; // 3 OG в минуту с IP
const MAX_TITLE_LENGTH = 80;
const MAX_SUBTITLE_LENGTH = 160;

const ipStore = new Map<string, { count: number; ts: number }>();

/* -------------------------------------------------------------
   RATE LIMIT + TTL PRUNE
------------------------------------------------------------- */
function pruneIpStore(now: number) {
  for (const [ip, entry] of ipStore) {
    if (now - entry.ts > RATE_LIMIT_WINDOW) {
      ipStore.delete(ip);
    }
  }
}

function rateLimit(ip: string): boolean {
  const now = Date.now();

  // TTL cleanup (lazy, edge-safe)
  pruneIpStore(now);

  const entry = ipStore.get(ip);

  if (!entry) {
    ipStore.set(ip, { count: 1, ts: now });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) return false;

  entry.count++;
  return true;
}

/* -------------------------------------------------------------
   IP HELPER (EDGE SAFE)
------------------------------------------------------------- */
function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

/* -------------------------------------------------------------
   TYPES
------------------------------------------------------------- */
type Lang = "en" | "ru" | "bg";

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

  let base =
    len < 14 ? 92 :
    len < 22 ? 82 :
    len < 32 ? 70 :
    len < 42 ? 58 :
    48;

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
  tagLabel: string | null
) => {
  const titleFontSize = autoFontSize(title, lang);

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
      display: tagLabel ? "inline-flex" : "none",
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
  /* RATE LIMIT */
  const ip = getClientIp(req);
  if (!rateLimit(ip)) {
    return new Response("Too Many Requests", { status: 429 });
  }

  const { searchParams } = new URL(req.url);

  const title =
    safeText(searchParams.get("title"), MAX_TITLE_LENGTH) ||
    "Corebit Systems";

  const subtitle =
    safeText(searchParams.get("subtitle"), MAX_SUBTITLE_LENGTH) ||
    "Premium Web Development & Mobile Apps";

  const accent = sanitizeAccent(searchParams.get("accent"));
  const lang = resolveLang(searchParams.get("lang"));
  const tagLabel = normalizeTagLabel(searchParams.get("tag"));

  const styles = createStyles(accent, title, subtitle, lang, tagLabel);

  return new ImageResponse(
    (
      <div style={styles.wrapper}>
        <div style={styles.glow} />

        <div style={styles.content}>
          {tagLabel && <div style={styles.chip}>{tagLabel}</div>}
          <div style={styles.title}>{title}</div>
          <div style={styles.subtitle}>{subtitle}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
