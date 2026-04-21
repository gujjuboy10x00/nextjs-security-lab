import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";

// Path traversal surface — filename is not sanitized before reading from disk
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const name = searchParams.get("name");

  if (!name) {
    return NextResponse.json({ error: "name param required" }, { status: 400 });
  }

  const base = path.join(process.cwd(), "public", "files");

  // Vulnerability surface: path.join does NOT prevent traversal — test with ../../etc/passwd
  const filePath = path.join(base, name);

  try {
    const content = await fs.readFile(filePath, "utf-8");
    return NextResponse.json({ name, content });
  } catch {
    return NextResponse.json({ error: "File not found", attempted: filePath }, { status: 404 });
  }
}
