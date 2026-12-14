import crypto from "crypto";

// Key for signing the stateless tokens. Must be set in the environment.
function secret() {
  const value = process.env.OTP_SECRET;
  if (!value) throw new Error("OTP_SECRET is not set");
  return value;
}

function sign(data: string) {
  return crypto.createHmac("sha256", secret()).update(data).digest("base64url");
}

// The token is readable by the client, so the code must be keyed with the secret:
// a plain hash of a 6-digit code could be brute-forced offline.
function hashCode(email: string, code: string) {
  return sign(`code:${email}:${code}`);
}

function safeEqual(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

type CodePayload = { email: string; codeHash: string; expiresAt: number };
type VerifiedPayload = { email: string; expiresAt: number; verified: true };

function encode(payload: object) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${sign(body)}`;
}

function decode<T>(token: string): T | null {
  const [body, sig] = String(token).split(".");
  if (!body || !sig || !safeEqual(sign(body), sig)) return null;
  try {
    return JSON.parse(Buffer.from(body, "base64url").toString()) as T;
  } catch {
    return null;
  }
}

// Doğrulama kodu istendiğinde: kodun hash'ini imzalı bir token'a gömüp
// istemciye geri veriyoruz. Sunucu tarafında hiçbir şey saklamamıza gerek
// kalmıyor — bu da ayrı serverless fonksiyonlar (send-code / verify-code /
// contact) arasında ortak bellek olmadan da güvenilir çalışmasını sağlıyor.
export function createCodeToken(email: string, code: string, ttlMs = 10 * 60_000) {
  const codeHash = hashCode(email, code);
  return encode({ email, codeHash, expiresAt: Date.now() + ttlMs } satisfies CodePayload);
}

export function verifyCodeToken(token: string, email: string, code: string): boolean {
  const data = decode<CodePayload>(token);
  if (!data) return false;
  if (Date.now() > data.expiresAt) return false;
  if (data.email !== email) return false;
  const codeHash = hashCode(email, code);
  return safeEqual(codeHash, data.codeHash);
}

export function createVerifiedToken(email: string, ttlMs = 20 * 60_000) {
  return encode({ email, expiresAt: Date.now() + ttlMs, verified: true } satisfies VerifiedPayload);
}

export function verifyVerifiedToken(token: string, email: string): boolean {
  const data = decode<VerifiedPayload>(token);
  if (!data || !data.verified) return false;
  if (Date.now() > data.expiresAt) return false;
  return data.email === email;
}
