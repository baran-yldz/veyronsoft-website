import { verifyCodeToken, createVerifiedToken } from "@/lib/otp";
import { createRateLimiter } from "@/lib/rateLimit";

export const runtime = "nodejs";

const ipLimiter = createRateLimiter("verify-code-ip", 10 * 60_000, 8);

export async function POST(request: Request) {
  try {
    const { email, code, token } = await request.json();

    if (typeof email !== "string" || typeof code !== "string" || typeof token !== "string") {
      return Response.json({ success: false, error: "Geçersiz istek." }, { status: 400 });
    }

    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    if (ipLimiter(ip)) {
      return Response.json(
        { success: false, error: "Çok fazla deneme yaptınız. Lütfen yeni kod isteyin." },
        { status: 429 }
      );
    }

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedCode = code.trim();

    if (!/^\d{6}$/.test(trimmedCode) || !verifyCodeToken(token, trimmedEmail, trimmedCode)) {
      return Response.json({ success: false, error: "Kod hatalı veya süresi dolmuş." }, { status: 400 });
    }

    return Response.json({ success: true, verifiedToken: createVerifiedToken(trimmedEmail) });
  } catch (err) {
    console.error("Verify code API error:", err);
    return Response.json({ success: false, error: "Doğrulama başarısız oldu." }, { status: 500 });
  }
}
