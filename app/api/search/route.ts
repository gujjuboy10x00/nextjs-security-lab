import { NextRequest, NextResponse } from "next/server";

// Simulated dataset — injection surface via unsanitized query reflection
const DATA = [
  { id: 1, title: "Next.js Auth Guide", tags: ["auth", "nextjs"] },
  { id: 2, title: "SSRF in Node.js", tags: ["ssrf", "node"] },
  { id: 3, title: "XSS via dangerouslySetInnerHTML", tags: ["xss", "react"] },
];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") ?? "";

  // Surface: raw query is reflected in response — test for header injection, ReDoS, etc.
  const results = DATA.filter(
    (d) => d.title.toLowerCase().includes(q.toLowerCase()) || d.tags.some((t) => t.includes(q))
  );

  return NextResponse.json({
    query: q, // reflected unsanitized
    count: results.length,
    results,
  });
}
