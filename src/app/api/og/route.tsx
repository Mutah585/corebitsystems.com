import { ImageResponse } from "next/og";

export const runtime = "edge";

// ---------------- AUTO FONT SIZE (V3.1) ----------------
function autoFontSize(title: string) {
  const len = title.length;

  if (len < 14) return 92;   // короткие названия
  if (len < 22) return 82;   // средние
  if (len < 32) return 70;   // длиннее
  if (len < 42) return 58;   // очень длинные
  return 48;                 // русские гиганты
}

const createStyles = (accent: string, title: string) => {
  const fontSize = autoFontSize(title);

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
      paddingTop: "20px",
      background: "linear-gradient(155deg, #020203, #0A0E11 60%, #040507)",
      fontFamily: "Inter, sans-serif",
      color: "white",
    },

    vignette: {
      position: "absolute" as const,
      inset: 0,
      background:
        "radial-gradient(circle at 35% 40%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.55) 85%)",
      opacity: 1,
    },

    glowSoft: {
      position: "absolute" as const,
      left: "-12%",
      top: "42%",
      width: "420px",
      height: "420px",
      borderRadius: "50%",
      background: `${accent}22`,
      filter: "blur(110px)",
      opacity: 0.45,
    },

    grid: {
      position: "absolute" as const,
      inset: 0,
      backgroundImage:
        "linear-gradient(115deg, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(115deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
      backgroundSize: "60px 60px",
      opacity: 0.15,
      transform: "skewY(6deg)",
    },

    sphere1: {
      position: "absolute" as const,
      right: "-110px",
      top: "42%",
      transform: "translateY(-50%)",
      width: "440px",
      height: "440px",
      borderRadius: "50%",
      border: `2px solid ${accent}35`,
      opacity: 0.33,
    },

    sphere2: {
      position: "absolute" as const,
      right: "-100px",
      top: "42%",
      transform: "translateY(-50%) rotate(16deg)",
      width: "440px",
      height: "440px",
      borderRadius: "50%",
      border: `2px solid ${accent}22`,
      opacity: 0.26,
    },

    sphere3: {
      position: "absolute" as const,
      right: "-90px",
      top: "42%",
      transform: "translateY(-50%) rotate(-16deg)",
      width: "440px",
      height: "440px",
      borderRadius: "50%",
      border: `2px solid ${accent}15`,
      opacity: 0.20,
    },

    rails1: {
      position: "absolute" as const,
      right: "-18%",
      bottom: "30%",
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
      bottom: "44%",
      width: "150%",
      height: "10px",
      background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
      filter: "blur(15px)",
      opacity: 0.20,
      transform: "rotate(4deg)",
    },

    content: {
      position: "relative" as const,
      zIndex: 20,
      display: "flex",
      flexDirection: "column" as const,
      maxWidth: "70%", // ← Чуть больше для RU
      marginTop: "-10px",
      lineHeight: 1.15,
    },

    title: {
      fontSize,
      fontWeight: 700,
      color: accent,
      textShadow: `0 0 36px ${accent}A0`,
      marginBottom: "14px",
    },

    subtitle: {
      fontSize: 34,
      fontWeight: 300,
      color: "rgba(230,230,230,0.92)",
      lineHeight: 1.34,
      maxWidth: "80%",
    },

    signature: {
      position: "absolute" as const,
      bottom: "64px",
      left: "90px",
      fontSize: 24,
      fontWeight: 500,
      letterSpacing: "14px",
      color: `${accent}24`,
    },
  };
};

// ---------------- HANDLER ----------------
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const title = searchParams.get("title")?.slice(0, 80) || "Corebit Systems";
  const subtitle =
    searchParams.get("subtitle")?.slice(0, 160) ||
    "Premium Web Development & Mobile Apps";

  const accent = searchParams.get("accent") || "#00E2E2";

  const styles = createStyles(accent, title);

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
          <h1 style={styles.title}>{title}</h1>
          <p style={styles.subtitle}>{subtitle}</p>
        </div>

        <div style={styles.signature}>COREBIT SYSTEMS</div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
