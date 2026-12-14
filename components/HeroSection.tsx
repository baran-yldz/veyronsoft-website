"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { t, type Lang } from "@/lib/i18n";

const servicesHrefByLang: Record<Lang, string> = { tr: "/hizmetler", en: "/en/services", de: "/de/leistungen" };
const contactHrefByLang: Record<Lang, string> = { tr: "/iletisim", en: "/en/contact", de: "/de/kontakt" };

const soundLabels: Record<Lang, { on: string; off: string }> = {
  tr: { on: "Sesi kapat", off: "Sesi aç" },
  en: { on: "Mute sound", off: "Unmute sound" },
  de: { on: "Ton ausschalten", off: "Ton einschalten" },
};

// captureStream() is broadly supported at runtime but missing from TS's bundled DOM lib.
type VideoWithCaptureStream = HTMLVideoElement & { captureStream?: () => MediaStream };

export default function HeroSection({ lang = "tr" }: { lang?: Lang }) {
  const c = t[lang].hero;
  const servicesHref = servicesHrefByLang[lang];
  const contactHref = contactHrefByLang[lang];
  const videoRef = useRef<HTMLVideoElement>(null);
  const blurVideoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const labels = soundLabels[lang];

  // React owns `muted` via state now (see the sharp <video> below), so toggling only
  // needs to flip state — setting video.muted imperatively here would just get
  // overwritten by React's own sync on the next render, which was why sound could
  // never actually stay on.
  const toggleSound = () => setMuted((m) => !m);

  // Share the sharp video's decoded stream with the blurred backdrop copy instead of
  // downloading the same file twice, which was delaying playback on first load.
  useEffect(() => {
    const sharp = videoRef.current as VideoWithCaptureStream | null;
    const blur = blurVideoRef.current;
    if (!sharp || !blur) return;

    if (typeof sharp.captureStream !== "function") {
      // Browser can't share a decoded stream; fall back to loading its own copy.
      blur.src = "/videos/hero-bg.mp4";
      return;
    }

    function shareStream() {
      try {
        const stream = sharp!.captureStream!();
        // Drop the audio track: the blur copy is purely decorative and always muted,
        // but carrying a live audio track on it was enough to make the browser open an
        // OS-level audio session and duck the user's other apps (e.g. music players)
        // the instant the page loaded, before anyone touched the sound toggle.
        stream.getAudioTracks().forEach((track) => stream.removeTrack(track));
        blur!.srcObject = stream;
        blur!.play().catch(() => {});
      } catch {
        blur!.src = "/videos/hero-bg.mp4";
      }
    }

    if (sharp.readyState >= 2) {
      shareStream();
      return;
    }
    sharp.addEventListener("loadeddata", shareStream, { once: true });
    return () => sharp.removeEventListener("loadeddata", shareStream);
  }, []);

  return (
    <section
      lang={lang}
      aria-label="Hero"
      className="relative min-h-[92vh] flex items-start sm:items-center justify-center overflow-hidden px-4 sm:px-6 pt-10 sm:pt-0"
    >
      {/* Background video: a blurred, full-bleed duplicate fills the section with no dead space,
          while the sharp copy on top keeps its native 16:9 frame so nothing is cropped or stretched.
          The blurred copy shares the sharp video's decoded stream (see effect above) instead of
          loading the file a second time, so it has no <source> of its own by default. */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={blurVideoRef}
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-70"
        />

        <div className="absolute inset-0 flex items-center justify-center">
          {/* aspect-[4/3] is a deliberate middle ground on mobile: tall enough that the video
              reads as a real presence instead of a thin 16:9 strip, but still close enough to
              16:9 that object-cover below only has to crop ~25% off the sides instead of the
              50%+ that a more portrait-leaning box (e.g. 4:5) would force on a 16:9 source. */}
          <div className="relative w-full aspect-[4/3] sm:h-auto sm:aspect-video">
            <video
              ref={videoRef}
              autoPlay
              muted={muted}
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="/videos/hero-bg.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-0 z-[1] bg-gradient-to-b from-[#080b14]/40 via-[#080b14]/55 to-[#080b14]/90" />

      {/* Sound toggle: anchored to the top of the section (not the bottom, and not the video
          box) — mobile content height varies a lot, and bottom-anchoring meant the button
          drifted down with it. The top edge of the section stays put regardless, and sits
          clear of the sticky navbar above it. */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={muted ? labels.off : labels.on}
        title={muted ? labels.off : labels.on}
        className="absolute z-20 top-3 right-3 sm:top-4 sm:right-4 w-10 h-10 flex items-center justify-center rounded-full border border-[#1c2236] bg-[#0e1220]/70 backdrop-blur text-[#9aa0be] hover:text-white hover:border-[#7c6fff]/50 transition-colors"
      >
        {muted ? (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H2v6h4l5 4V5z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M23 9l-6 6M17 9l6 6" />
          </svg>
        ) : (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H2v6h4l5 4V5z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14" />
          </svg>
        )}
      </button>

      {/* Glow blobs */}
      <div aria-hidden="true" className="absolute z-[2] top-1/4 left-1/3 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-[#7c6fff]/12 rounded-full blur-[130px] pointer-events-none" />
      <div aria-hidden="true" className="absolute z-[2] bottom-1/3 right-1/4 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-[#00e5ff]/8 rounded-full blur-[110px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Logo mark */}
        <div className="flex justify-center mb-2 sm:mb-8 [@media(max-height:850px)_and_(min-width:768px)]:mb-3">
          <div className="p-4 rounded-2xl border border-[#1c2236] bg-[#0e1220]/80 backdrop-blur shadow-xl shadow-[#7c6fff]/10">
            <Logo size={48} />
          </div>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#7c6fff]/30 bg-[#7c6fff]/10 text-xs sm:text-sm text-[#b8aaff] mb-2 sm:mb-8 [@media(max-height:850px)_and_(min-width:768px)]:mb-3">
          <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#00e5ff] animate-pulse" />
          {c.badge}
        </div>

        {/* Short-but-wide screens (Nest Hub 1024x600, Nest Hub Max 1280x800) blow past the
            normal width-based breakpoints since they're plenty wide, but there's too little
            vertical room for desktop-sized headline/spacing — so a height-based override
            steps everything down regardless of which width breakpoint matched above. */}
        <h1 className="text-xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl [@media(max-height:850px)_and_(min-width:768px)]:text-4xl font-bold leading-tight mb-4 sm:mb-6 [@media(max-height:850px)_and_(min-width:768px)]:mb-3 tracking-tight">
          {c.h1prefix_a}{" "}
          <span className="gradient-text">{c.h1a}</span>
          <br />
          {c.h1prefix_b}{" "}
          <span className="gradient-text">{c.h1b}</span>
        </h1>

        <p className="text-base sm:text-xl md:text-xl lg:text-2xl [@media(max-height:850px)_and_(min-width:768px)]:text-base text-[#eef0f8] max-w-2xl mx-auto mt-24 sm:mt-0 mb-10 sm:mb-12 [@media(max-height:850px)_and_(min-width:768px)]:mb-5 leading-relaxed">
          {c.desc}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-[94px] [@media(min-height:750px)_and_(max-height:950px)_and_(max-width:639px)]:mt-[162px] sm:mt-0 mb-12 sm:mb-16 [@media(max-height:850px)_and_(min-width:768px)]:mb-6">
          <Link
            href={contactHref}
            className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-gradient-to-r from-[#7c6fff] to-[#00e5ff] text-[#080b14] font-semibold hover:opacity-90 transition-opacity glow text-sm sm:text-base"
          >
            {c.cta_primary}
          </Link>
          <Link
            href={servicesHref}
            className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl border border-[#1c2236] text-[#9aa0be] font-semibold hover:border-[#7c6fff]/60 hover:text-white transition-all text-sm sm:text-base"
          >
            {c.cta_secondary}
          </Link>
        </div>

        {/* Tech badges */}
        <div className="flex flex-wrap justify-center gap-2">
          {["React", "Next.js", "Swift", "Kotlin", "STM32", "FPGA", "OpenAI", "TypeScript", "Firebase", "FreeRTOS"].map((t) => (
            <span
              key={t}
              className="px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs rounded-lg bg-[#0e1220] border border-[#1c2236] text-[#00e5ff] font-mono"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div aria-hidden="true" className="absolute z-10 bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-[#3a4060] text-xs">
        <span>{c.scroll}</span>
        <div className="w-0.5 h-8 bg-gradient-to-b from-[#7c6fff]/60 to-transparent" />
      </div>
    </section>
  );
}
