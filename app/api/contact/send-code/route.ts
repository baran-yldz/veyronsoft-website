import nodemailer from "nodemailer";
import crypto from "crypto";
import { createCodeToken } from "@/lib/otp";
import { createRateLimiter } from "@/lib/rateLimit";

export const runtime = "nodejs";

const ipLimiter = createRateLimiter("send-code-ip", 10 * 60_000, 3);
const emailLimiter = createRateLimiter("send-code-email", 60_000, 1);

function generateCode() {
  return String(crypto.randomInt(0, 1_000_000)).padStart(6, "0");
}

export async function POST(request: Request) {
  try {
    const { email, elapsedMs, _hp } = await request.json();

    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return Response.json({ success: false, error: "Lütfen geçerli bir e-posta adresi girin." }, { status: 400 });
    }
    const trimmedEmail = email.trim().toLowerCase();
    if (trimmedEmail.length > 254) {
      return Response.json({ success: false, error: "Lütfen geçerli bir e-posta adresi girin." }, { status: 400 });
    }

    // Bot şüphesi varsa gerçek mail göndermeden sessizce başarı numarası yap
    if (_hp || (typeof elapsedMs === "number" && elapsedMs < 1500)) {
      return Response.json({ success: true });
    }

    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    if (ipLimiter(ip)) {
      return Response.json(
        { success: false, error: "Çok fazla kod talebi yaptınız. Lütfen biraz sonra tekrar deneyin." },
        { status: 429 }
      );
    }
    if (emailLimiter(trimmedEmail)) {
      return Response.json(
        { success: false, error: "Kod tekrar göndermeden önce lütfen biraz bekleyin." },
        { status: 429 }
      );
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    if (!smtpHost || !smtpUser || !smtpPass) {
      return Response.json({ success: false, error: "Mail servisi yapılandırılmamış." }, { status: 500 });
    }

    const code = generateCode();
    const token = createCodeToken(trimmedEmail, code);

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass },
    });

    await transporter.sendMail({
      from: `"Veyron Soft" <info@veyronsoft.com>`,
      to: trimmedEmail,
      subject: `Doğrulama kodunuz: ${code}`,
      text: `Veyron Soft iletişim formunu tamamlamak için doğrulama kodunuz: ${code}\n\nBu kod 10 dakika geçerlidir. Bu isteği siz yapmadıysanız bu e-postayı yok sayabilirsiniz.`,
      html: `
        <div style="font-family:Arial,sans-serif;font-size:15px;color:#111;line-height:1.6">
          <p>Veyron Soft iletişim formunu tamamlamak için doğrulama kodunuz:</p>
          <p style="font-size:28px;font-weight:700;letter-spacing:6px">${code}</p>
          <p>Bu kod 10 dakika geçerlidir. Bu isteği siz yapmadıysanız bu e-postayı yok sayabilirsiniz.</p>
        </div>
      `,
    });

    return Response.json({ success: true, token });
  } catch (err) {
    console.error("Send code API error:", err);
    return Response.json({ success: false, error: "Kod gönderilemedi." }, { status: 500 });
  }
}
