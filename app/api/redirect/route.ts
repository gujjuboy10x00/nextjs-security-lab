import { NextRequest, NextResponse } from "next/server";

// Open redirect surface — url param is not validated against an allowlist
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const url = searchParams.get("url");

  if (!url) {
    return NextResponse.json({ error: "url param required" }, { status: 400 });
  }

  // Vulnerability surface: no origin validation on redirect destination
  return NextResponse.redirect(url, { status: 302 });
}
