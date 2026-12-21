import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

const BITACORA_DIR = "/Users/documentos/Downloads/tuprofeindustrial-videos/salida";
const BITACORA_CSV = path.join(BITACORA_DIR, "bitacora_metricas.csv");
const BITACORA_JSON = path.join(BITACORA_DIR, "bitacora_metricas.json");

const HEADER = [
  "fecha",
  "pareja",
  "tema",
  "duracion_real",
  "gancho",
  "retencion_inicial",
  "skip_rate",
  "tiempo_promedio",
  "completado",
  "guardados",
  "compartidos",
] as const;

interface MetricaPayload {
  fecha?: string;
  pareja?: string;
  tema: string;
  duracion_real?: number;
  gancho?: string;
  retencion_inicial?: number;
  skip_rate?: number;
  tiempo_promedio?: number;
  completado?: number;
  guardados?: number;
  compartidos?: number;
}

function csvEscape(val: string | number): string {
  const s = String(val ?? "");
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as MetricaPayload | MetricaPayload[];
    const items = (Array.isArray(body) ? body : [body]).filter((x) => x && x.tema);
    if (items.length === 0) {
      return NextResponse.json({ ok: false, error: "Se requiere al menos una métrica con tema." }, { status: 400 });
    }

    const nowIso = new Date().toISOString().slice(0, 19);
    const normalized = items.map((it) => ({
      fecha: it.fecha || nowIso,
      pareja: it.pareja || "WEB",
      tema: it.tema,
      duracion_real: Number(it.duracion_real || 0),
      gancho: it.gancho || "",
      retencion_inicial: Number(it.retencion_inicial || 0),
      skip_rate: Number(it.skip_rate || 0),
      tiempo_promedio: Number(it.tiempo_promedio || 0),
      completado: Number(it.completado || 0),
      guardados: Math.trunc(Number(it.guardados || 0)),
      compartidos: Math.trunc(Number(it.compartidos || 0)),
    }));

    if (!fs.existsSync(path.dirname(BITACORA_DIR))) {
      return NextResponse.json({ ok: true, mode: "vercel-json", registros: normalized });
    }

    fs.mkdirSync(BITACORA_DIR, { recursive: true });
    let existentes: typeof normalized = [];
    if (fs.existsSync(BITACORA_JSON)) {
      try {
        existentes = JSON.parse(fs.readFileSync(BITACORA_JSON, "utf-8"));
      } catch {
        existentes = [];
      }
    }
    const todos = [...existentes, ...normalized];
    const csvLines = [
      HEADER.join(","),
      ...todos.map((row) => HEADER.map((k) => csvEscape(row[k])).join(",")),
    ];
    fs.writeFileSync(BITACORA_CSV, csvLines.join("\n") + "\n", "utf-8");
    fs.writeFileSync(BITACORA_JSON, JSON.stringify(todos, null, 2), "utf-8");

    return NextResponse.json({ ok: true, mode: "local-sync", total: todos.length, savedTo: BITACORA_CSV });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Error inesperado" },
      { status: 500 },
    );
  }
}
