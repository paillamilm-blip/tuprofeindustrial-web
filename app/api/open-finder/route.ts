import { NextResponse } from "next/server";
import { openPathInLocalFileManager } from "@/lib/local-paths";

function corsHeaders(origin: string | null): Record<string, string> {
  const isAllowed =
    origin === "https://tuprofeindustrial-web.vercel.app" ||
    /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin ?? "");
  const allow = isAllowed && origin ? origin : "https://tuprofeindustrial-web.vercel.app";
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
  try {
    const body = (await req.json()) as { path?: string };
    const result = await openPathInLocalFileManager(String(body?.path ?? ""));
    return NextResponse.json(result, { headers });
  } catch {
    return NextResponse.json({ opened: false }, { headers });
  }
}
