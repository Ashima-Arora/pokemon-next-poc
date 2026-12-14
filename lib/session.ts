import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";

export const cookieName = "field_session";
export const lifetime = 8 * 60 * 60;

function sign(payload: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32)
    throw new Error("Configure SESSION_SECRET with at least 32 characters.");
  return createHmac("sha256", secret).update(payload).digest("hex");
}

export function issueSession() {
  const payload = `${randomUUID()}.${Math.floor(Date.now() / 1000) + lifetime}`;
  return `${payload}.${sign(payload)}`;
}

export function isSignedIn(token?: string) {
  const match = token?.match(/^([a-f0-9-]{36})\.(\d{10})\.([a-f0-9]{64})$/);
  if (!match) return false;
  const [, id, expiry, signature] = match;
  return (
    Number(expiry) > Date.now() / 1000 &&
    timingSafeEqual(
      Buffer.from(signature, "hex"),
      Buffer.from(sign(`${id}.${expiry}`), "hex"),
    )
  );
}
