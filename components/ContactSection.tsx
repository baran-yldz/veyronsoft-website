"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { t, type Lang } from "@/lib/i18n";

type Status = "idle" | "sending" | "success" | "error";
type SendState = "idle" | "sending" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESEND_COOLDOWN_S = 60;

// A distinct post-submit URL (rather than an inline success message) is what lets
// Google Ads' simplified conversion setup detect a lead — it only offers page-based
// tracking there, not event-based, so the redirect exists for that as much as for UX.
const thankYouHrefByLang: Record<Lang, string> = {
  tr: "/iletisim/tesekkurler",
  en: "/en/contact/thank-you",
  de: "/de/kontakt/danke",
};

export default function ContactSection({ lang = "tr", standalone = false }: { lang?: Lang; standalone?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const loadedAt = useRef(0);
  const hpRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const c = t[lang].contact;

  useEffect(() => {
    loadedAt.current = Date.now();
  }, []);


  // E-posta doğrulama (6 haneli kod) akışı
  const [emailValue, setEmailValue] = useState("");
  const [otpEmail, setOtpEmail] = useState<string | null>(null); // codeToken/verified hangi e-posta için geçerli
  const [codeToken, setCodeToken] = useState<string | null>(null);
  const [codeValue, setCodeValue] = useState("");
  const [verified, setVerified] = useState(false);
  const [verifiedToken, setVerifiedToken] = useState<string | null>(null);
  const [sendState, setSendState] = useState<SendState>("idle");
  const [sendError, setSendError] = useState("");
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = setInterval(() => setCooldown((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [cooldown]);

  function resetOtpFlow() {
    setOtpEmail(null);
    setCodeToken(null);
    setCodeValue("");
    setVerified(false);
    setVerifiedToken(null);
    setSendState("idle");
    setSendError("");
    setCooldown(0);
  }

  function handleEmailChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setEmailValue(value);
    if (value.trim().toLowerCase() !== otpEmail) {
      resetOtpFlow();
    }
  }

  async function handleSendCode() {
    const trimmed = emailValue.trim();
    if (!EMAIL_RE.test(trimmed)) {
      setSendState("error");
      setSendError(c.errors.contact);
      return;
    }
    setSendState("sending");
    setSendError("");
    try {
      const res = await fetch("/api/contact/send-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          elapsedMs: Date.now() - loadedAt.current,
          _hp: hpRef.current?.value,
        }),
      });
      const result = await res.json();
      if (res.ok && result.success) {
        setCodeToken(result.token || "");
        setOtpEmail(trimmed.toLowerCase());
        setCodeValue("");
        setVerified(false);
        setVerifiedToken(null);
        setSendState("idle");
        setCooldown(RESEND_COOLDOWN_S);
      } else {
        setSendState("error");
        setSendError(result.error || c.errors.codeSendFailed);
      }
    } catch {
      setSendState("error");
      setSendError(c.errors.connection);
    }
  }

  const isVerified = verified && otpEmail === emailValue.trim().toLowerCase();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const email = emailValue.trim();
    const name = ((data.get("name") as string) ?? "").trim();
    const message = ((data.get("message") as string) ?? "").trim();

    setStatus("sending");
    setErrorMsg("");

    if (!email || !EMAIL_RE.test(email)) {
      setStatus("error");
      setErrorMsg(c.errors.contact);
      return;
    }

    if (!/^[\p{L}][\p{L}'’.-]*(?:\s+[\p{L}][\p{L}'’.-]*)+$/u.test(name)) {
      setStatus("error");
      setErrorMsg(c.errors.invalidName);
      return;
    }

    if (message.length < 20) {
      setStatus("error");
      setErrorMsg(c.errors.messageTooShort);
      return;
    }

    if (name.length > 100 || message.length > 5000) {
      setStatus("error");
      setErrorMsg(c.errors.tooLong);
      return;
    }

    // E-posta bu değer için henüz doğrulanmadıysa, göndermeden önce
    // kod doğrulamasını burada, tek buton üzerinden tamamla.
    let activeVerifiedToken = verifiedToken;
    if (!isVerified || !activeVerifiedToken) {
      if (!codeToken) {
        setStatus("error");
        setErrorMsg(c.errors.codeNotSent);
        return;
      }
      if (!/^\d{6}$/.test(codeValue)) {
        setStatus("error");
        setErrorMsg(c.errors.codeIncomplete);
        return;
      }
      try {
        const verifyRes = await fetch("/api/contact/verify-code", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, code: codeValue, token: codeToken }),
        });
        const verifyResult = await verifyRes.json();
        if (!verifyRes.ok || !verifyResult.success || !verifyResult.verifiedToken) {
          setStatus("error");
          setErrorMsg(verifyResult.error || c.errors.codeInvalid);
          return;
        }
        activeVerifiedToken = verifyResult.verifiedToken;
        setVerified(true);
        setVerifiedToken(verifyResult.verifiedToken);
      } catch {
        setStatus("error");
        setErrorMsg(c.errors.connection);
        return;
      }
    }

    const payload = {
      name,
      email,
      konu: data.get("konu"),
      message,
      elapsedMs: Date.now() - loadedAt.current,
      _hp: data.get("_hp"),
      verifiedToken: activeVerifiedToken,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (res.ok && result.success) {
        setStatus("success");
        form.reset();
        setEmailValue("");
        resetOtpFlow();
        // GA4 lead event — Google Ads imports this as a conversion once the two are
        // linked, which is what lets ad spend get measured against real form submits.
        (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.("event", "generate_lead", {
          form_id: "contact",
        });
        router.push(thankYouHrefByLang[lang]);
      } else {
        setStatus("error");
        setErrorMsg(result.error || c.errors.generic);
      }
    } catch {
      setStatus("error");
      setErrorMsg(c.errors.connection);
    }
  }

  return (
    <section
      id="contact"
      lang={lang}
      aria-label={c.tag}
      className={`px-4 sm:px-6 pb-16 sm:pb-24 relative overflow-hidden ${standalone ? "pt-6 sm:pt-8" : "pt-16 sm:pt-24 border-t border-[#1c2236]"}`}
    >
      <div aria-hidden="true" className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[500px] h-[250px] bg-[#7c6fff]/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm text-[#7c6fff] font-semibold uppercase tracking-widest mb-3">
            {c.tag}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">{c.h2}</h2>
          <p className="text-[#7a82a0] text-sm sm:text-base">{c.desc}</p>
        </div>

        <div className="grid md:grid-cols-5 gap-6 sm:gap-8 items-start">
          {/* Contact info */}
          <aside className="md:col-span-2">
            <div className="p-5 sm:p-6 rounded-2xl border border-[#1c2236] bg-[#0e1220]">
              <p className="text-xs text-[#7c6fff] font-semibold uppercase tracking-widest mb-5">{c.reach}</p>
              <div className="space-y-4 sm:space-y-5">
                <a href="mailto:info@veyronsoft.com" className="flex items-center gap-3 group" aria-label="E-posta gönder">
                  <div className="w-10 h-10 rounded-xl bg-[#7c6fff]/15 flex items-center justify-center flex-shrink-0 group-hover:bg-[#7c6fff]/25 transition-colors">
                    <svg className="w-4 h-4 text-[#a78bfa]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#4a5070] mb-0.5">{c.labels.email}</p>
                    <p className="text-sm text-[#9aa0be] group-hover:text-white transition-colors break-all">info@veyronsoft.com</p>
                  </div>
                </a>

                <a href="tel:+905468687874" className="flex items-center gap-3 group" aria-label="Telefon ile ara">
                  <div className="w-10 h-10 rounded-xl bg-[#00e5ff]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#00e5ff]/20 transition-colors">
                    <svg className="w-4 h-4 text-[#38bdf8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#4a5070] mb-0.5">{c.labels.phone}</p>
                    <p className="text-sm text-[#9aa0be] group-hover:text-white transition-colors">+90 546 868 78 74</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/905468687874"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                  aria-label="WhatsApp ile yaz"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#25d366]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#25d366]/20 transition-colors">
                    <svg className="w-4 h-4 text-[#25d366]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12.001 2C6.478 2 2 6.477 2 12c0 1.9.53 3.673 1.446 5.184L2 22l4.972-1.416A9.945 9.945 0 0012.001 22C17.523 22 22 17.523 22 12S17.523 2 12.001 2zm0 18.09a8.06 8.06 0 01-4.354-1.267l-.312-.185-3.229.92.87-3.24-.204-.322A8.06 8.06 0 013.91 12c0-4.464 3.628-8.09 8.09-8.09 4.463 0 8.09 3.626 8.09 8.09 0 4.463-3.627 8.09-8.09 8.09z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#4a5070] mb-0.5">WhatsApp</p>
                    <p className="text-sm text-[#9aa0be] group-hover:text-white transition-colors">+90 546 868 78 74</p>
                  </div>
                </a>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#34d399]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-[#34d399]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#4a5070] mb-0.5">{c.locationLabel}</p>
                    <p className="text-sm text-[#9aa0be]">{c.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="md:col-span-3 flex flex-col gap-4" aria-label={c.h2}>
            {/* honeypot */}
            <input
              ref={hpRef}
              type="text"
              name="_hp"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }}
            />
            <div>
              <label htmlFor="name" className="text-xs text-[#7a82a0] mb-1.5 block font-medium">{c.labels.name}</label>
              <input
                id="name"
                type="text"
                name="name"
                required
                autoComplete="name"
                placeholder={c.labels.namePlaceholder}
                className="w-full px-4 py-3 rounded-xl bg-[#0e1220] border border-[#1c2236] text-white placeholder-[#7a82a0] focus:outline-none focus:border-[#7c6fff]/60 transition-colors text-sm"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-xs text-[#7a82a0] mb-1.5 block font-medium">{c.labels.email}</label>
              <div className="flex gap-2">
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={emailValue}
                  onChange={handleEmailChange}
                  disabled={isVerified}
                  placeholder={c.labels.emailPlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-[#0e1220] border border-[#1c2236] text-white placeholder-[#7a82a0] focus:outline-none focus:border-[#7c6fff]/60 transition-colors text-sm disabled:opacity-60"
                />
                {!isVerified && !codeToken && (
                  <button
                    type="button"
                    onClick={handleSendCode}
                    disabled={sendState === "sending" || !EMAIL_RE.test(emailValue.trim())}
                    className="shrink-0 px-4 py-3 rounded-xl border border-[#7c6fff]/40 text-[#a78bfa] text-xs sm:text-sm font-medium hover:bg-[#7c6fff]/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    {sendState === "sending" ? c.labels.sendingCode : c.labels.sendCode}
                  </button>
                )}
              </div>

              {isVerified && (
                <p className="mt-2 text-xs text-[#34d399] flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {c.labels.verified}
                </p>
              )}

              {!isVerified && codeToken !== null && (
                <div className="mt-2.5 flex flex-col gap-2">
                  <p className="text-xs text-[#4a5070]">{c.labels.codeSentHint}</p>
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    value={codeValue}
                    onChange={(e) => setCodeValue(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder={c.labels.codePlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-[#0e1220] border border-[#1c2236] text-white placeholder-[#7a82a0] focus:outline-none focus:border-[#7c6fff]/60 transition-colors text-sm tracking-widest"
                  />
                  <button
                    type="button"
                    onClick={handleSendCode}
                    disabled={cooldown > 0 || sendState === "sending"}
                    className="self-start text-xs text-[#7a82a0] hover:text-[#a78bfa] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer underline"
                  >
                    {cooldown > 0 ? `${c.labels.resendCode} (${cooldown}s)` : c.labels.resendCode}
                  </button>
                </div>
              )}

              {sendError && <p className="mt-2 text-xs text-[#fca5a5]">{sendError}</p>}
            </div>
            <div>
              <label htmlFor="subject" className="text-xs text-[#7a82a0] mb-1.5 block font-medium">{c.labels.subject}</label>
              <input
                id="subject"
                type="text"
                name="konu"
                placeholder={c.labels.subjectPlaceholder}
                className="w-full px-4 py-3 rounded-xl bg-[#0e1220] border border-[#1c2236] text-white placeholder-[#7a82a0] focus:outline-none focus:border-[#7c6fff]/60 transition-colors text-sm"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-xs text-[#7a82a0] mb-1.5 block font-medium">{c.labels.message}</label>
              <textarea
                id="message"
                name="message"
                required
                minLength={20}
                rows={5}
                placeholder={c.labels.messagePlaceholder}
                className="w-full px-4 py-3 rounded-xl bg-[#0e1220] border border-[#1c2236] text-white placeholder-[#7a82a0] focus:outline-none focus:border-[#7c6fff]/60 transition-colors resize-none text-sm"
              />
            </div>

            {status === "success" && (
              <div className="rounded-xl border border-[#34d399]/40 bg-[#34d399]/10 px-4 py-3 text-sm text-[#34d399]">
                {c.success}
              </div>
            )}
            {status === "error" && (
              <div className="rounded-xl border border-[#ef4444]/40 bg-[#ef4444]/10 px-4 py-3 text-sm text-[#fca5a5]">
                {errorMsg} {c.errorFallback}{" "}
                <a href="mailto:info@veyronsoft.com" className="underline">info@veyronsoft.com</a>
                {c.errorFallback2 && ` ${c.errorFallback2}`}
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full py-3.5 sm:py-4 rounded-xl bg-gradient-to-r from-[#7c6fff] to-[#00e5ff] text-white font-semibold hover:opacity-90 transition-opacity glow text-sm sm:text-base cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "sending" ? c.labels.sending : c.labels.submit}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
