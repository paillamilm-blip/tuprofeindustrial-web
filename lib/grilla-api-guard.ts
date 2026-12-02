import { NextResponse } from "next/server";
import { hasValidGrillaCookie, isGrillaPinConfigured } from "./grilla-auth";

const VERCEL_APP_ORIGIN = "https://tuprofeindustrial-web.vercel.app";
const LOCAL_ORIGIN = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

export function isAllowedApiOrigin(origin: string | null): boolean {
  return origin === null || origin === VERCEL_APP_ORIGIN || LOCAL_ORIGIN.test(origin);
}

export function apiCorsHeaders(origin: string | null, methods: string): Record<string, string> {
  const allow = isAllowedApiOrigin(origin) && origin ? origin : VERCEL_APP_ORIGIN;
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": methods,
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Private-Network": "true",
  };
}

/**
 * Candado de los /api del cockpit. El CORS no protege nada (la petición se
 * ejecuta igual, solo no se puede leer), así que el Origin se filtra también en
 * el servidor. En Vercel además se exige la sesión de /grilla: en el puente
 * local esa cookie cross-site nunca llega y por eso ahí solo se confía en que
 * `next dev` escucha en 127.0.0.1.
 */
export function apiDenial(req: Request, methods: string): NextResponse | null {
  const origin = req.headers.get("origin");
  const headers = apiCorsHeaders(origin, methods);
  if (!isAllowedApiOrigin(origin)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403, headers });
  }
  const pin = process.env.GRILLA_PIN ?? "";
  if (!process.env.VERCEL || !isGrillaPinConfigured(pin)) return null;
  if (hasValidGrillaCookie(req.headers.get("cookie"), pin, process.env.GRILLA_SESSION_SECRET ?? "")) {
    return null;
  }
  return NextResponse.json({ error: "unauthorized" }, { status: 401, headers });
}
