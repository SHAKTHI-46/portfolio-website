import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "portfolio_admin_session";
const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminSecret(candidate: string): boolean {
  const secret = process.env.ADMIN_DASHBOARD_SECRET;
  if (!secret || !candidate) return false;
  return safeEqual(candidate, secret);
}

export function createSessionToken(): string | null {
  const secret = process.env.ADMIN_DASHBOARD_SECRET;
  if (!secret) return null;

  const expiresAt = String(Date.now() + SESSION_TTL_MS);
  const signature = crypto
    .createHmac("sha256", secret)
    .update(expiresAt)
    .digest("hex");

  return `${expiresAt}.${signature}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  const secret = process.env.ADMIN_DASHBOARD_SECRET;
  if (!secret || !token) return false;

  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [expiresAt, signature] = parts;
  if (!expiresAt || !signature) return false;

  const expNum = Number(expiresAt);
  if (!Number.isFinite(expNum) || Date.now() > expNum) return false;

  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(expiresAt)
    .digest("hex");

  return safeEqual(signature, expectedSignature);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
