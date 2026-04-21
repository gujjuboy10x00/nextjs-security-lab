import { NextRequest, NextResponse } from "next/server";

// SSRF surface — server fetches a URL supplied by the user without allowlist enforcement
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const url = searchParams.get("url");

  if (!url) {
    return NextResponse.json({ error: "url param required" }, { status: 400 });
  }

  try {
    // Vulnerability surface: no blocklist for internal IPs (169.254.x, 10.x, 127.x, etc.)
    const res = await fetch(url);
    const body = await res.text();
    return NextResponse.json({
      status: res.status,
      headers: Object.fromEntries(res.headers.entries()),
      body: body.slice(0, 2000),
    });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
