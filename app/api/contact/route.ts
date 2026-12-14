import nodemailer from "nodemailer";
import { verifyVerifiedToken } from "@/lib/otp";

export const runtime = "nodejs";

const TO_EMAIL = "info@veyronsoft.com";

// Basit IP bazlı hız sınırı (aynı instance içinde 1 dk'da 5 istek)
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const windowMs = 60_000;
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

export async function POST(request: Request) {
  try {
    const { name, email, konu, message, elapsedMs, _hp, verifiedToken } = await request.json();

    // 1) Honeypot — bot doldurmuşsa sessizce başarı döndür
    if (_hp) {
      return Response.json({ success: true });
    }

    // 2) Zaman tuzağı — form 2 sn'den hızlı gönderildiyse bot kabul et (sessizce geç)
    if (typeof elapsedMs === "number" && elapsedMs < 2000) {
      return Response.json({ success: true });
    }

    // 3) Hız sınırı
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    if (rateLimited(ip)) {
      return Response.json(
        { success: false, error: "Çok fazla deneme yaptınız. Lütfen biraz sonra tekrar deneyin." },
        { status: 429 }
      );
    }

    // 4) Tip kontrolü + zorunlu alanlar
    if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
      return Response.json(
        { success: false, error: "Geçersiz istek." },
        { status: 400 }
      );
    }
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      return Response.json(
        { success: false, error: "Lütfen ad soyad, e-posta ve mesaj alanlarını doldurun." },
        { status: 400 }
      );
    }

    // 5) E-posta formatı
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return Response.json(
        { success: false, error: "Lütfen geçerli bir e-posta adresi girin." },
        { status: 400 }
      );
    }

    // 6) Ad Soyad formatı — en az iki kelime, yalnızca harf
    if (!/^[\p{L}][\p{L}'’.-]*(?:\s+[\p{L}][\p{L}'’.-]*)+$/u.test(trimmedName)) {
      return Response.json(
        { success: false, error: "Lütfen gerçek ad soyad girin (en az iki kelime, sadece harf)." },
        { status: 400 }
      );
    }

    // 6b) E-posta doğrulama kodu tamamlanmış mı
    if (typeof verifiedToken !== "string" || !verifyVerifiedToken(verifiedToken, trimmedEmail.toLowerCase())) {
      return Response.json(
        { success: false, error: "Lütfen önce e-posta adresinizi doğrulama koduyla onaylayın." },
        { status: 400 }
      );
    }

    // 7) Uzunluk sınırları
    if (trimmedName.length > 100 || trimmedEmail.length > 254) {
      return Response.json(
        { success: false, error: "Girdiğiniz bilgiler çok uzun." },
        { status: 400 }
      );
    }
    if (trimmedMessage.length < 20) {
      return Response.json(
        { success: false, error: "Mesajınız en az 20 karakter olmalı." },
        { status: 400 }
      );
    }
    if (trimmedMessage.length > 5000) {
      return Response.json(
        { success: false, error: "Girdiğiniz bilgiler çok uzun." },
        { status: 400 }
      );
    }
    if (typeof konu === "string" && konu.length > 200) {
      return Response.json(
        { success: false, error: "Girdiğiniz bilgiler çok uzun." },
        { status: 400 }
      );
    }

    // 8) Link bombardımanı — mesajda 5'ten fazla URL varsa spam say
    const linkCount = (trimmedMessage.match(/https?:\/\//gi) || []).length;
    if (linkCount > 5) {
      return Response.json(
        { success: false, error: "Mesajınız çok fazla bağlantı içeriyor." },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    if (!smtpHost || !smtpUser || !smtpPass) {
      return Response.json(
        { success: false, error: "Mail servisi yapılandırılmamış." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass },
    });

    const safeKonu = typeof konu === "string" ? konu.replace(/[\r\n]+/g, " ").trim() : "";
    const subject = safeKonu
      ? `Veyron Soft İletişim: ${safeKonu}`
      : "Veyron Soft — Yeni İletişim Formu Mesajı";

    await transporter.sendMail({
      from: `"Veyron Soft İletişim" <info@veyronsoft.com>`,
      to: TO_EMAIL,
      replyTo: trimmedEmail,
      subject,
      text:
        `Ad Soyad: ${trimmedName}\n` +
        `E-posta: ${trimmedEmail}\n` +
        `Konu: ${safeKonu || "-"}\n\n` +
        `Mesaj:\n${trimmedMessage}`,
      html: `
        <div style="font-family:Arial,sans-serif;font-size:15px;color:#111;line-height:1.6">
          <h2 style="margin:0 0 16px">Yeni İletişim Formu Mesajı</h2>
          <p><strong>Ad Soyad:</strong> ${escapeHtml(trimmedName)}</p>
          <p><strong>E-posta:</strong> ${escapeHtml(trimmedEmail)}</p>
          <p><strong>Konu:</strong> ${escapeHtml(safeKonu || "-")}</p>
          <p><strong>Mesaj:</strong></p>
          <p style="white-space:pre-wrap;background:#f4f4f7;padding:12px;border-radius:8px">${escapeHtml(trimmedMessage)}</p>
        </div>
      `,
    });

    return Response.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return Response.json(
      { success: false, error: "Beklenmeyen bir hata oluştu." },
      { status: 500 }
    );
  }
}

function escapeHtml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
