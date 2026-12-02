import { NextResponse } from "next/server";

const REDIS_KEY = "tpi:grilla:qc_state_v1";

function corsHeaders(origin: string | null): Record<string, string> {
  const isAllowed =
    origin === "https://tuprofeindustrial-web.vercel.app" ||
    /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin ?? "");
  const allow = isAllowed && origin ? origin : "https://tuprofeindustrial-web.vercel.app";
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

function getRedisCredentials(): { url: string; token: string } | null {
  const url = (
    process.env.KV_REST_API_URL ||
    process.env.UPSTASH_REDIS_REST_URL ||
    ""
  ).trim();
  const token = (
    process.env.KV_REST_API_TOKEN ||
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    ""
  ).trim();
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

function mergeQcStates(current: PersistedQcState, incoming: PersistedQcState): PersistedQcState {
  const mergedDays: Record<string, Record<string, boolean>> = {
    ...(current.completedByDay ?? {}),
  };
  for (const [dayKey, dayTasks] of Object.entries(incoming.completedByDay ?? {})) {
    mergedDays[dayKey] = {
      ...(mergedDays[dayKey] ?? {}),
      ...dayTasks,
    };
  }
  return {
    qcStatus: { ...(current.qcStatus ?? {}), ...(incoming.qcStatus ?? {}) },
    qcNotes: { ...(current.qcNotes ?? {}), ...(incoming.qcNotes ?? {}) },
    completedByDay: mergedDays,
  };
}

async function readRedisState(creds: { url: string; token: string }): Promise<PersistedQcState> {
  try {
    const res = await fetch(`${creds.url}/get/${encodeURIComponent(REDIS_KEY)}`, {
      headers: { Authorization: `Bearer ${creds.token}` },
      cache: "no-store",
    });
    if (!res.ok) return {};
    const body = (await res.json()) as { result?: string | null };
    if (!body.result) return {};
    return JSON.parse(body.result) as PersistedQcState;
  } catch {
    return {};
  }
}

async function writeRedisState(
  creds: { url: string; token: string },
  state: PersistedQcState
): Promise<boolean> {
  try {
    const res = await fetch(`${creds.url}/set/${encodeURIComponent(REDIS_KEY)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${creds.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(JSON.stringify(state)),
    });
    return res.ok;
  } catch {
    return false;
  }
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

async function writeDiskState(state: PersistedQcState): Promise<void> {
  const fs = await import("node:fs/promises");
  await fs.writeFile(await stateFilePath(), JSON.stringify(state, null, 2), "utf8");
}

export async function OPTIONS(req: Request) {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders(req.headers.get("origin")),
  });
}

export async function GET(req: Request) {
  const headers = corsHeaders(req.headers.get("origin"));
  const redis = getRedisCredentials();
  if (redis) {
    const data = await readRedisState(redis);
    return NextResponse.json({ backend: "redis", ...data }, { headers });
  }
  if (process.env.VERCEL) {
    return NextResponse.json({ backend: "none" }, { headers });
  }
  const data = await readDiskState();
  return NextResponse.json({ backend: "local", ...data }, { headers });
}

export async function POST(req: Request) {
  const headers = corsHeaders(req.headers.get("origin"));
  try {
    const incoming = (await req.json()) as PersistedQcState;
    const redis = getRedisCredentials();

    if (redis) {
      const current = await readRedisState(redis);
      const merged = mergeQcStates(current, incoming);
      const saved = await writeRedisState(redis, merged);
      if (!process.env.VERCEL) {
        await writeDiskState(merged).catch(() => {});
      }
      return NextResponse.json({ saved, backend: "redis" }, { headers });
    }

    if (process.env.VERCEL) {
      return NextResponse.json({ saved: false, backend: "none" }, { headers });
    }

    const current = await readDiskState();
    const merged = mergeQcStates(current, incoming);
    await writeDiskState(merged);
    return NextResponse.json({ saved: true, backend: "local" }, { headers });
  } catch {
    return NextResponse.json({ saved: false }, { headers });
  }
}
