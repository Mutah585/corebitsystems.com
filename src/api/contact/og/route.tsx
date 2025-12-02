/* eslint-disable react/no-inline-styles */

// src/app/api/og/route.tsx
import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const title = searchParams.get("title")?.slice(0, 70) || "Corebit Systems";
  const subtitle =
    searchParams.get("subtitle")?.slice(0, 140) ||
    "Premium Web Development & Mobile Apps";

  const accent =
    searchParams.get("accent") || "#00E2E2"; // бирюзовый по умолчанию

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "flex",
          padding: "70px",
          justifyContent: "center",
          flexDirection: "column",
          background: "linear-gradient(135deg, #010101, #0A0D0F, #060606)",
          fontFamily: "Inter, sans-serif",
          color: "white",
        }}
      >
        {/* --- GLOW BACKGROUND --- */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 60%, rgba(0,226,226,0.25), transparent 70%)",
            filter: "blur(40px)",
            opacity: 0.7,
          }}
        />

        {/* --- 3D PERSPECTIVE GRID (Vision Pro style) --- */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
            opacity: 0.12,
            transform: "perspective(900px) rotateX(60deg) scale(1.3)",
          }}
        />

        {/* --- 3D LIGHT RAILS (неоновые дороги) --- */}
        <div
          style={{
            position: "absolute",
            left: "-10%",
            bottom: "20%",
            width: "140%",
            height: "12px",
            background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
            filter: "blur(12px)",
            transform: "rotate(6deg)",
            opacity: 0.5,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "-10%",
            bottom: "42%",
            width: "140%",
            height: "12px",
            background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
            filter: "blur(16px)",
            transform: "rotate(-4deg)",
            opacity: 0.35,
          }}
        />

        {/* --- HOLOGRAPHIC CHROME FILM --- */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(115deg, rgba(255,255,255,0.15), transparent 40%, rgba(255,255,255,0.12))",
            mixBlendMode: "overlay",
            opacity: 0.15,
          }}
        />

        {/* --- 3D WIREFRAME SPHERE --- */}
        <div
          style={{
            position: "absolute",
            right: "-140px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "520px",
            height: "520px",
            borderRadius: "50%",
            border: `2px solid ${accent}40`,
            opacity: 0.4,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "-140px",
            top: "50%",
            transform: "translateY(-50%) rotate(25deg)",
            width: "520px",
            height: "520px",
            borderRadius: "50%",
            border: `2px solid ${accent}25`,
            opacity: 0.35,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "-140px",
            top: "50%",
            transform: "translateY(-50%) rotate(-25deg)",
            width: "520px",
            height: "520px",
            borderRadius: "50%",
            border: `2px solid ${accent}25`,
            opacity: 0.32,
          }}
        />

        {/* --- CONTENT --- */}
        <div style={{ position: "relative", zIndex: 10, maxWidth: "75%" }}>
          <h1
            style={{
              fontSize: 70,
              fontWeight: 700,
              marginBottom: 22,
              color: accent,
              textShadow: `0 0 25px ${accent}80, 0 0 40px ${accent}50`,
            }}
          >
            {title}
          </h1>

          <p
            style={{
              fontSize: 32,
              fontWeight: 300,
              lineHeight: 1.35,
              color: "#D0D0D0",
              textShadow: "0 0 14px rgba(255,255,255,0.14)",
            }}
          >
            {subtitle}
          </p>
        </div>

        {/* --- COREBIT STRIP — TECH SIGNATURE --- */}
        <div
          style={{
            position: "absolute",
            right: -50,
            top: "50%",
            transform: "translateY(-50%) rotate(90deg)",
            fontSize: 34,
            fontWeight: 600,
            color: `${accent}30`,
            letterSpacing: "18px",
            textShadow: `0 0 16px ${accent}40`,
          }}
        >
          COREBIT SYSTEMS
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
