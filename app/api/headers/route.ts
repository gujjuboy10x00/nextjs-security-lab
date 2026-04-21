import { NextRequest, NextResponse } from "next/server";

// Header reflection surface — useful for testing header injection, host header attacks, etc.
export async function GET(req: NextRequest) {
  const headers: Record<string, string> = {};
  req.headers.forEach((value, key) => {
    headers[key] = value;
  });

  return NextResponse.json({
    method: req.method,
    url: req.url,
    headers,
  });
}
