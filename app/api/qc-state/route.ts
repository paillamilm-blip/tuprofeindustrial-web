import { NextResponse } from "next/server";

const ALLOWED_ORIGINS = new Set([
  "https://tuprofeindustrial-web.vercel.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

function corsHeaders(origin: string | null): Record<string, string> {
  const allow =
    origin && ALLOWED_ORIGINS.has(origin) ? origin : "https://tuprofeindustrial-web.vercel.app";
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Private-Network": "true",
  };
}

interface PersistedQcState {
  qcStatus?: Record<string, "pending" | "approved">;
  qcNotes?: Record<string, string>;
  completedByDay?: Record<string, Record<string, boolean>>;
}

async function stateFilePath(): Promise<string> {
  const pathMod = await import("node:path");
  return pathMod.join(process.cwd(), ".qc-local-state.json");
}

async function readDiskState(): Promise<PersistedQcState> {
  try {
    const fs = await import("node:fs/promises");
    const raw = await fs.readFile(await stateFilePath(), "utf8");
    return JSON.parse(raw) as PersistedQcState;
  } catch {
    return {};
  }
}

export async function OPTIONS(req: Request) {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders(req.headers.get("origin")),
  });
}

export async function GET(req: Request) {
  const headers = corsHeaders(req.headers.get("origin"));
  if (process.env.VERCEL) {
    return NextResponse.json({}, { headers });
  }
  const data = await readDiskState();
  return NextResponse.json(data, { headers });
}

export async function POST(req: Request) {
  const headers = corsHeaders(req.headers.get("origin"));
  if (process.env.VERCEL) {
    return NextResponse.json({ saved: false }, { headers });
  }
  try {
    const incoming = (await req.json()) as PersistedQcState;
    const current = await readDiskState();
    const merged: PersistedQcState = {
      qcStatus: { ...(current.qcStatus ?? {}), ...(incoming.qcStatus ?? {}) },
      qcNotes: { ...(current.qcNotes ?? {}), ...(incoming.qcNotes ?? {}) },
      completedByDay: {
        ...(current.completedByDay ?? {}),
        ...(incoming.completedByDay ?? {}),
      },
    };
    const fs = await import("node:fs/promises");
    await fs.writeFile(await stateFilePath(), JSON.stringify(merged, null, 2), "utf8");
    return NextResponse.json({ saved: true }, { headers });
  } catch {
    return NextResponse.json({ saved: false }, { headers });
  }
}
