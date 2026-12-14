import { ImageResponse } from "next/og";

export const alt = "Veyron Soft — Siz İsteyin, Biz Kodlayalım";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Google Fonts'tan sadece kullanılan glyph'leri çek (Türkçe karakterler dahil)
async function loadFont(weight: 400 | 700, text: string) {
  const url = `https://fonts.googleapis.com/css2?family=Inter:wght@${weight}&text=${encodeURIComponent(
    text
  )}`;
  const css = await (await fetch(url)).text();
  const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/);
  if (!src) throw new Error("font yüklenemedi");
  return (await fetch(src[1])).arrayBuffer();
}

export default async function Image() {
  const text =
    "Veyron Soft Siz İsteyin, Biz Kodlayalım iOS · Android · Web · Embedded";
  const [regular, bold] = await Promise.all([
    loadFont(400, text),
    loadFont(700, text),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#080b14",
          position: "relative",
          fontFamily: "Inter",
        }}
      >
        {/* Glow blobs */}
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 300,
            width: 500,
            height: 500,
            background: "radial-gradient(circle, rgba(124,111,255,0.25), transparent 70%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 80,
            right: 280,
            width: 420,
            height: 420,
            background: "radial-gradient(circle, rgba(0,229,255,0.18), transparent 70%)",
            display: "flex",
          }}
        />

        {/* Logo mark */}
        <div
          style={{
            display: "flex",
            width: 110,
            height: 110,
            borderRadius: 26,
            background: "#0e1220",
            border: "1px solid #1c2236",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 36,
          }}
        >
          <svg width="64" height="64" viewBox="0 0 40 40" fill="none">
            <defs>
              <linearGradient id="lg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                <stop stopColor="#7c6fff" />
                <stop offset="1" stopColor="#00e5ff" />
              </linearGradient>
            </defs>
            <path d="M9 10 L20 30 L31 10" stroke="url(#lg)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M13 18 L27 18" stroke="url(#lg)" strokeWidth="2.2" strokeLinecap="round" opacity="0.5" />
          </svg>
        </div>

        {/* Brand */}
        <div
          style={{
            display: "flex",
            fontSize: 76,
            fontWeight: 700,
            background: "linear-gradient(135deg, #a78bfa, #38bdf8)",
            backgroundClip: "text",
            color: "transparent",
            marginBottom: 16,
          }}
        >
          Veyron Soft
        </div>

        {/* Slogan */}
        <div
          style={{
            display: "flex",
            fontSize: 40,
            fontWeight: 700,
            color: "#eef0f8",
            marginBottom: 28,
          }}
        >
          Siz İsteyin, Biz Kodlayalım
        </div>

        {/* Services */}
        <div
          style={{
            display: "flex",
            fontSize: 26,
            fontWeight: 400,
            color: "#7a82a0",
            letterSpacing: 2,
          }}
        >
          iOS · Android · Web · Embedded
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: regular, weight: 400, style: "normal" },
        { name: "Inter", data: bold, weight: 700, style: "normal" },
      ],
    }
  );
}
