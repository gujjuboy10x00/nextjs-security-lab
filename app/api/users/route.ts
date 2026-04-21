import { NextRequest, NextResponse } from "next/server";
import { getTokenFromRequest } from "@/lib/auth";

// Simulated user database — IDOR: any authenticated user can fetch any user's data
const USERS: Record<string, { id: string; name: string; email: string; role: string }> = {
  "1": { id: "1", name: "Alice Admin", email: "alice@example.com", role: "admin" },
  "2": { id: "2", name: "Bob User", email: "bob@example.com", role: "user" },
  "3": { id: "3", name: "Carol User", email: "carol@example.com", role: "user" },
};

export async function GET(req: NextRequest) {
  const token = getTokenFromRequest(req);
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  // IDOR: no ownership check — any user can read any other user's data
  if (id) {
    const user = USERS[id];
    if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(user);
  }

  return NextResponse.json(Object.values(USERS));
}
