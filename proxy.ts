import { NextResponse, type NextRequest } from "next/server";
import { hasValidGrillaCookie, isGrillaPinConfigured } from "@/lib/grilla-auth";

export const config = {
  matcher: ["/motor-assets/:path*"],
};

/**
 * Los MP4, carruseles y portadas de `public/motor-assets/` son material inédito
 * del cockpit: sin este candado quedan públicos para quien adivine la URL
 * (`/motor-assets/videos/MIERCOLES-2100-ig-inyectividad.mp4`). En el
 * `npm run dev` del Mac no hay `VERCEL` ni `GRILLA_PIN`, así que el reproductor
 * de Control de Calidad sigue cargando normal.
 */
export function proxy(req: NextRequest) {
  const pin = process.env.GRILLA_PIN ?? "";
  if (!process.env.VERCEL || !isGrillaPinConfigured(pin)) return NextResponse.next();
  if (hasValidGrillaCookie(req.headers.get("cookie"), pin, process.env.GRILLA_SESSION_SECRET ?? "")) {
    return NextResponse.next();
  }
  return new NextResponse("Unauthorized", { status: 401 });
}
