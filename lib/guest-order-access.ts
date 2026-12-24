import { createHmac, timingSafeEqual } from "node:crypto";

const ORDER_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const TOKEN_PATTERN = /^(\d{13})\.([0-9a-f]{64})$/i;
export const GUEST_ORDER_ACCESS_TTL_SECONDS = 60 * 60 * 24 * 7;

function signingSecret(secret = process.env.AUTH_SECRET) {
  if (!secret) throw new Error("AUTH_SECRET must be configured for guest order access");
  return secret;
}

export function isGuestOrderId(orderId: string) {
  return ORDER_ID_PATTERN.test(orderId);
}

export function guestOrderAccessCookieName(orderId: string) {
  if (!isGuestOrderId(orderId)) throw new Error("Invalid order ID");
  return `guest_order_${orderId}`;
}

export function createGuestOrderAccessToken(
  orderId: string,
  secret?: string,
  expiresAt = Date.now() + GUEST_ORDER_ACCESS_TTL_SECONDS * 1000
) {
  const payload = `${orderId}:${expiresAt}`;
  const signature = createHmac("sha256", signingSecret(secret)).update(payload).digest("hex");
  return `${expiresAt}.${signature}`;
}

export function verifyGuestOrderAccessToken(
  orderId: string,
  token: string,
  secret?: string,
  now = Date.now()
) {
  const match = TOKEN_PATTERN.exec(token);
  if (!match) return false;

  const expiresAt = Number(match[1]);
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= now) return false;

  const expected = Buffer.from(createGuestOrderAccessToken(orderId, secret, expiresAt).split(".")[1], "hex");
  const received = Buffer.from(match[2], "hex");
  return timingSafeEqual(expected, received);
}
