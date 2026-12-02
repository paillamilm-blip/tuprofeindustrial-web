import { NextResponse } from "next/server";
import { apiCorsHeaders, apiDenial } from "@/lib/grilla-api-guard";
import { openPathInLocalFileManager } from "@/lib/local-paths";

const METHODS = "POST, OPTIONS";

export async function OPTIONS(req: Request) {
  return new NextResponse(null, {
    status: 204,
    headers: apiCorsHeaders(req.headers.get("origin"), METHODS),
  });
}

export async function POST(req: Request) {
  const denied = apiDenial(req, METHODS);
  if (denied) return denied;
  const headers = apiCorsHeaders(req.headers.get("origin"), METHODS);
  try {
    const body = (await req.json()) as { path?: string };
    const result = await openPathInLocalFileManager(String(body?.path ?? ""));
    return NextResponse.json(result, { headers });
  } catch {
    return NextResponse.json({ opened: false }, { headers });
  }
}
