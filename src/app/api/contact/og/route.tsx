import { ImageResponse } from "next/og";

export const runtime = "edge";

// --------------------------------
// PREMIUM COREBIT STYLES
// --------------------------------
const createStyles = (accent: string) => ({
  wrapper: {
    width: "100%",
    height: "100%",
    position: "relative" as const,
    display: "flex",
    justifyContent: "center",
    flexDirection: "column" as const,
    paddingLeft: "80px",
    paddingRight: "80px",
    background: "linear-gradient(145deg, #020202, #0A0E11, #050505)",
    fontFamily: "Inter, sans-serif",
  },

  vignette: {
    position: "absolute" as const,
    inset: 0,
    background:
      "radial-gradient(circle at 30% 40%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.65) 90%)",
    opacity: 1,
  },

  glowCenter: {
    position: "absolute" as const,
    left: "-20%",
    top: "40%",
    width: "500px",
    height: "500px",
    borderRadius: "50%",
    background: `${accent}30`,
    filter: "blur(90px)",
    opacity: 0.45,
  },

  grid: {
    position: "absolute" as const,
    inset: 0,
    backgroundImage:
      "linear-gradient(115deg, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(115deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
    backgroundSize: "60px 60px",
    opacity: 0.15,
    transform: "skewY(8deg)",
  },

  sphere1: {
    position: "absolute" as const,
    right: "-180px",
    top: "48%",
    transform: "translateY(-50%)",
    width: "520px",
    height: "520px",
    borderRadius: "50%",
    border: `2px solid ${accent}40`,
    opacity: 0.45,
  },

  sphere2: {
    position: "absolute" as const,
    right: "-160px",
    top: "48%",
    transform: "translateY(-50%) rotate(18deg)",
    width: "520px",
    height: "520px",
    borderRadius: "50%",
    border: `2px solid ${accent}25`,
    opacity: 0.35,
  },

  sphere3: {
    position: "absolute" as const,
    right: "-140px",
    top: "48%",
    transform: "translateY(-50%) rotate(-18deg)",
    width: "520px",
    height: "520px",
    borderRadius: "50%",
    border: `2px solid ${accent}15`,
    opacity: 0.25,
  },

  rails: {
    position: "absolute" as const,
    right: "-20%",
    bottom: "25%",
    width: "150%",
    height: "12px",
    background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
    filter: "blur(18px)",
    opacity: 0.32,
    transform: "rotate(-6deg)",
  },

  rails2: {
    position: "absolute" as const,
    right: "-20%",
    bottom: "40%",
    width: "150%",
    height: "10px",
    background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
    filter: "blur(14px)",
    opacity: 0.25,
    transform: "rotate(4deg)",
  },

  content: {
    position: "relative" as const,
    zIndex: 20,
    display: "flex",
    flexDirection: "column" as const,
    maxWidth: "70%",
  },

  title: {
    fontSize: 82,
    fontWeight: 700,
    color: accent,
    textShadow: `0 0 28px ${accent}80`,
    marginBottom: "18px",
  },

  subtitle: {
    fontSize: 34,
    fontWeight: 300,
    color: "rgba(230,230,230,0.85)",
    lineHeight: 1.35,
    maxWidth: "90%",
  },

  signature: {
    position: "absolute" as const,
    bottom: "40px",
    left: "80px",
    fontSize: 22,
    fontWeight: 500,
    letterSpacing: "12px",
    color: `${accent}25`,
  },
});

// --------------------------------
// HANDLER
// --------------------------------
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const title = searchParams.get("title")?.slice(0, 70) || "Corebit Systems";
  const subtitle =
    searchParams.get("subtitle")?.slice(0, 140) ||
    "Premium Web Development & Mobile Apps";

  const accent = searchParams.get("accent") || "#00E2E2";

  const styles = createStyles(accent);

  return new ImageResponse(
    (
      <div style={styles.wrapper}>
        <div style={styles.vignette} />
        <div style={styles.glowCenter} />
        <div style={styles.grid} />
        <div style={styles.sphere1} />
        <div style={styles.sphere2} />
        <div style={styles.sphere3} />
        <div style={styles.rails} />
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
