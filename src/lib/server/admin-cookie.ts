import { createHmac, timingSafeEqual } from "crypto";

const COOKIE_NAME = "wallet_admin";
const MAX_AGE_SECONDS = 60 * 60 * 12;

function cookieSecret(): string {
  return process.env.ADMIN_PASSWORD ?? "";
}

export function createAdminCookieValue(): string {
  return createHmac("sha256", cookieSecret())
    .update("wallet-admin-v1")
    .digest("hex");
}

export function adminCookieSetHeader(): string {
  const value = createAdminCookieValue();
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${COOKIE_NAME}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${MAX_AGE_SECONDS}${secure}`;
}

export function adminCookieClearHeader(): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${COOKIE_NAME}=; Path=/; HttpOnly; Max-Age=0; SameSite=Lax${secure}`;
}

export function isAdminRequest(request: Request): boolean {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`));
  if (!match?.[1] || !cookieSecret()) {
    return false;
  }

  const expected = createAdminCookieValue();
  const actual = match[1];

  if (actual.length !== expected.length) {
    return false;
  }

  return timingSafeEqual(Buffer.from(actual), Buffer.from(expected));
}