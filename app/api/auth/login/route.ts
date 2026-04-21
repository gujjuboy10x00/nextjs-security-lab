import { NextRequest, NextResponse } from "next/server";
import { signToken } from "@/lib/auth";

const USERS = [
  { id: "1", username: "alice", password: "password123", role: "admin" },
  { id: "2", username: "bob", password: "hunter2", role: "user" },
];

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();

  // Vulnerability surface: timing-unsafe string comparison, no rate limiting
  const user = USERS.find((u) => u.username === username && u.password === password);
  if (!user) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const token = signToken({ id: user.id, username: user.username, role: user.role });

  const res = NextResponse.json({ ok: true, user: { id: user.id, username: user.username, role: user.role } });
  // Vulnerability surface: HttpOnly not set, SameSite=None possible to test
  res.cookies.set("token", token, {
    httpOnly: false, // intentionally insecure for XSS testing
    path: "/",
    maxAge: 60 * 60,
  });
  return res;
}
