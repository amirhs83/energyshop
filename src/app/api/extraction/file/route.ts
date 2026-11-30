import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const ROOT = path.join(process.cwd(), "vimashop-extraction");

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const rel = searchParams.get("path");
    if (!rel) {
      return NextResponse.json({ ok: false, error: "path required" }, { status: 400 });
    }

    const resolved = path.resolve(ROOT, rel);
    if (!resolved.startsWith(ROOT + path.sep)) {
      return NextResponse.json({ ok: false, error: "path out of scope" }, { status: 403 });
    }

    if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
      return NextResponse.json({ ok: false, error: "not found" }, { status: 404 });
    }

    const ext = path.extname(resolved).toLowerCase();
    const imageExts = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"];
    const fontExts = [".woff", ".woff2", ".ttf", ".otf", ".eot"];

    if (imageExts.includes(ext)) {
      const buf = fs.readFileSync(resolved);
      const mime =
        ext === ".png" ? "image/png" :
        ext === ".jpg" || ext === ".jpeg" ? "image/jpeg" :
        ext === ".webp" ? "image/webp" :
        ext === ".gif" ? "image/gif" : "image/svg+xml";
      return new NextResponse(new Uint8Array(buf), {
        headers: { "Content-Type": mime, "Cache-Control": "public, max-age=3600" },
      });
    }

    if (fontExts.includes(ext)) {
      const buf = fs.readFileSync(resolved);
      return new NextResponse(new Uint8Array(buf), {
        headers: { "Content-Type": "application/octet-stream" },
      });
    }

    const text = fs.readFileSync(resolved, "utf8");
    return NextResponse.json({ ok: true, path: rel, content: text });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: e instanceof Error ? e.message : "unknown error" },
      { status: 500 }
    );
  }
}
