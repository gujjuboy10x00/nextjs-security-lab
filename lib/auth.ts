import { NextRequest } from "next/server";

export const SECRET = process.env.JWT_SECRET || "insecure-default-secret";

// Minimal JWT-like token: base64(header).base64(payload).base64(signature)
// NOTE: This is intentionally simplified for testing — not production-safe.
export function signToken(payload: object): string {
  const header = Buffer.from(JSON.stringify({ alg: "HS256" })).toString("base64url");
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = Buffer.from(`${header}.${body}.${SECRET}`).toString("base64url");
  return `${header}.${body}.${sig}`;
}

export function verifyToken(token: string): Record<string, unknown> | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const [header, body, sig] = parts;
    const expected = Buffer.from(`${header}.${body}.${SECRET}`).toString("base64url");
    if (sig !== expected) return null;
    return JSON.parse(Buffer.from(body, "base64url").toString());
  } catch {
    return null;
  }
}

export function getTokenFromRequest(req: NextRequest): Record<string, unknown> | null {
  const cookie = req.cookies.get("token")?.value;
  if (cookie) return verifyToken(cookie);
  const auth = req.headers.get("authorization");
  if (auth?.startsWith("Bearer ")) return verifyToken(auth.slice(7));
  return null;
}
