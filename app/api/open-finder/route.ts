import { NextResponse } from "next/server";

const ALLOWED_ORIGINS = new Set([
  "https://tuprofeindustrial-web.vercel.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

function corsHeaders(origin: string | null): Record<string, string> {
  const allow = origin && ALLOWED_ORIGINS.has(origin) ? origin : "https://tuprofeindustrial-web.vercel.app";
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Private-Network": "true",
  };
}

export async function OPTIONS(req: Request) {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders(req.headers.get("origin")),
  });
}

export async function POST(req: Request) {
  const headers = corsHeaders(req.headers.get("origin"));
  if (process.platform !== "darwin" || process.env.VERCEL) {
    return NextResponse.json({ opened: false }, { headers });
  }
  try {
    const body = (await req.json()) as { path?: string };
    const clean = String(body?.path ?? "").trim();
    if (!clean.startsWith("/Users/documentos/")) {
      return NextResponse.json({ opened: false }, { status: 400, headers });
    }
    const { execFile } = await import("node:child_process");
    const { promisify } = await import("node:util");
    const fs = await import("node:fs");
    const pathMod = await import("node:path");
    const execFileAsync = promisify(execFile);

    const target = fs.existsSync(clean) ? clean : pathMod.dirname(clean);
    if (!fs.existsSync(target)) {
      return NextResponse.json({ opened: false }, { headers });
    }
    const stat = fs.statSync(target);
    const args = stat.isDirectory() ? [target] : ["-R", target];
    await execFileAsync("open", args);
    return NextResponse.json({ opened: true, path: target }, { headers });
  } catch {
    return NextResponse.json({ opened: false }, { headers });
  }
}
