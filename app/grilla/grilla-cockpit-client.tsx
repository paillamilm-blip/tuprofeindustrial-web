"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Copy,
  Check,
  ChevronRight,
  ChevronDown,
  Download,
  MessageCircle,
  FileText,
  RefreshCw,
  Share2,
  Lock,
  X,
  Calendar,
  Bell,
  BellRing,
  Users,
  Clock,
  Layers,
  Film,
  Camera,
  Globe,
  ExternalLink,
} from "lucide-react";
import type { ActionItem, BackupVideoItem, DayKey, DaySchedule } from "./grilla-data";
import {
  decodeSyncState,
  encodeSyncState,
  getSantiagoNow,
  mergeCompletedByDay,
  type CompletedByDayMap,
  type SyncedGrillaData,
} from "@/lib/grilla-sync";
import {
  carpetaDelDia,
  diaPorDefecto,
  diasDeSemana,
  rangoCorto,
  rangoLargo,
} from "@/lib/grilla-week";
import {
  contarParejasRevisadas,
  lineaDePlan,
  notaDeHoras,
  OBJETIVO_POR_RED,
  OBJETIVO_SEMANA,
  resolvParejas,
  ROL_PIEZA_ETIQUETA,
  type TarjetaVideoPareja as TarjetaVideoParejaTipo,
} from "@/lib/grilla-parejas";
import {
  agruparColaRevision,
  compararColaRevision,
  diaCortoDeIso,
  esColaVigente,
  publicacionesPorQcKey,
} from "@/lib/grilla-cola-revision";
import { lockGrillaAction, openInFinderAction } from "./actions";
import { descargarArchivo, nombreDeDescarga, urlConToken } from "@/lib/descarga-asset";

const PUBLICACIONES_PAREJA = publicacionesPorQcKey();

export interface QuoteItem {
  readonly key: string;
  readonly name: string;
  readonly price: string;
  readonly sub: string;
  readonly featured: boolean;
  readonly purple: boolean;
  readonly message: string;
}

export interface ConvocatoriaItem {
  readonly nombre: string;
  readonly entidad: string;
  readonly fechaIso: string;
  readonly fechaLabel: string;
  readonly monto: string;
  readonly estado: "alerta" | "proceso" | "listo";
  readonly accion: string;
}

export interface QuickAppItem {
  readonly label: string;
  readonly url: string;
}

interface GrillaCockpitClientProps {
  daysData: Record<DayKey, DaySchedule>;
  backupVideos: readonly BackupVideoItem[];
  quickApps: readonly QuickAppItem[];
  quotesWa: readonly QuoteItem[];
  convocatoriasBase: readonly ConvocatoriaItem[];
  superprofUrl: string;
  formularioMaestroPdf: string;
  simulacroM1Pdf: string;
  syncedData: SyncedGrillaData;
  isPinProtected: boolean;
  mediaToken?: string;
  /** "2026-12-02|0977|16:17" calculado en el servidor: la primera pintura ya cae en el día de hoy. */
  serverTimeKey: string;
}

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("tpi-tracking-update", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("tpi-tracking-update", callback);
  };
}

function getDayStorageSnapshot(day: DayKey, baselineJson: string): string {
  try {
    const val = localStorage.getItem(`tpi_tracking_${day}`);
    if (val !== null) return val;
  } catch {
    // Fallback
  }
  return baselineJson;
}

function getQcStatusSnapshot(): string {
  try {
    return localStorage.getItem("tpi_grilla_qc_status_v1") ?? "{}";
  } catch {
    return "{}";
  }
}

function getQcNotesSnapshot(): string {
  try {
    return localStorage.getItem("tpi_grilla_qc_notes_v1") ?? "{}";
  } catch {
    return "{}";
  }
}

function syncStateToLocalBridge(payload: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  const body = JSON.stringify(payload);
  fetch("/api/qc-state", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  }).catch(() => {});
  if (!window.location.hostname.includes("127.0.0.1") && window.location.hostname !== "localhost") {
    fetch("http://127.0.0.1:3000/api/qc-state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    }).catch(() => {});
  }
}

function subscribeClock(callback: () => void) {
  const id = setInterval(callback, 30000);
  return () => clearInterval(id);
}

function getClockSnapshot(): string {
  const now = getSantiagoNow();
  return `${now.isoDate}|${now.minutes}|${now.timeStr}`;
}

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback abajo
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

function readAllCompletedFromStorage(
  baseline: CompletedByDayMap
): CompletedByDayMap {
  const out: CompletedByDayMap = {};
  for (const key of Object.keys(baseline)) {
    const fallback = baseline[key] ?? {};
    try {
      const raw = localStorage.getItem(`tpi_tracking_${key}`);
      out[key] = raw ? (JSON.parse(raw) as Record<string, boolean>) : { ...fallback };
    } catch {
      out[key] = { ...fallback };
    }
  }
  return out;
}

function writeAllCompletedToStorage(map: CompletedByDayMap): void {
  for (const [dayKey, tasks] of Object.entries(map)) {
    try {
      localStorage.setItem(`tpi_tracking_${dayKey}`, JSON.stringify(tasks));
    } catch {
      // Ignorar si storage lleno
    }
  }
  window.dispatchEvent(new Event("tpi-tracking-update"));
}

export interface VideoBlock {
  id: string;
  timeSlot: string;
  title: string;
  topic: string;
  mainAction: ActionItem;
  associatedActions: ActionItem[];
  allActions: ActionItem[];
  carousel?: DaySchedule["carousels"][number];
  stories: DaySchedule["stories"];
  videoAsset?: DaySchedule["videos"][number];
}

export const getSubproductExactTimes = (slot: string) => {
  if (slot === "12:30") {
    return {
      video: "12:30",
      tiktokVideo: "12:30",
      cover: "12:30",
      carousel: "12:40",
      stories: "12:45",
      copy: "12:30",
      comment: "12:35",
      wa: "12:55",
    };
  }
  if (slot === "13:00") {
    return {
      video: "13:00",
      tiktokVideo: "13:00",
      cover: "13:00",
      carousel: "13:15",
      stories: "13:20",
      copy: "13:00",
      comment: "13:05",
      wa: "13:30",
    };
  }
  if (slot === "21:00") {
    return {
      video: "21:00",
      tiktokVideo: "18:30",
      cover: "21:00",
      carousel: "21:10",
      stories: "21:15",
      copy: "21:00",
      comment: "21:05",
      wa: "21:30",
    };
  }
  return {
    video: slot,
    tiktokVideo: slot,
    cover: slot,
    carousel: slot,
    stories: slot,
    copy: slot,
    comment: slot,
    wa: slot,
  };
};

/** Tarjeta de video de una pareja: portada, red, título, duración/tamaño, slug y «Pasa». */
function TarjetaVideoPareja({
  tarjeta,
  aprobado,
  conNotas,
  onPasa,
  onVistaRapida,
}: {
  tarjeta: TarjetaVideoParejaTipo;
  aprobado: boolean;
  conNotas: boolean;
  onPasa: (pasa: boolean) => void;
  onVistaRapida: () => void;
}) {
  if (tarjeta.pendiente) {
    return (
      <div className="rounded-xl border border-dashed border-amber-300 bg-amber-50/60 p-1.5 space-y-1.5">
        <div className="relative flex w-full aspect-[9/16] max-h-44 items-center justify-center rounded-lg bg-amber-100/70 px-2 text-center">
          <span className="absolute left-1 top-1 rounded bg-black/70 px-1.5 py-0.5 text-[9px] font-black text-white">
            {tarjeta.red === "Instagram" ? "📸 IG" : "🎵 TikTok"}
          </span>
          <span className="text-[11px] font-black leading-tight text-amber-800">
            ⏳ Pendiente
            <br />
            de render
          </span>
        </div>
        <div className="text-[11px] font-black leading-tight text-slate-900">{tarjeta.titulo}</div>
        <div className="text-[9.5px] font-bold text-slate-500">{tarjeta.duracion}</div>
        <div className="rounded-md border border-amber-200 bg-white/70 px-1.5 py-1 text-[8.8px] leading-tight">
          <div className="font-black text-amber-900">
            🎯 {OBJETIVO_POR_RED[tarjeta.redKey].objetivo}
          </div>
          <div className="text-amber-800">
            {OBJETIVO_POR_RED[tarjeta.redKey].rol} · KPI:{" "}
            {OBJETIVO_POR_RED[tarjeta.redKey].kpi}
          </div>
        </div>
        <div className="text-[9px] font-bold leading-tight text-amber-800">
          No se publica hasta que exista el MP4.
        </div>
      </div>
    );
  }
  return (
    <div
      className={`rounded-xl border bg-white p-1.5 space-y-1.5 shadow-2xs ${
        aprobado ? "border-emerald-300" : "border-slate-200"
      }`}
    >
      <button
        type="button"
        onClick={onVistaRapida}
        aria-label={`Vista rápida de ${tarjeta.titulo}`}
        className="cursor-pointer touch-manipulation relative block w-full aspect-[9/16] max-h-44 rounded-lg overflow-hidden bg-slate-900 active:scale-[0.98] transition"
      >
        {tarjeta.portadaUrl ? (
          <Image
            src={tarjeta.portadaUrl}
            alt=""
            fill
            unoptimized
            className="object-cover"
          />
        ) : null}
        <span className="absolute left-1 top-1 rounded bg-black/70 px-1.5 py-0.5 text-[9px] font-black text-white">
          {tarjeta.red === "Instagram" ? "📸 IG" : "🎵 TikTok"}
        </span>
        <span className="absolute inset-x-1 bottom-1 rounded-md bg-black/70 py-1 text-center text-[9.5px] font-black uppercase tracking-wide text-white">
          Ver video
        </span>
      </button>

      <div className="text-[11px] font-black leading-tight text-slate-900">{tarjeta.titulo}</div>
      <div className="text-[9.5px] font-bold text-slate-500">
        {tarjeta.duracion}
        {tarjeta.tamanoMb > 0 ? ` · ${tarjeta.tamanoMb} MB` : ""}
      </div>
      <div className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-1 text-[8.8px] leading-tight">
        <div className="font-black text-slate-700">
          🎯 {OBJETIVO_POR_RED[tarjeta.redKey].objetivo}
        </div>
        <div className="text-slate-600">
          {OBJETIVO_POR_RED[tarjeta.redKey].rol} · KPI:{" "}
          {OBJETIVO_POR_RED[tarjeta.redKey].kpi}
        </div>
      </div>
      <div className="font-mono text-[9px] leading-tight text-slate-400 break-all">
        {tarjeta.slug}
      </div>

      <label className="flex items-center gap-1.5 pt-1 border-t border-slate-100 cursor-pointer touch-manipulation">
        <input
          type="checkbox"
          checked={aprobado}
          onChange={(event) => onPasa(event.target.checked)}
          className="w-4 h-4 shrink-0 accent-emerald-600"
        />
        <span className="text-[10px] font-black text-slate-800">Pasa</span>
        <span
          className={`ml-auto text-[9px] font-black text-right ${
            aprobado ? "text-emerald-700" : "text-amber-700"
          }`}
        >
          {aprobado ? "✅ Listo para subir" : conNotas ? "✏️ Con correcciones" : "Pendiente de revisión"}
        </span>
      </label>
    </div>
  );
}

export function GrillaCockpitClient({
  daysData,
  backupVideos,
  quotesWa,
  formularioMaestroPdf,
  superprofUrl,
  syncedData,
  isPinProtected,
  mediaToken = "",
  serverTimeKey,
}: GrillaCockpitClientProps) {
  const assetUrl = (u?: string): string | undefined => (u ? urlConToken(u, mediaToken) : undefined);
  // La semana se lee de DAYS_DATA: cada día ya trae su fecha, así que escribir una semana nueva
  // mueve solo el ancla de "hoy", el rango de la cabecera y la carpeta de Publicar/.
  const dias = useMemo(() => diasDeSemana(daysData), [daysData]);
  const dayKeys = useMemo(() => dias.map((d) => d.key as DayKey), [dias]);
  const [dayOverride, setDayOverride] = useState<DayKey | null>(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const dia = params.get("dia") as DayKey | null;
      if (dia && dia in daysData) {
        return dia;
      }
    }
    return null;
  });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [qcPanelManual, setQcPanelManual] = useState<boolean | null>(null);
  const [queueTab, setQueueTab] = useState<"all" | "qc" | "waiting" | "uploaded">("all");
  const [expandedQcKey, setExpandedQcKey] = useState<string | null>(null);
  const [qcOnlySelectedDay, setQcOnlySelectedDay] = useState(false);
  const [showCoveredTopics, setShowCoveredTopics] = useState(false);
  const [topicSearch, setTopicSearch] = useState("");
  const [backupAssignments, setBackupAssignments] = useState<
    Record<string, { dayKey: DayKey; time: string }>
  >({});
  useEffect(() => {
    try {
      const saved = localStorage.getItem("tpi_backup_assignments_v1");
      if (saved) {
        setBackupAssignments(JSON.parse(saved) as Record<string, { dayKey: DayKey; time: string }>);
      }
    } catch {
      // ignore storage errors
    }
  }, []);
  const assignBackupToSlot = (qcKey: string, slotValue: string) => {
    setBackupAssignments((prev) => {
      const next = { ...prev };
      if (!slotValue) {
        delete next[qcKey];
      } else {
        const [dKey, time] = slotValue.split("|") as [DayKey, string];
        next[qcKey] = { dayKey: dKey, time };
      }
      try {
        localStorage.setItem("tpi_backup_assignments_v1", JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      showToast(slotValue ? "📅 Turno asignado en la grilla" : "↩️ Asignación quitada");
      return next;
    });
  };
  const [videoMetrics, setVideoMetrics] = useState<
    Record<string, { views: string; saves: string; comments: string }>
  >({});
  useEffect(() => {
    try {
      const savedMetrics = localStorage.getItem("tpi_video_metrics_v1");
      if (savedMetrics) {
        setVideoMetrics(
          JSON.parse(savedMetrics) as Record<
            string,
            { views: string; saves: string; comments: string }
          >
        );
      }
    } catch {
      // ignore storage errors
    }
  }, []);
  const updateVideoMetric = (
    qcKey: string,
    field: "views" | "saves" | "comments",
    val: string
  ) => {
    const clean = val.replace(/[^0-9]/g, "");
    setVideoMetrics((prev) => {
      const cur = prev[qcKey] ?? { views: "", saves: "", comments: "" };
      const next = { ...prev, [qcKey]: { ...cur, [field]: clean } };
      try {
        localStorage.setItem("tpi_video_metrics_v1", JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };
  const [showDmFunnelPanel, setShowDmFunnelPanel] = useState(false);
  const [showExtras, setShowExtras] = useState(false);

  const rawQcStatusJson = useSyncExternalStore(
    subscribeStorage,
    getQcStatusSnapshot,
    () => "{}"
  );
  const qcStatusMap = useMemo<Record<string, "pending" | "approved">>(() => {
    try {
      return JSON.parse(rawQcStatusJson) as Record<string, "pending" | "approved">;
    } catch {
      return {};
    }
  }, [rawQcStatusJson]);

  const rawQcNotesJson = useSyncExternalStore(
    subscribeStorage,
    getQcNotesSnapshot,
    () => "{}"
  );
  const qcNotesMap = useMemo<Record<string, string>>(() => {
    try {
      return JSON.parse(rawQcNotesJson) as Record<string, string>;
    } catch {
      return {};
    }
  }, [rawQcNotesJson]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Modales ligeros y pestañas operativas de mando
  const [viewMode, setViewMode] = useState<"diario" | "semanal">(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("view") === "semanal" || window.location.hash.includes("semanal")) {
        return "semanal";
      }
    }
    return "diario";
  });
  const [expandedBlockId, setExpandedBlockId] = useState<string | null>(null);
  const [weeklyFilter, setWeeklyFilter] = useState<"all" | "hoy" | "pendientes" | "ig" | "tiktok">("all");
  const [selectedParejaNum, setSelectedParejaNum] = useState<number | null>(null);
  const [inspectBlockId, setInspectBlockId] = useState<string | null>(null);
  const [showQuotesModal, setShowQuotesModal] = useState(false);
  const [showSyncModal, setShowSyncModal] = useState(false);
  /** Dónde está guardando de verdad el estado QC este dispositivo: "redis" | "local" | "none". */
  const [bridgeBackend, setBridgeBackend] = useState<string | null>(null);
  const [showDailyReportModal, setShowDailyReportModal] = useState(false);
  const [manualSyncInput, setManualSyncInput] = useState("");
  const [pushEnabled, setPushEnabled] = useState(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      return Notification.permission === "granted";
    }
    return false;
  });
  const [leadCount, setLeadCount] = useState(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("tpi_leads_today");
        return stored ? Number(stored) : 0;
      } catch {
        return 0;
      }
    }
    return 0;
  });

  // Registrar Service Worker para notificaciones push
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  const addLead = (delta: number) => {
    const next = Math.max(0, leadCount + delta);
    setLeadCount(next);
    try {
      localStorage.setItem("tpi_leads_today", String(next));
    } catch {}
    showToast(delta > 0 ? `🎯 Alumno registrado (+1) Total: ${next}` : `Restado: ${next}`);
  };

  const requestPushPermission = async () => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      showToast("⚠️ Tu navegador no soporta notificaciones");
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      setPushEnabled(perm === "granted");
      if (perm === "granted") {
        showToast("🔔 Alertas activadas a las 12:45 y 20:45");
        if (navigator.serviceWorker && navigator.serviceWorker.controller) {
          navigator.serviceWorker.controller.postMessage({
            type: "SCHEDULE_NOTIFICATION",
            title: "⏰ Turno 12:30 listo para publicar",
            body: "Revisa la grilla móvil para copiar el texto y subir tu video de Funciones.",
            delayMs: 1000,
          });
        }
      } else {
        showToast("⚠️ Permiso de notificaciones denegado");
      }
    } catch {
      showToast("⚠️ Error al pedir permisos");
    }
  };

  const clockKey = useSyncExternalStore(
    subscribeClock,
    getClockSnapshot,
    () => serverTimeKey
  );
  const [isoDate, minsStr, timeStr] = clockKey.split("|");
  const santiagoNow = {
    isoDate,
    minutes: Number(minsStr),
    timeStr,
  };

  const selectedDay: DayKey =
    dayOverride ?? ((diaPorDefecto(dias, santiagoNow.isoDate) as DayKey) || dayKeys[0]);

  const baselineJson = useMemo(
    () => JSON.stringify(syncedData.completedBaseline[selectedDay] ?? {}),
    [syncedData.completedBaseline, selectedDay]
  );

  const rawCompletedJson = useSyncExternalStore(
    subscribeStorage,
    () => getDayStorageSnapshot(selectedDay, baselineJson),
    () => baselineJson
  );

  const completedMap = useMemo<Record<string, boolean>>(() => {
    try {
      return JSON.parse(rawCompletedJson) as Record<string, boolean>;
    } catch {
      return {};
    }
  }, [rawCompletedJson]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2200);
  };

  const handleDescargar = async (url?: string) => {
    if (!url) return;
    try {
      await descargarArchivo(url, mediaToken);
      showToast(`⬇️ ${nombreDeDescarga(url)} descargado`);
    } catch (error) {
      const motivo = error instanceof Error ? error.message : "error desconocido";
      showToast(`⚠️ No se pudo descargar (${motivo})`);
    }
  };

  // Auto-sync desde #s=
  useEffect(() => {
    let importedCount = 0;
    let shouldNotifyHash = false;
    const localMap = readAllCompletedFromStorage(syncedData.completedBaseline);
    let workingMap = localMap;

    try {
      const lastMacSync = localStorage.getItem("tpi_last_mac_sync");
      if (lastMacSync !== syncedData.syncedAt) {
        const res = mergeCompletedByDay(workingMap, syncedData.completedBaseline);
        workingMap = res.merged;
        importedCount += res.addedCount;
        localStorage.setItem("tpi_last_mac_sync", syncedData.syncedAt);
        writeAllCompletedToStorage(workingMap);
      }
    } catch {
      // Ignorar
    }

    const rawUrlToken = window.location.hash || window.location.search;
    if (rawUrlToken && (rawUrlToken.includes("s=") || rawUrlToken.includes("sync="))) {
      const decoded = decodeSyncState(rawUrlToken);
      if (decoded.ok) {
        const res = mergeCompletedByDay(workingMap, decoded.completedByDay);
        workingMap = res.merged;
        importedCount += res.addedCount;
        shouldNotifyHash = true;
        writeAllCompletedToStorage(workingMap);
        window.history.replaceState(null, "", window.location.pathname);
      }
    }

    if (shouldNotifyHash || importedCount > 0) {
      const timer = setTimeout(() => {
        showToast(
          importedCount > 0
            ? `🔄 Sincronizadas +${importedCount} acciones`
            : "🔄 Grilla al día"
        );
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [syncedData.syncedAt, syncedData.completedBaseline]);

  const toggleTask = (taskId: string, targetDay: DayKey = selectedDay) => {
    let baseMap = completedMap;
    if (targetDay !== selectedDay) {
      try {
        const base = JSON.stringify(syncedData.completedBaseline[targetDay] ?? {});
        baseMap = JSON.parse(getDayStorageSnapshot(targetDay, base)) as Record<string, boolean>;
      } catch {
        baseMap = {};
      }
    }
    const nextState = !baseMap[taskId];
    const nextMap: Record<string, boolean> = { ...baseMap, [taskId]: nextState };

    // Sincronización dual: si se marca/desmarca _ig o _tt, actualiza el bloque maestro si ambos están listos
    if (taskId.endsWith("_ig") || taskId.endsWith("_tt")) {
      const baseId = taskId.slice(0, -3);
      nextMap[baseId] = Boolean(nextMap[`${baseId}_ig`] && nextMap[`${baseId}_tt`]);
    } else if (targetDay === selectedDay && dayTasks.some((a) => a.id === taskId && a.dual)) {
      nextMap[`${taskId}_ig`] = nextState;
      nextMap[`${taskId}_tt`] = nextState;
    }

    try {
      localStorage.setItem(`tpi_tracking_${targetDay}`, JSON.stringify(nextMap));
      window.dispatchEvent(new Event("tpi-tracking-update"));
      syncStateToLocalBridge({ completedByDay: { [targetDay]: nextMap } });
      showToast(nextState ? "🟢 Marcado como LISTO" : "↺ Devuelto a pendiente");
    } catch {
      // Ignorar
    }
  };

  useEffect(() => {
    let cancelled = false;
    const pullRemoteState = () => {
      fetch("/api/qc-state", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((disk) => {
          if (cancelled || !disk) return;
          setBridgeBackend(typeof disk.backend === "string" ? disk.backend : "none");
          let changed = false;
          if (disk.qcStatus && Object.keys(disk.qcStatus).length > 0) {
            const localRaw = getQcStatusSnapshot();
            const localObj = JSON.parse(localRaw) as Record<string, "pending" | "approved">;
            const merged = { ...localObj, ...disk.qcStatus };
            const mergedStr = JSON.stringify(merged);
            if (mergedStr !== localRaw) {
              localStorage.setItem("tpi_grilla_qc_status_v1", mergedStr);
              changed = true;
            }
          }
          if (disk.qcNotes && Object.keys(disk.qcNotes).length > 0) {
            const localRaw = getQcNotesSnapshot();
            const localObj = JSON.parse(localRaw) as Record<string, string>;
            const merged = { ...localObj, ...disk.qcNotes };
            const mergedStr = JSON.stringify(merged);
            if (mergedStr !== localRaw) {
              localStorage.setItem("tpi_grilla_qc_notes_v1", mergedStr);
              changed = true;
            }
          }
          if (disk.completedByDay) {
            for (const [dKey, dTasks] of Object.entries(
              disk.completedByDay as Record<string, Record<string, boolean>>
            )) {
              const k = `tpi_tracking_${dKey}`;
              const curRaw = localStorage.getItem(k);
              const curObj = curRaw ? (JSON.parse(curRaw) as Record<string, boolean>) : {};
              const merged = { ...curObj, ...dTasks };
              const mergedStr = JSON.stringify(merged);
              if (mergedStr !== curRaw) {
                localStorage.setItem(k, mergedStr);
                changed = true;
              }
            }
          }
          if (changed) {
            window.dispatchEvent(new Event("tpi-tracking-update"));
          }
        })
        .catch(() => {});
    };

    pullRemoteState();
    const onVisible = () => {
      if (document.visibilityState === "visible") pullRemoteState();
    };
    window.addEventListener("focus", pullRemoteState);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      cancelled = true;
      window.removeEventListener("focus", pullRemoteState);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  const handleCopy = async (key: string, text: string) => {
    const ok = await copyTextSafe(text);
    setCopiedKey(key);
    showToast(ok ? "📋 ¡Copiado!" : "⚠️ Selecciona el texto");
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const isVideoQcPending = (qcKey: string, defaultPending?: boolean): boolean => {
    const saved = qcStatusMap[qcKey];
    if (saved) return saved === "pending";
    return !!defaultPending;
  };

  const setVideoQcState = (qcKey: string, status: "pending" | "approved") => {
    try {
      const next = { ...qcStatusMap, [qcKey]: status };
      window.localStorage.setItem("tpi_grilla_qc_status_v1", JSON.stringify(next));
      window.dispatchEvent(new Event("tpi-tracking-update"));
      syncStateToLocalBridge({ qcStatus: next });
    } catch {
      // Ignorar
    }
    showToast(
      status === "approved"
        ? "✅ Aprobado · listo para subir"
        : "🔍 Video en Control de Calidad"
    );
  };

  const updateQcNote = (qcKey: string, value: string) => {
    try {
      const nextNotes = { ...qcNotesMap, [qcKey]: value };
      window.localStorage.setItem("tpi_grilla_qc_notes_v1", JSON.stringify(nextNotes));
      const patch: Record<string, unknown> = { qcNotes: nextNotes };
      if (value.trim().length > 0 && qcStatusMap[qcKey] !== "pending") {
        const nextStatus: Record<string, "pending" | "approved"> = {
          ...qcStatusMap,
          [qcKey]: "pending",
        };
        window.localStorage.setItem("tpi_grilla_qc_status_v1", JSON.stringify(nextStatus));
        patch.qcStatus = nextStatus;
      }
      window.dispatchEvent(new Event("tpi-tracking-update"));
      syncStateToLocalBridge(patch);
    } catch {
      // Ignorar
    }
  };

  const handleCopyQcNote = async (qcKey: string, label: string, finderPath?: string) => {
    const note = (qcNotesMap[qcKey] ?? "").trim();
    if (!note) {
      showToast("✏️ Escribe primero tus comentarios abajo del video");
      return;
    }
    const payload = [
      `🎬 CORRECCIÓN DE VIDEO: ${label}`,
      finderPath ? `📂 Archivo: ${finderPath}` : null,
      `✏️ Correcciones:`,
      note,
    ]
      .filter(Boolean)
      .join("\n");
    await handleCopy(`qcnote_${qcKey}`, payload);
  };

  const resolveMotorFinderPath = (explicitPath?: string, mp4Url?: string): string | undefined => {
    if (explicitPath) return explicitPath;
    if (!mp4Url) return undefined;
    const clean = mp4Url.split("?")[0];
    if (clean.startsWith("/motor-assets/")) {
      return `~/Downloads/tuprofeindustrial-web/public${clean}`;
    }
    return undefined;
  };

  const handleOpenFinder = async (finderPath?: string) => {
    if (!finderPath) {
      showToast("⚠️ Sin ruta local asignada");
      return;
    }
    try {
      const res = await openInFinderAction(finderPath);
      if (res.opened) {
        showToast("📂 Abierto directo en Finder");
        return;
      }
    } catch {
      // Siguiente intento: puente local en Mac
    }
    try {
      const r = await fetch("http://127.0.0.1:3000/api/open-finder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: finderPath }),
      });
      if (r.ok) {
        const data = (await r.json()) as { opened?: boolean };
        if (data.opened) {
          showToast("📂 Abierto directo en Finder");
          return;
        }
      }
    } catch {
      // Fallback a copiar ruta (ej. desde el celular)
    }
    await copyTextSafe(finderPath);
    showToast("📂 Ruta copiada (⌘⇧G en Finder para abrir)");
  };

  const pendingQcVideos = [
    ...dayKeys.flatMap((dKey) => {
      const day = daysData[dKey];
      return day.actions.flatMap((act) => {
        if (act.category !== "video") return [];
        const items: Array<{
          qcKey: string;
          dayKey: DayKey;
          title: string;
          subtitle: string;
          titulo: string;
          red: "Instagram" | "TikTok";
          mp4Url: string;
          coverUrl?: string;
          finderPath?: string;
          publicacion: { isoFecha: string; hora: string } | null;
          planificacion: string | null;
          recomendacion?: string;
        }> = [];
        if (act.dual?.ig?.mp4Url && isVideoQcPending(`${act.id}_ig`, act.dual.ig.qcDefaultPending)) {
          const qcKey = `${act.id}_ig`;
          const publicacion =
            PUBLICACIONES_PAREJA.get(qcKey) ?? { isoFecha: day.isoDate, hora: act.time };
          items.push({
            qcKey,
            dayKey: dKey,
            title: `${diaCortoDeIso(publicacion.isoFecha)} ${publicacion.hora} · 📸 IG`,
            subtitle: act.title,
            titulo: act.title,
            red: "Instagram",
            mp4Url: act.dual.ig.mp4Url,
            coverUrl: act.dual.ig.coverUrl,
            finderPath: act.dual.ig.finderPath,
            publicacion,
            planificacion: `${diaCortoDeIso(publicacion.isoFecha)} · ${publicacion.hora}`,
            recomendacion: act.dual.ig.visualFocus,
          });
        }
        if (
          act.dual?.tiktok?.mp4Url &&
          isVideoQcPending(`${act.id}_tt`, act.dual.tiktok.qcDefaultPending)
        ) {
          const qcKey = `${act.id}_tt`;
          const publicacion =
            PUBLICACIONES_PAREJA.get(qcKey) ?? { isoFecha: day.isoDate, hora: act.time };
          items.push({
            qcKey,
            dayKey: dKey,
            title: `${diaCortoDeIso(publicacion.isoFecha)} ${publicacion.hora} · 🎵 TikTok`,
            subtitle: act.title,
            titulo: act.title,
            red: "TikTok",
            mp4Url: act.dual.tiktok.mp4Url,
            coverUrl: act.dual.tiktok.coverUrl,
            finderPath: act.dual.tiktok.finderPath,
            publicacion,
            planificacion: `${diaCortoDeIso(publicacion.isoFecha)} · ${publicacion.hora}`,
            recomendacion: act.dual.tiktok.visualFocus,
          });
        }
        return items;
      });
    }),
    ...backupVideos
      .filter((b) => isVideoQcPending(b.id, b.qcDefaultPending))
      .map((b) => {
        const pub = PUBLICACIONES_PAREJA.get(b.id) ?? null;
        return {
          qcKey: b.id,
          dayKey: null as DayKey | null,
          title: `Comodín · ${b.status}`,
          subtitle: b.title,
          titulo: b.title,
          red: (b.id.endsWith("-ig") || b.id.endsWith("_ig")
            ? "Instagram"
            : "TikTok") as "Instagram" | "TikTok",
          mp4Url: b.mp4Url,
          coverUrl: b.coverUrl,
          finderPath: b.finderPath,
          publicacion: pub,
          planificacion: pub ? `${diaCortoDeIso(pub.isoFecha)} · ${pub.hora}` : null,
          recomendacion: undefined as string | undefined,
        };
      }),
  ]
    .filter((item) => esColaVigente(item, santiagoNow.isoDate))
    .sort(compararColaRevision);

  /** La cola se lee por día de publicación (hoy en adelante), no por orden de llegada. */
  const qcGroups = agruparColaRevision(pendingQcVideos, santiagoNow.isoDate);
  const selectedDayIso = daysData[selectedDay]?.isoDate;
  const visibleQcGroups = qcOnlySelectedDay && selectedDayIso
    ? qcGroups.filter((g) => g.isoFecha === selectedDayIso)
    : qcGroups;
  const selectedDayQcCount = selectedDayIso
    ? (qcGroups.find((g) => g.isoFecha === selectedDayIso)?.items.length ?? 0)
    : 0;

  /* ── PAREJAS · calendario sugerido con las tarjetas de la grilla (fuente única) ── */
  const bloquesParejas = useMemo(
    () =>
      resolvParejas({
        daysData: daysData as unknown as Parameters<typeof resolvParejas>[0]["daysData"],
        backupVideos: backupVideos as unknown as Parameters<
          typeof resolvParejas
        >[0]["backupVideos"],
      }),
    [daysData, backupVideos]
  );
  const parejaRevisada = (qcKey: string): boolean => qcStatusMap[qcKey] === "approved";
  const parejasRevisadas = contarParejasRevisadas(bloquesParejas, parejaRevisada);
  const [quickView, setQuickView] = useState<{
    qcKey: string;
    titulo: string;
    red: string;
    mp4Url: string;
    portadaUrl?: string;
    finderPath?: string;
  } | null>(null);

  const showQcPanel = qcPanelManual ?? pendingQcVideos.length > 0;
  const setShowQcPanel = (val: boolean | ((prev: boolean) => boolean)) => {
    setQcPanelManual((prev) => {
      const current = prev ?? pendingQcVideos.length > 0;
      return typeof val === "function" ? val(current) : val;
    });
  };

  const allCompletedByDay = useMemo(
    () => readAllCompletedFromStorage(syncedData.completedBaseline),
    [rawCompletedJson, syncedData.completedBaseline]
  );

  const toggleInventoryUploaded = (dayKey: DayKey | null, taskId: string, nextDone: boolean) => {
    const targetDay = dayKey ?? selectedDay;
    const currentDayMap = { ...(allCompletedByDay[targetDay] ?? {}) };
    currentDayMap[taskId] = nextDone;
    if (taskId.endsWith("_ig") || taskId.endsWith("_tt")) {
      const baseId = taskId.slice(0, -3);
      currentDayMap[baseId] = Boolean(
        currentDayMap[`${baseId}_ig`] && currentDayMap[`${baseId}_tt`]
      );
    }
    try {
      localStorage.setItem(`tpi_tracking_${targetDay}`, JSON.stringify(currentDayMap));
      window.dispatchEvent(new Event("tpi-tracking-update"));
      syncStateToLocalBridge({ completedByDay: { [targetDay]: currentDayMap } });
      showToast(nextDone ? "✅ Marcado como subido" : "✅ Listo para subir");
    } catch {
      showToast("⚠️ No se pudo guardar el estado");
    }
  };

  type InventoryStatus = "qc" | "waiting" | "uploaded";
  const inventoryVideos: Array<{
    qcKey: string;
    taskId: string;
    dayKey: DayKey | null;
    dayLabel: string;
    hora?: string;
    red?: "Instagram" | "TikTok";
    planificacion: string | null;
    recomendacion?: string;
    isBackup?: boolean;
    title: string;
    subtitle: string;
    mp4Url: string;
    coverUrl?: string;
    finderPath?: string;
    copyText?: string;
    forma?: string;
    status: InventoryStatus;
  }> = [
    ...dayKeys.flatMap((dKey) => {
      const day = daysData[dKey];
      const dayCompleted = allCompletedByDay[dKey] ?? {};
      return day.actions.flatMap((act) => {
        const items: Array<{
          qcKey: string;
          taskId: string;
          dayKey: DayKey | null;
          dayLabel: string;
          hora?: string;
          red?: "Instagram" | "TikTok";
          planificacion: string | null;
          recomendacion?: string;
          isBackup?: boolean;
          title: string;
          subtitle: string;
          mp4Url: string;
          coverUrl?: string;
          finderPath?: string;
          copyText?: string;
          forma?: string;
          status: InventoryStatus;
        }> = [];
        if (act.dual?.ig?.mp4Url) {
          const inQc = isVideoQcPending(`${act.id}_ig`, act.dual.ig.qcDefaultPending);
          const isUploaded = Boolean(dayCompleted[`${act.id}_ig`]);
          const igCopy = (
            act.copies?.find((c) => c.key.endsWith("-ig")) ?? act.copies?.[0]
          )?.text;
          items.push({
            qcKey: `${act.id}_ig`,
            taskId: `${act.id}_ig`,
            dayKey: dKey,
            dayLabel: day.fullLabel.toUpperCase(),
            hora: act.time,
            red: "Instagram",
            planificacion: `${day.shortLabel} · ${act.time}`,
            recomendacion: act.dual.ig.visualFocus,
            forma: act.dual.ig.theme,
            title: `${day.shortLabel} ${act.time} · 📸 IG`,
            subtitle: act.title,
            mp4Url: act.dual.ig.mp4Url,
            coverUrl: act.dual.ig.coverUrl,
            finderPath: act.dual.ig.finderPath,
            copyText: igCopy,
            status: inQc ? "qc" : isUploaded ? "uploaded" : "waiting",
          });
        }
        if (act.dual?.tiktok?.mp4Url) {
          const inQc = isVideoQcPending(`${act.id}_tt`, act.dual.tiktok.qcDefaultPending);
          const isUploaded = Boolean(dayCompleted[`${act.id}_tt`]);
          const ttCopy = (
            act.copies?.find((c) => c.key.endsWith("-tk")) ??
            act.copies?.[1] ??
            act.copies?.[0]
          )?.text;
          items.push({
            qcKey: `${act.id}_tt`,
            taskId: `${act.id}_tt`,
            dayKey: dKey,
            dayLabel: day.fullLabel.toUpperCase(),
            hora: act.time,
            red: "TikTok",
            planificacion: `${day.shortLabel} · ${act.time}`,
            recomendacion: act.dual.tiktok.visualFocus,
            forma: act.dual.tiktok.theme,
            title: `${day.shortLabel} ${act.time} · 🎵 TikTok`,
            subtitle: act.title,
            mp4Url: act.dual.tiktok.mp4Url,
            coverUrl: act.dual.tiktok.coverUrl,
            finderPath: act.dual.tiktok.finderPath,
            copyText: ttCopy,
            status: inQc ? "qc" : isUploaded ? "uploaded" : "waiting",
          });
        }
        return items;
      });
    }),
    ...backupVideos.map((b) => {
      const inQc = isVideoQcPending(b.id, b.qcDefaultPending);
      const isUploaded = Boolean(
        completedMap[`${b.id}-ig`] ||
          completedMap[`${b.id}-tt`] ||
          dayKeys.some(
            (dk) => allCompletedByDay[dk]?.[`${b.id}-ig`] || allCompletedByDay[dk]?.[`${b.id}-tt`]
          )
      );
      const pub = PUBLICACIONES_PAREJA.get(b.id) ?? null;
      const assigned = backupAssignments[b.id];
      const assignedDay = assigned ? daysData[assigned.dayKey] : null;
      return {
        qcKey: b.id,
        taskId: `${b.id}-ig`,
        dayKey: (assigned ? assigned.dayKey : null) as DayKey | null,
        dayLabel: assignedDay
          ? assignedDay.fullLabel.toUpperCase()
          : "COMODINES · SIN ASIGNAR EN GRILLA",
        hora: assigned ? assigned.time : undefined,
        planificacion: assignedDay
          ? `${assignedDay.shortLabel} · ${assigned!.time}`
          : pub
            ? `${diaCortoDeIso(pub.isoFecha)} · ${pub.hora}`
            : null,
        isBackup: true,
        forma: "Comodín",
        title: `Comodín · ${b.status}`,
        subtitle: b.title,
        mp4Url: b.mp4Url,
        coverUrl: b.coverUrl,
        finderPath: b.finderPath,
        status: (inQc ? "qc" : isUploaded ? "uploaded" : "waiting") as InventoryStatus,
      };
    }),
  ];

  const scopedInventory = qcOnlySelectedDay
    ? inventoryVideos.filter((v) => v.dayKey === selectedDay)
    : inventoryVideos;
  const scopedCounts = {
    all: scopedInventory.length,
    qc: scopedInventory.filter((v) => v.status === "qc").length,
    waiting: scopedInventory.filter((v) => v.status === "waiting").length,
    uploaded: scopedInventory.filter((v) => v.status === "uploaded").length,
  };
  const weekPendingCount = inventoryVideos.filter((v) => v.status !== "uploaded").length;
  const dayPendingCount = inventoryVideos.filter(
    (v) => v.dayKey === selectedDay && v.status !== "uploaded"
  ).length;
  const scopedPendingCount = scopedCounts.qc + scopedCounts.waiting;
  const activeQueueItems =
    queueTab === "all"
      ? scopedInventory
      : scopedInventory.filter((v) => v.status === queueTab);

  const daySemaphoreByKey = useMemo(() => {
    const map = {} as Record<DayKey, "green" | "amber" | "red">;
    for (const dk of dayKeys) {
      const dayItems = inventoryVideos.filter((v) => v.dayKey === dk);
      if (dayItems.length === 0) {
        map[dk] = "amber";
        continue;
      }
      const allUploaded = dayItems.every((v) => v.status === "uploaded");
      const anyProgress = dayItems.some((v) => v.status === "uploaded" || v.status === "waiting");
      map[dk] = allUploaded ? "green" : anyProgress ? "amber" : "red";
    }
    return map;
  }, [dayKeys, inventoryVideos]);

  const handleCopyPlatformText = async (
    platform: "instagram" | "tiktok" | "youtube" | "facebook" | "whatsapp" | "pinned",
    block: VideoBlock
  ) => {
    const copies = block.mainAction.copies ?? [];
    if (copies.length === 0) {
      showToast("⚠️ Este turno aún no tiene copy");
      return;
    }
    const igCopy = copies.find((c) => c.key.endsWith("-ig")) ?? copies[0];
    const tkCopy = copies.find((c) => c.key.endsWith("-tk")) ?? copies[1] ?? igCopy;
    const pinCopy = copies[2];
    const waActionCopy = block.associatedActions[0]?.copies?.[0]?.text;
    const cleanTopic = block.title.replace(/^Video\s+/i, "").trim();

    const cleanTkForGroup = tkCopy.text
      .replace(/\s*📲[^]*$/u, "")
      .replace(/Creado con IA\..*$/i, "")
      .replace(/#\S+/g, "")
      .trim();

    let text = igCopy.text;
    let label = "Copy IG";
    if (platform === "tiktok") {
      text = tkCopy.text;
      label = "Copy TikTok";
    } else if (platform === "youtube") {
      const ytCopy = copies.find((c) => c.key.endsWith("-yt"));
      if (ytCopy) {
        text = ytCopy.text;
      } else {
        const ytTags = (igCopy.text.match(/#\S+/g) ?? ["#tuprofeindustrial", "#matematicas", "#fisica"]).slice(0, 5);
        text = [
          `Título: ${cleanTopic}`,
          "",
          cleanTkForGroup || igCopy.text.replace(/#\S+/g, "").trim(),
          "",
          "Suscríbete para más ejercicios paso a paso.",
          "",
          ytTags.join(" "),
        ].join("\n");
      }
      label = "Copy YouTube";
    } else if (platform === "facebook") {
      text = [
        `👋 ¡Hola grupo! Les comparto este material corto sobre ${cleanTopic} para que no pierdan puntos en pruebas o certámenes:`,
        "",
        cleanTkForGroup,
        "",
        "📌 Más guías y ejercicios paso a paso en: https://tuprofeindustrial-web.vercel.app",
        "💬 Consultas o tutorías personalizadas por WhatsApp: https://wa.me/56957936649",
      ].join("\n");
      label = "Post Grupo FB";
    } else if (platform === "whatsapp") {
      text =
        waActionCopy ??
        [
          `📐 *${cleanTopic}*`,
          cleanTkForGroup,
          "",
          "🌐 Web: https://tuprofeindustrial-web.vercel.app",
          "💬 Consultas / Tutorías: https://wa.me/56957936649",
        ].join("\n");
      label = "Mensaje Grupo WA";
    } else if (platform === "pinned") {
      if (!pinCopy) {
        showToast("⚠️ Sin comentario fijado");
        return;
      }
      text = pinCopy.text;
      label = "1er Comentario";
    }

    const key = `${block.id}_quickcopy_${platform}`;
    const ok = await copyTextSafe(text);
    setCopiedKey(key);
    showToast(ok ? `📋 ¡${label} copiado en 1 clic!` : "⚠️ No se pudo copiar");
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleLaunchSocialUpload = async (
    platform: "instagram" | "tiktok" | "facebook",
    block?: VideoBlock
  ) => {
    if (block && block.mainAction.copies && block.mainAction.copies.length > 0) {
      const igCopy =
        block.mainAction.copies.find((c) => c.key.endsWith("-ig")) ?? block.mainAction.copies[0];
      const tkCopy =
        block.mainAction.copies.find((c) => c.key.endsWith("-tk")) ??
        block.mainAction.copies[1] ??
        igCopy;

      let copyText = platform === "tiktok" ? tkCopy.text : igCopy.text;
      if (platform === "facebook") {
        copyText = `${igCopy.text}\n\n🔗 Web oficial: https://tuprofeindustrial-web.vercel.app\n💬 WhatsApp tutorías: https://wa.me/56957936649`;
      }
      await copyTextSafe(copyText);
      showToast(
        platform === "instagram"
          ? "📋 ¡Copy IG Reels copiado! Abriendo Instagram..."
          : platform === "tiktok"
          ? "📋 ¡Copy corto TikTok copiado! Abriendo TikTok..."
          : "📋 ¡Copy con links web copiado! Abriendo Facebook..."
      );
    } else {
      showToast(
        platform === "instagram"
          ? "📸 Abriendo Instagram Creator..."
          : platform === "tiktok"
          ? "🎵 Abriendo TikTok Upload..."
          : "📘 Abriendo Facebook Fan Page..."
      );
    }
  };

  const buildCurrentSyncUrl = (): string => {
    const allMap = readAllCompletedFromStorage(syncedData.completedBaseline);
    const token = encodeSyncState(allMap);
    const origin =
      typeof window !== "undefined"
        ? `${window.location.origin}${window.location.pathname}`
        : "https://tuprofeindustrial-web.vercel.app/grilla";
    return `${origin}#s=${token}`;
  };

  const handleCopySyncLink = async () => {
    const url = buildCurrentSyncUrl();
    const ok = await copyTextSafe(url);
    showToast(ok ? "📤 Link #s= copiado" : "⚠️ Error");
  };

  const handleImportManualSync = () => {
    const decoded = decodeSyncState(manualSyncInput);
    if (!decoded.ok) {
      showToast(`⚠️ ${decoded.error}`);
      return;
    }
    const localMap = readAllCompletedFromStorage(syncedData.completedBaseline);
    const { merged, addedCount } = mergeCompletedByDay(localMap, decoded.completedByDay);
    writeAllCompletedToStorage(merged);
    setManualSyncInput("");
    setShowSyncModal(false);
    showToast(`🔄 +${addedCount} tareas actualizadas`);
  };

  const currentDayData = daysData[selectedDay];
  const dayTasks = currentDayData.actions;

  const isTaskUrgent = (task: ActionItem): boolean => {
    if (completedMap[task.id]) return false;
    if (currentDayData.isoDate < santiagoNow.isoDate) return true;
    if (currentDayData.isoDate > santiagoNow.isoDate) return false;
    return task.minutesFromMidnight <= santiagoNow.minutes + 45;
  };

  // Agrupación en 2 Bloques Maestros diarios (13:00 Conversión y 21:00 Alcance Nocturno)
  const videoBlocks = useMemo<VideoBlock[]>(() => {
    const videoActions = dayTasks.filter((a) => a.category === "video");

    return videoActions.map((vAction) => {
      const timeSlot =
        vAction.time.startsWith("21") || vAction.time.startsWith("20")
          ? "21:00"
          : vAction.time.startsWith("12:30")
            ? "12:30"
            : "13:00";
      const slotCode = timeSlot.replace(":", "");

      const associated = dayTasks.filter((a) => {
        if (a.id === vAction.id || a.category === "video") return false;
        if (timeSlot === "12:30" || timeSlot === "13:00") return a.minutesFromMidnight < 19 * 60;
        return a.minutesFromMidnight >= 19 * 60;
      });

      const carousel = currentDayData.carousels.find((c) => c.id.includes(slotCode));

      const stories = currentDayData.stories.filter((st) => st.id.includes(slotCode));

      const videoAsset = currentDayData.videos.find((v) => v.time === vAction.time);

      return {
        id: vAction.id,
        timeSlot,
        title: vAction.title,
        topic: vAction.detail,
        mainAction: vAction,
        associatedActions: associated,
        allActions: [vAction, ...associated],
        carousel,
        stories,
        videoAsset,
      };
    });
  }, [dayTasks, currentDayData]);

  const videosAlertCount = videoBlocks.filter(
    (b) => !completedMap[b.mainAction.id] && isTaskUrgent(b.mainAction)
  ).length;

  // Checklist de todos los subproductos del día
  const allDaySubproducts = useMemo(() => {
    const list: {
      id: string;
      blockId: string;
      timeSlot: string;
      type: "video" | "cover" | "carousel" | "stories" | "copy" | "comment" | "wa";
      name: string;
    }[] = [];

    for (const b of videoBlocks) {
      const times = getSubproductExactTimes(b.timeSlot);
      if (b.mainAction.dual) {
        list.push({
          id: `${b.id}_ig`,
          blockId: b.id,
          timeSlot: times.video,
          type: "video",
          name: `${times.video} Video IG (Consola)`,
        });
        list.push({
          id: `${b.id}_tt`,
          blockId: b.id,
          timeSlot: times.video,
          type: "video",
          name: `${times.video} Video TikTok (Blanco)`,
        });
      } else {
        list.push({
          id: b.mainAction.id,
          blockId: b.id,
          timeSlot: times.video,
          type: "video",
          name: `${times.video} Video Master`,
        });
      }
      if (b.mainAction.assetPreview) {
        list.push({
          id: `${b.id}_cover`,
          blockId: b.id,
          timeSlot: times.cover,
          type: "cover",
          name: `${times.cover} Portada Oficial HD`,
        });
      }
      if (b.carousel) {
        list.push({
          id: `${b.id}_carousel`,
          blockId: b.id,
          timeSlot: times.carousel,
          type: "carousel",
          name: `${times.carousel} Carrusel (${b.carousel.slides.length} láminas)`,
        });
      }
      if (b.stories.length > 0) {
        list.push({
          id: `${b.id}_stories`,
          blockId: b.id,
          timeSlot: times.stories,
          type: "stories",
          name: `${times.stories} Stories (${b.stories.length})`,
        });
      }
      if (b.mainAction.copies && b.mainAction.copies.length > 0) {
        list.push({
          id: `${b.id}_copy`,
          blockId: b.id,
          timeSlot: times.copy,
          type: "copy",
          name: `${times.copy} Copy IG Reels`,
        });
        if (b.mainAction.copies.length > 1) {
          list.push({
            id: `${b.id}_copy_tk`,
            blockId: b.id,
            timeSlot: times.copy,
            type: "copy",
            name: `${times.copy} Copy Corto TikTok`,
          });
        }
        if (b.mainAction.copies.length > 2) {
          list.push({
            id: `${b.id}_comment`,
            blockId: b.id,
            timeSlot: times.comment,
            type: "comment",
            name: `${times.comment} Comentario Alumnos`,
          });
        }
      }
      if (b.associatedActions.length > 0) {
        list.push({
          id: `${b.id}_wa`,
          blockId: b.id,
          timeSlot: times.wa,
          type: "wa",
          name: `${times.wa} Difusión WhatsApp`,
        });
      }
    }
    return list;
  }, [videoBlocks]);

  const totalSubproducts = allDaySubproducts.length;
  const completedSubproductsCount = allDaySubproducts.filter((i) => !!completedMap[i.id]).length;
  const pendingSubproductsCount = totalSubproducts - completedSubproductsCount;
  const checklistPercent =
    totalSubproducts > 0
      ? Math.round((completedSubproductsCount / totalSubproducts) * 100)
      : 0;

  const stats = useMemo(() => {
    const byType = (t: string) => {
      const items = allDaySubproducts.filter((i) => i.type === t);
      const done = items.filter((i) => !!completedMap[i.id]).length;
      return { done, total: items.length };
    };
    return {
      videos: byType("video"),
      covers: byType("cover"),
      carousels: byType("carousel"),
      stories: byType("stories"),
      copies: byType("copy"),
      comments: byType("comment"),
      wa: byType("wa"),
    };
  }, [allDaySubproducts, completedMap]);

  const buildDailyReportText = (): string => {
    return [
      `📊 REPORTE DIARIO DE OPERACIONES · @tuprofeindustrial`,
      `📅 Día: ${currentDayData.fullLabel} (${santiagoNow.timeStr} CLT)`,
      `🎯 Avance Checklist: ${checklistPercent}% (${completedSubproductsCount}/${totalSubproducts} subproductos)`,
      `🎬 Videos en Internet: ${stats.videos.done}/${stats.videos.total}`,
      `🖼️ Portadas Oficiales HD: ${stats.covers.done}/${stats.covers.total}`,
      `📑 Carruseles Educativos: ${stats.carousels.done}/${stats.carousels.total}`,
      `📱 Stories 9:16: ${stats.stories.done}/${stats.stories.total}`,
      `📝 Copies, Comentarios & WA: ${stats.copies.done + stats.comments.done + stats.wa.done}/${stats.copies.total + stats.comments.total + stats.wa.total}`,
      `📐 Serie Activa: Funciones y Análisis Preliminar · Tutorías personalizadas`,
      `🔗 Grilla: ${typeof window !== "undefined" ? window.location.href : "https://tuprofeindustrial-web.vercel.app/grilla"}`,
    ].join("\n");
  };

  const handleCopyDailyReport = async () => {
    const text = buildDailyReportText();
    const ok = await copyTextSafe(text);
    showToast(ok ? "📋 Reporte diario copiado para WhatsApp" : "⚠️ Error al copiar");
  };

  const inspectedBlock = useMemo(() => {
    return videoBlocks.find((b) => b.id === inspectBlockId) ?? null;
  }, [videoBlocks, inspectBlockId]);

  // Medición de tiempo operativo hacia el próximo turno
  const nextPendingBlock = useMemo(() => {
    return videoBlocks.find((b) => !completedMap[b.mainAction.id]) ?? null;
  }, [videoBlocks, completedMap]);

  const timeDiffMins = nextPendingBlock
    ? nextPendingBlock.mainAction.minutesFromMidnight - santiagoNow.minutes
    : null;

  const WEEK_PLAN = [
    {
      id: "lun30",
      day: "Lunes 07 Dic",
      status: "✅ Videos + Portadas v6 Listos (2/2)",
      badgeColor: "bg-blue-600 text-white font-black",
      cardBg: "bg-blue-50 border-blue-300 text-blue-950",
      topicsSummary: "13:00 Caída Libre (5 kg vs 2 kg) · 21:00 Hacks sin Lápiz (% y ×11)",
      key: "lun30" as DayKey,
      readiness: {
        ready: [
          "4 videos HD renderizados con portadas v6 en el frame 0 (IG Reels + TikTok)",
          "Copies para Instagram, TikTok, Comentario Fijado y WhatsApp listos",
          "Posicionamiento 100% Tutorías personalizadas (Embudo 2 Capas · Cero $ público)",
        ],
        pending: [
          "Programar en Meta Business Suite y TikTok Studio",
        ],
      },
      slots: [
        {
          time: "13:00",
          title: "Física · Caída libre: ¿El más pesado llega antes? (5 kg vs 2 kg)",
          format: "Reel / TikTok + Portada v6",
          hook: "Galileo en vacío: la masa se cancela y ambos caen con la misma aceleración g.",
        },
        {
          time: "21:00",
          title: "Hacks sin lápiz: El % invertible (IG) y 32 × 11 (TikTok)",
          format: "Reel / TikTok + Portada v6",
          hook: "16% de 50 = 50% de 16 (IG) y separación 3 _ 2 → 352 en segundos (TikTok).",
        },
      ],
    },
    {
      id: "mar01",
      day: "Martes 08 Dic",
      status: "✅ Videos + Portadas v6 Listos (2/2)",
      badgeColor: "bg-slate-800 text-white font-black",
      cardBg: "bg-white border-slate-300 text-slate-900",
      topicsSummary: "13:00 Ley de Hooke F = kx · 21:00 Pitágoras (El Cateto que Falta)",
      key: "mar01" as DayKey,
      readiness: {
        ready: [
          "4 videos HD renderizados con portadas v6 en el frame 0 (IG Reels + TikTok)",
          "Copies para Instagram, TikTok, Comentario Fijado y WhatsApp listos",
        ],
        pending: [
          "Programar en Meta Business Suite y TikTok Studio",
        ],
      },
      slots: [
        {
          time: "13:00",
          title: "Física · Ley de Hooke: 3 errores (IG) y ¿vuelve igual? (TikTok)",
          format: "Reel / TikTok + Portada v6",
          hook: "Metros, extensión Δx y límite elástico permanente en resortes.",
        },
        {
          time: "21:00",
          title: "Pitágoras · Reto de 5 segundos: El cateto que falta (aquí se resta)",
          format: "Reel / TikTok + Portada v6",
          hook: "Trampa clásica de sumar cuando ya tienes la hipotenusa (13 cm y 5 cm → 12 cm).",
        },
      ],
    },
    {
      id: "mie02",
      day: "Miércoles 09 Dic",
      status: "✅ Videos + Portadas v6 Listos (2/2)",
      badgeColor: "bg-slate-800 text-white font-black",
      cardBg: "bg-white border-slate-300 text-slate-900",
      topicsSummary: "13:00 Signo de f(x) · 21:00 Mito de Paridad f(-x)",
      key: "mie02" as DayKey,
      readiness: {
        ready: [
          "4 videos HD renderizados con portadas v6 en el frame 0 (IG Reels + TikTok)",
          "Copies para Instagram, TikTok, Comentario Fijado y WhatsApp listos",
        ],
        pending: [
          "Programar en Meta Business Suite y TikTok Studio",
        ],
      },
      slots: [
        {
          time: "13:00",
          title: "Funciones · Signo de una función: ¿positiva o negativa?",
          format: "Reel / TikTok + Portada v6",
          hook: "Lectura rápida de raíces y zonas f(x) > 0 vs f(x) < 0 sin adivinar.",
        },
        {
          time: "21:00",
          title: "Funciones · Mito de Paridad: ¿toda función es par o impar?",
          format: "Reel / TikTok + Portada v6",
          hook: "f(x) = x² + x demuestra con f(-x) que la mayoría no es ni par ni impar.",
        },
      ],
    },
    {
      id: "jue03",
      day: "Jueves 10 Dic",
      status: "✅ Videos + Portadas v6 Listos (2/2)",
      badgeColor: "bg-slate-800 text-white font-black",
      cardBg: "bg-white border-slate-300 text-slate-900",
      topicsSummary: "13:00 Continuidad (El Hueco) · 21:00 Potencias (a⁰ = 1 y 2⁻³ = 1/8)",
      key: "jue03" as DayKey,
      readiness: {
        ready: [
          "4 videos HD renderizados con portadas v6 en el frame 0 (IG Reels + TikTok)",
          "Copies para Instagram, TikTok, Comentario Fijado y WhatsApp listos",
        ],
        pending: [
          "Programar en Meta Business Suite y TikTok Studio",
        ],
      },
      slots: [
        {
          time: "13:00",
          title: "Cálculo · Continuidad: ¿cuándo se rompe una función? (El hueco)",
          format: "Reel / TikTok + Portada v6",
          hook: "Por qué f(2) = 5 no basta si hay un hueco en la curva.",
        },
        {
          time: "21:00",
          title: "Dato Nocturno · Potencias: ¿Por qué a⁰ = 1? y 2⁻³ = 1/8",
          format: "Reel / TikTok + Portada v6",
          hook: "Escalera descendente de potencias y curva exponencial y = 2ˣ.",
        },
      ],
    },
    {
      id: "vie04",
      day: "Viernes 11 Dic",
      status: "✅ Videos + Portadas v6 Listos (2/2)",
      badgeColor: "bg-slate-800 text-white font-black",
      cardBg: "bg-white border-slate-300 text-slate-900",
      topicsSummary: "13:00 Monotonía y Extremos · 21:00 La Curva en S Logística",
      key: "vie04" as DayKey,
      readiness: {
        ready: [
          "4 videos HD renderizados con portadas v6 en el frame 0 (IG Reels + TikTok)",
          "Copies para Instagram, TikTok, Comentario Fijado y WhatsApp listos",
        ],
        pending: [
          "Programar en Meta Business Suite y TikTok Studio",
        ],
      },
      slots: [
        {
          time: "13:00",
          title: "Reto: ¿Dónde crece, decrece y alcanza su máximo?",
          format: "Reel / TikTok + Portada v6",
          hook: "Lectura en vivo con recta tangente deslizándose sobre f(x) = -x³ + 3x.",
        },
        {
          time: "21:00",
          title: "Dato Nocturno: La Curva en S (Función Logística)",
          format: "Reel / TikTok + Portada v6",
          hook: "Punto de inflexión y asíntota horizontal: por qué nada crece al infinito.",
        },
      ],
    },
    {
      id: "sab05",
      day: "Sábado 12 Dic",
      status: "✅ Videos + Portadas v6 Listos (2/2)",
      badgeColor: "bg-slate-800 text-white font-black",
      cardBg: "bg-white border-slate-300 text-slate-900",
      topicsSummary: "13:00 Trampa Logaritmo ln(x-2) · 21:00 Richter y Decibeles",
      key: "sab05" as DayKey,
      readiness: {
        ready: [
          "4 videos HD renderizados con portadas v6 en el frame 0 (IG Reels + TikTok)",
          "Copies para Instagram, TikTok, Comentario Fijado y WhatsApp listos",
        ],
        pending: [
          "Programar en Meta Business Suite y TikTok Studio",
        ],
      },
      slots: [
        {
          time: "13:00",
          title: "La trampa silenciosa de ln(x - 2) frente a √(x - 2)",
          format: "Reel / TikTok + Portada v6",
          hook: "Intervalo abierto ]2, +∞[ y asíntota vertical en x = 2.",
        },
        {
          time: "21:00",
          title: "Dato Nocturno: Escala Sísmica y Decibeles",
          format: "Reel / TikTok + Portada v6",
          hook: "Por qué subir 1 grado logarítmico multiplica casi por 32 la energía.",
        },
      ],
    },
    {
      id: "dom06",
      day: "Domingo 13 Dic",
      status: "✅ Videos + Portadas v6 Listos (2/2)",
      badgeColor: "bg-purple-700 text-white font-black",
      cardBg: "bg-purple-50 border-purple-300 text-purple-950",
      topicsSummary: "13:00 Checklist Maestro 5 Pasos · 21:00 Rendimientos Decrecientes",
      key: "dom06" as DayKey,
      readiness: {
        ready: [
          "4 videos HD renderizados con portadas v6 en el frame 0 (IG Reels + TikTok)",
          "Copies para Instagram, TikTok, Comentario Fijado y WhatsApp listos",
        ],
        pending: [
          "Programar en Meta Business Suite y TikTok Studio",
        ],
      },
      slots: [
        {
          time: "13:00",
          title: "Checklist de 5 Pasos antes de Derivar cualquier Función",
          format: "Reel / TikTok + Portada v6",
          hook: "Dominio → Cortes → Paridad → Asíntotas → Monotonía y Recorrido.",
        },
        {
          time: "21:00",
          title: "Dato Nocturno: Ley de Rendimientos Decrecientes al estudiar",
          format: "Reel / TikTok + Portada v6",
          hook: "La curva cóncava que demuestra por qué trasnochar hunde tu nota final.",
        },
      ],
    },
  ];

  const handleCopyWeekDayPlan = async (row: (typeof WEEK_PLAN)[number]) => {
    const lines = [
      `📅 *PLANIFICACIÓN: ${row.day.toUpperCase()}*`,
      `📌 *Estado:* ${row.status}`,
      "",
      `✅ *¿Qué está listo?:*`,
      ...row.readiness.ready.map((item) => `  • ${item}`),
      "",
      row.readiness.pending.length > 0
        ? `⏳ *¿Qué falta por subir/renderizar?:*\n${row.readiness.pending
            .map((item) => `  • ${item}`)
            .join("\n")}\n`
        : "✅ *Contenido 100% producido y listo.*\n",
      "🎬 *TURNOS Y PRODUCTOS:*",
      ...row.slots.map(
        (s) =>
          `⏰ *${s.time}* · ${s.title}\n   Formato: ${s.format}\n   Gancho: "${s.hook}"`
      ),
      "",
      "🎯 *Mando de Operaciones @tuprofeindustrial*",
    ].join("\n");

    const ok = await copyTextSafe(lines);
    showToast(ok ? `📋 Plan de ${row.day} copiado` : "⚠️ Error al copiar");
  };

  return (
    <div className="min-h-[100dvh] w-full max-w-md mx-auto bg-slate-100 text-slate-900 font-sans flex flex-col gap-2.5 antialiased p-2.5 sm:p-3 pb-6">
      {/* 1. CABECERA: IDENTIFICACIÓN, RELOJ Y SWITCH DE MANDO */}
      <header className="bg-white rounded-2xl p-2.5 border border-slate-200 shadow-xs shrink-0 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <div className="min-w-0">
              <h1 className="text-xs font-black tracking-tight text-slate-900 leading-none truncate">
                Mando de Operaciones · @tuprofeindustrial
              </h1>
              <span className="text-[10px] font-mono font-bold text-slate-500 leading-none">
                {santiagoNow.timeStr} CLT · Semana Funciones ({rangoCorto(dias)})
              </span>
            </div>
          </div>

          {/* BOTONES PUSH, SYNC Y LOCK */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={requestPushPermission}
              title={pushEnabled ? "Notificaciones push activas" : "Activar recordatorios push"}
              className={`cursor-pointer touch-manipulation min-h-[30px] px-2 py-0.5 rounded-lg border text-xs font-black flex items-center gap-1 transition ${
                pushEnabled
                  ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                  : "bg-slate-100 text-slate-500 border-slate-200 hover:text-slate-900"
              }`}
            >
              {pushEnabled ? <BellRing className="w-3.5 h-3.5 text-emerald-600 animate-bounce" /> : <Bell className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setShowSyncModal(true)}
              className="cursor-pointer touch-manipulation min-h-[30px] px-2 py-0.5 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-xs font-black flex items-center gap-1 hover:bg-blue-100"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Sync</span>
            </button>
            {isPinProtected && (
              <form action={lockGrillaAction}>
                <button
                  type="submit"
                  className="cursor-pointer touch-manipulation min-h-[30px] p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200"
                  title="Bloquear grilla"
                >
                  <Lock className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* SWITCH PRINCIPAL DE OPERACIONES: [📅 PLAN DIARIO] vs [🗓️ PLAN SEMANAL] */}
        <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            type="button"
            onClick={() => setViewMode("diario")}
            className={`cursor-pointer touch-manipulation min-h-[32px] rounded-lg text-xs font-black flex items-center justify-center gap-1 transition ${
              viewMode === "diario"
                ? "bg-slate-900 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Plan Diario</span>
            <span className="font-mono text-[10px] opacity-85 shrink-0">
              · {checklistPercent}% · {completedSubproductsCount}/{totalSubproducts}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("semanal")}
            className={`cursor-pointer touch-manipulation min-h-[32px] rounded-lg text-xs font-black flex items-center justify-center gap-1 transition ${
              viewMode === "semanal"
                ? "bg-slate-900 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Plan Semanal</span>
          </button>
        </div>
      </header>

      {/* 2. SELECTOR DE DÍA Y PROGRESO MINIMALISTA */}
      <section className="bg-white rounded-2xl p-2.5 border border-slate-200 shadow-xs shrink-0 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200 overflow-x-auto">
            {dayKeys.map((key) => {
              const active = selectedDay === key;
              const sem = daySemaphoreByKey[key] ?? "red";
              const dayNum = daysData[key].isoDate.slice(-2);
              const dotClass =
                sem === "green"
                  ? active ? "bg-emerald-200" : "bg-emerald-500"
                  : sem === "amber"
                    ? active ? "bg-amber-200" : "bg-amber-500"
                    : active ? "bg-rose-200" : "bg-rose-500";
              const pillClass = active
                ? sem === "green"
                  ? "bg-emerald-600 text-white shadow-xs ring-1 ring-emerald-700"
                  : sem === "amber"
                    ? "bg-amber-500 text-white shadow-xs ring-1 ring-amber-600"
                    : "bg-rose-600 text-white shadow-xs ring-1 ring-rose-700"
                : sem === "green"
                  ? "bg-emerald-50/80 text-emerald-900 hover:bg-emerald-100"
                  : sem === "amber"
                    ? "bg-amber-50/80 text-amber-900 hover:bg-amber-100"
                    : "bg-rose-50/80 text-rose-900 hover:bg-rose-100";
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setDayOverride(key);
                    setExpandedBlockId(null);
                    setViewMode("diario");
                  }}
                  title={`${daysData[key].fullLabel} · ${
                    sem === "green" ? "Todo subido" : sem === "amber" ? "En progreso / listo" : "Pendiente QC"
                  }`}
                  className={`cursor-pointer touch-manipulation px-2 py-1 rounded-md text-[10px] font-black transition shrink-0 inline-flex items-center gap-1 ${pillClass}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotClass}`} />
                  <span>{daysData[key].shortLabel} {dayNum}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. VISTA DIARIA: LISTADO PLEGABLE UNIFICADO */}
      {viewMode === "diario" ? (
        <section className="shrink-0 space-y-2">
          <div className="bg-white rounded-xl px-2.5 py-1.5 border border-slate-200 shadow-2xs flex items-center gap-2">
            <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 bg-emerald-500"
                style={{ width: `${Math.max(4, checklistPercent)}%` }}
              />
            </div>
            <span className="font-mono text-[10.5px] font-black text-emerald-700 shrink-0">
              {checklistPercent}% · {completedSubproductsCount}/{totalSubproducts}
            </span>
          </div>
          <div className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden shadow-xs divide-y divide-slate-200">
            {/* CABECERA DEL LISTADO UNIFICADO */}
            <div className="px-3 py-2 bg-slate-50 flex items-center justify-between text-[10.5px] font-black text-slate-700 uppercase">
              <div className="flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5 text-blue-600" />
                <span>Modo Dual: {videoBlocks.length} Turnos ({videoBlocks.length * 2} Videos IG+TT)</span>
              </div>
              <span className="text-[9.5px] text-blue-700 font-bold">IG Consola · TT Blanco</span>
            </div>

            {/* FILAS PLEGABLES */}
            {videoBlocks.map((block) => {
              const times = getSubproductExactTimes(block.timeSlot);
              const dual = block.mainAction.dual;
              const isIgDone = !!completedMap[`${block.id}_ig`];
              const isTtDone = !!completedMap[`${block.id}_tt`];
              const isYtDone = !!completedMap[`${block.id}_yt`];
              const isFbDone = !!completedMap[`${block.id}_fb`];
              const isVideoDone = dual
                ? isIgDone && isTtDone
                : !!completedMap[block.mainAction.id];
              const isCoverDone = block.mainAction.assetPreview ? !!completedMap[`${block.id}_cover`] : null;
              const isCarouselDone = block.carousel ? !!completedMap[`${block.id}_carousel`] : null;
              const isStoriesDone = block.stories.length > 0 ? !!completedMap[`${block.id}_stories`] : null;
              const hasAlert = isTaskUrgent(block.mainAction);
              const isExpanded = expandedBlockId === block.id;

              const cleanTitle = block.title
                .replace(/^Video.*?: /, "")
                .replace(/^Dato Nocturno.*?: /, "Dato Nocturno: ");

              const igCopyObj =
                block.mainAction.copies?.find((c) => c.key.endsWith("-ig")) ??
                block.mainAction.copies?.[0];
              const tkCopyObj =
                block.mainAction.copies?.find((c) => c.key.endsWith("-tk")) ??
                block.mainAction.copies?.[1];

              return (
                <div key={block.id} className="transition-colors">
                  {/* FILA CABECERA CLICKEABLE PARA PLEGAR / DESPLEGAR */}
                  <div
                    onClick={() => setExpandedBlockId(isExpanded ? null : block.id)}
                    className={`p-2.5 flex items-center justify-between gap-2 cursor-pointer touch-manipulation transition select-none ${
                      isExpanded
                        ? "bg-blue-50/70"
                        : isVideoDone
                        ? "bg-emerald-50/40 hover:bg-emerald-50/70"
                        : hasAlert
                        ? "bg-red-50/40 hover:bg-red-50/70"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    {/* HORA Y TÍTULO */}
                    <div className="min-w-0 flex-1 flex items-center gap-2">
                      <span
                        className={`font-mono font-black text-[11px] px-2 py-1 rounded-lg shrink-0 ${
                          isVideoDone
                            ? "bg-emerald-600 text-white"
                            : hasAlert
                            ? "bg-red-600 text-white animate-pulse"
                            : "bg-amber-500 text-slate-950"
                        }`}
                      >
                        {block.timeSlot}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-black truncate leading-tight text-slate-900">
                          {cleanTitle}
                        </div>
                      </div>
                    </div>

                    {/* CHECKS DUALES INDEPENDIENTES (IG / TT) + CHEVRON */}
                    <div className="flex items-center gap-1 shrink-0">
                      {dual ? (
                        <>
                          {(() => {
                            const igPend = !!(
                              dual.ig.mp4Url &&
                              isVideoQcPending(`${block.mainAction.id}_ig`, dual.ig.qcDefaultPending)
                            );
                            const ttPend = !!(
                              dual.tiktok.mp4Url &&
                              isVideoQcPending(
                                `${block.mainAction.id}_tt`,
                                dual.tiktok.qcDefaultPending
                              )
                            );
                            return (
                              <>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (igPend) {
                                      setShowQcPanel(true);
                                    } else {
                                      toggleTask(`${block.id}_ig`);
                                    }
                                  }}
                                  className={`cursor-pointer touch-manipulation px-1.5 py-1 rounded-lg font-black text-[9.5px] border flex items-center gap-0.5 shadow-2xs transition active:scale-95 ${
                                    igPend
                                      ? "bg-amber-100 border-amber-300 text-amber-900"
                                      : isIgDone
                                      ? "bg-emerald-600 border-emerald-600 text-white"
                                      : "bg-emerald-50 border-emerald-300 text-emerald-800 hover:border-emerald-400"
                                  }`}
                                  title={
                                    igPend
                                      ? "En Control de Calidad"
                                      : isIgDone
                                        ? "Subido · tocar para volver a listo para subir"
                                        : "Listo para subir · tocar para marcar subido"
                                  }
                                >
                                  <span>IG {igPend ? "🔍" : isIgDone ? "✓" : "✅"}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (ttPend) {
                                      setShowQcPanel(true);
                                    } else {
                                      toggleTask(`${block.id}_tt`);
                                    }
                                  }}
                                  className={`cursor-pointer touch-manipulation px-1.5 py-1 rounded-lg font-black text-[9.5px] border flex items-center gap-0.5 shadow-2xs transition active:scale-95 ${
                                    ttPend
                                      ? "bg-amber-100 border-amber-300 text-amber-900"
                                      : isTtDone
                                      ? "bg-emerald-600 border-emerald-600 text-white"
                                      : "bg-emerald-50 border-emerald-300 text-emerald-800 hover:border-emerald-400"
                                  }`}
                                  title={
                                    ttPend
                                      ? "En Control de Calidad"
                                      : isTtDone
                                        ? "Subido · tocar para volver a listo para subir"
                                        : "Listo para subir · tocar para marcar subido"
                                  }
                                >
                                  <span>TT {ttPend ? "🔍" : isTtDone ? "✓" : "✅"}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleTask(`${block.id}_yt`);
                                  }}
                                  className={`cursor-pointer touch-manipulation px-1.5 py-1 rounded-lg font-black text-[9.5px] border flex items-center gap-0.5 shadow-2xs transition active:scale-95 ${
                                    isYtDone
                                      ? "bg-emerald-600 border-emerald-600 text-white"
                                      : "bg-slate-50 border-slate-300 text-slate-700 hover:border-slate-400"
                                  }`}
                                  title={
                                    isYtDone
                                      ? "YouTube Shorts subido · tocar para desmarcar"
                                      : "Marcar YouTube Shorts subido"
                                  }
                                >
                                  <span>YT {isYtDone ? "✓" : "○"}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleTask(`${block.id}_fb`);
                                  }}
                                  className={`cursor-pointer touch-manipulation px-1.5 py-1 rounded-lg font-black text-[9.5px] border flex items-center gap-0.5 shadow-2xs transition active:scale-95 ${
                                    isFbDone
                                      ? "bg-emerald-600 border-emerald-600 text-white"
                                      : "bg-slate-50 border-slate-300 text-slate-700 hover:border-slate-400"
                                  }`}
                                  title={
                                    isFbDone
                                      ? "Facebook Reel subido · tocar para desmarcar"
                                      : "Marcar Facebook Reel subido"
                                  }
                                >
                                  <span>FB {isFbDone ? "✓" : "○"}</span>
                                </button>
                              </>
                            );
                          })()}
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleTask(block.mainAction.id);
                          }}
                          className={`cursor-pointer touch-manipulation px-2.5 py-1.5 rounded-xl font-black text-[10.5px] border flex items-center gap-1 shadow-xs transition active:scale-95 ${
                            isVideoDone
                              ? "bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700"
                              : "bg-white border-slate-300 text-slate-700 hover:border-slate-400"
                          }`}
                        >
                          {isVideoDone ? (
                            <>
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                              <span>En Internet</span>
                            </>
                          ) : (
                            <span>⚪ No en Internet</span>
                          )}
                        </button>
                      )}

                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                          isExpanded ? "rotate-180 text-blue-600" : ""
                        }`}
                      />
                    </div>
                  </div>

                  {/* BARRA DE ACCIÓN DIRECTA: SUBIR (ABRIR FINDER) + COPIAR EN 1 CLIC (IG / TT / FB) */}
                  <div className="px-2.5 py-1.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-1 flex-wrap">
                    <div className="flex items-center gap-1 flex-wrap">
                      {(() => {
                        const igPend = !!(
                          dual?.ig?.mp4Url &&
                          isVideoQcPending(`${block.mainAction.id}_ig`, dual.ig.qcDefaultPending)
                        );
                        const ttPend = !!(
                          dual?.tiktok?.mp4Url &&
                          isVideoQcPending(
                            `${block.mainAction.id}_tt`,
                            dual.tiktok.qcDefaultPending
                          )
                        );
                        const folderTarget =
                          resolveMotorFinderPath(
                            dual?.ig?.finderPath ?? dual?.tiktok?.finderPath ?? block.mainAction.finderPath,
                            dual?.ig?.mp4Url ?? dual?.tiktok?.mp4Url ?? block.mainAction.videoDownloadUrl
                          ) ??
                          `~/Documents/tuprofeindustrial/Publicar/${carpetaDelDia(
                            currentDayData.isoDate
                          )}`;
                        const igReady = !igPend && !isIgDone;
                        const ttReady = !ttPend && !isTtDone;
                        const anyReady = igReady || ttReady;

                        if (dual?.ig && dual?.tiktok) {
                          const igTarget = resolveMotorFinderPath(
                            dual.ig.finderPath,
                            dual.ig.mp4Url
                          );
                          const ttTarget = resolveMotorFinderPath(
                            dual.tiktok.finderPath,
                            dual.tiktok.mp4Url
                          );
                          return (
                            <>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (igPend) {
                                    setShowQcPanel(true);
                                    return;
                                  }
                                  handleOpenFinder(igTarget);
                                }}
                                className={`cursor-pointer touch-manipulation px-2 py-0.5 rounded-lg font-black text-[9.5px] flex items-center gap-1 shadow-2xs active:scale-95 transition ${
                                  igPend
                                    ? "bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950"
                                    : isIgDone
                                      ? "bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 text-emerald-900"
                                      : "bg-emerald-600 hover:bg-emerald-700 text-white"
                                }`}
                                title={
                                  igPend
                                    ? "Aprobar IG en Control de Calidad"
                                    : "Abrir video de Instagram en Finder"
                                }
                              >
                                <span>
                                  {igPend ? "🔍 QC IG" : isIgDone ? "📂 IG ✓" : "📂 Subir IG"}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (ttPend) {
                                    setShowQcPanel(true);
                                    return;
                                  }
                                  handleOpenFinder(ttTarget);
                                }}
                                className={`cursor-pointer touch-manipulation px-2 py-0.5 rounded-lg font-black text-[9.5px] flex items-center gap-1 shadow-2xs active:scale-95 transition ${
                                  ttPend
                                    ? "bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950"
                                    : isTtDone
                                      ? "bg-slate-200 hover:bg-slate-300 border border-slate-300 text-slate-900"
                                      : "bg-slate-900 hover:bg-slate-800 text-white"
                                }`}
                                title={
                                  ttPend
                                    ? "Aprobar TikTok en Control de Calidad"
                                    : "Abrir video de TikTok en Finder"
                                }
                              >
                                <span>
                                  {ttPend ? "🔍 QC TT" : isTtDone ? "📂 TT ✓" : "📂 Subir TT"}
                                </span>
                              </button>
                            </>
                          );
                        }

                        if (!anyReady && (igPend || ttPend)) {
                          return (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowQcPanel(true);
                              }}
                              className="cursor-pointer touch-manipulation px-2 py-0.5 rounded-lg bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 font-black text-[9.5px] flex items-center gap-1 transition"
                              title="Aprobar primero en Control de Calidad"
                            >
                              <span>🔍 En QC</span>
                            </button>
                          );
                        }
                        return (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenFinder(folderTarget);
                            }}
                            className="cursor-pointer touch-manipulation px-2 py-0.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-black text-[9.5px] flex items-center gap-1 shadow-2xs active:scale-95 transition"
                            title="Abrir carpeta/archivo directo en Finder para subir"
                          >
                            <span>📂 Subir</span>
                          </button>
                        );
                      })()}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyPlatformText("instagram", block);
                        }}
                        className="cursor-pointer touch-manipulation px-1.5 py-0.5 rounded-lg bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white font-black text-[9.5px] flex items-center gap-0.5 shadow-2xs hover:opacity-90 active:scale-95 transition"
                        title="Copiar en 1 clic el texto de Instagram"
                      >
                        <span>
                          {copiedKey === `${block.id}_quickcopy_instagram` ? "📸 IG ✓" : "📸 IG"}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyPlatformText("tiktok", block);
                        }}
                        className="cursor-pointer touch-manipulation px-1.5 py-0.5 rounded-lg bg-black text-white font-black text-[9.5px] flex items-center gap-0.5 shadow-2xs hover:bg-slate-800 active:scale-95 transition"
                        title="Copiar en 1 clic el texto de TikTok"
                      >
                        <span>
                          {copiedKey === `${block.id}_quickcopy_tiktok` ? "🎵 TT ✓" : "🎵 TT"}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyPlatformText("youtube", block);
                        }}
                        className="cursor-pointer touch-manipulation px-1.5 py-0.5 rounded-lg bg-red-600 text-white font-black text-[9.5px] flex items-center gap-0.5 shadow-2xs hover:bg-red-700 active:scale-95 transition"
                        title="Copiar en 1 clic título, descripción y tags para YouTube Shorts"
                      >
                        <span>
                          {copiedKey === `${block.id}_quickcopy_youtube` ? "▶️ YT ✓" : "▶️ YT"}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyPlatformText("facebook", block);
                        }}
                        className="cursor-pointer touch-manipulation px-1.5 py-0.5 rounded-lg bg-blue-600 text-white font-black text-[9.5px] flex items-center gap-0.5 shadow-2xs hover:bg-blue-700 active:scale-95 transition"
                        title="Copiar en 1 clic post para Grupos de Facebook"
                      >
                        <span>
                          {copiedKey === `${block.id}_quickcopy_facebook` ? "📘 FB ✓" : "📘 FB"}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyPlatformText("whatsapp", block);
                        }}
                        className="cursor-pointer touch-manipulation px-1.5 py-0.5 rounded-lg bg-[#25D366] text-white font-black text-[9.5px] flex items-center gap-0.5 shadow-2xs hover:bg-[#1ebe5d] active:scale-95 transition"
                        title="Copiar en 1 clic mensaje para Grupos de WhatsApp"
                      >
                        <span>
                          {copiedKey === `${block.id}_quickcopy_whatsapp` ? "💬 WA ✓" : "💬 WA"}
                        </span>
                      </button>
                      {block.mainAction.copies && block.mainAction.copies[2] && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopyPlatformText("pinned", block);
                          }}
                          className="cursor-pointer touch-manipulation px-1.5 py-0.5 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 font-black text-[9.5px] flex items-center gap-0.5 shadow-2xs hover:bg-emerald-100 active:scale-95 transition"
                          title="Copiar en 1 clic el 1er Comentario Fijado"
                        >
                          <span>
                            {copiedKey === `${block.id}_quickcopy_pinned` ? "📌 Pin ✓" : "📌 Pin"}
                          </span>
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {dual?.ig.mp4Url && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            void handleDescargar(dual?.ig.mp4Url);
                          }}
                          className="cursor-pointer touch-manipulation px-1.5 py-0.5 rounded-md bg-slate-900 text-cyan-300 font-mono text-[9px] font-black flex items-center gap-0.5 shadow-2xs"
                          title="Descargar MP4 Instagram (Consola)"
                        >
                          <Download className="w-2.5 h-2.5" /> MP4 IG
                        </button>
                      )}
                      {dual?.tiktok.mp4Url && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            void handleDescargar(dual?.tiktok.mp4Url);
                          }}
                          className="cursor-pointer touch-manipulation px-1.5 py-0.5 rounded-md bg-white border border-slate-400 text-slate-900 font-mono text-[9px] font-black flex items-center gap-0.5 shadow-2xs"
                          title="Descargar MP4 TikTok (Blanco Limpio)"
                        >
                          <Download className="w-2.5 h-2.5" /> MP4 TT
                        </button>
                      )}
                      {!dual && block.mainAction.videoDownloadUrl && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            void handleDescargar(block.mainAction.videoDownloadUrl);
                          }}
                          className="cursor-pointer touch-manipulation px-1.5 py-0.5 rounded-md bg-slate-900 text-white font-mono text-[9px] font-black flex items-center gap-0.5 shadow-2xs hover:bg-slate-800 active:scale-95"
                          title="Descargar Video MP4 vertical"
                        >
                          <Download className="w-2.5 h-2.5" /> MP4
                        </button>
                      )}
                      {block.mainAction.assetPreview && (
                        <a
                          href={assetUrl(block.mainAction.assetPreview.downloadUrl)}
                          download={block.mainAction.assetPreview.name}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="cursor-pointer touch-manipulation px-1.5 py-0.5 rounded-md bg-white border border-slate-300 text-slate-800 font-mono text-[9px] font-bold flex items-center gap-0.5 shadow-2xs hover:bg-slate-50 active:scale-95"
                          title="Descargar Portada HD (IG)"
                        >
                          <Download className="w-2.5 h-2.5" /> {dual?.tiktok.coverUrl ? "Portada IG" : "Portada"}
                        </a>
                      )}
                      {dual?.tiktok.coverUrl && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            void handleDescargar(dual?.tiktok.coverUrl);
                          }}
                          className="cursor-pointer touch-manipulation px-1.5 py-0.5 rounded-md bg-white border border-slate-400 text-slate-900 font-mono text-[9px] font-bold flex items-center gap-0.5 shadow-2xs hover:bg-slate-50 active:scale-95"
                          title="Descargar Portada TikTok"
                        >
                          <Download className="w-2.5 h-2.5" /> Portada TT
                        </button>
                      )}
                      {block.carousel?.sheetUrl && (
                        <a
                          href={assetUrl(block.carousel.sheetUrl)}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="cursor-pointer touch-manipulation px-1.5 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-amber-950 font-mono text-[9px] font-bold flex items-center gap-0.5 shadow-2xs hover:bg-amber-200 active:scale-95"
                          title="Descargar Hoja Completa de Carrusel"
                        >
                          <Download className="w-2.5 h-2.5" /> Carrusel
                        </a>
                      )}
                      {block.stories.length > 0 && block.stories[0]?.url && (
                        <a
                          href={assetUrl(block.stories[0].url)}
                          download={block.stories[0].downloadName}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="cursor-pointer touch-manipulation px-1.5 py-0.5 rounded-md bg-purple-100 border border-purple-300 text-purple-950 font-mono text-[9px] font-bold flex items-center gap-0.5 shadow-2xs hover:bg-purple-200 active:scale-95"
                          title="Descargar Historia 9:16"
                        >
                          <Download className="w-2.5 h-2.5" /> Story
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedBlockId(isExpanded ? null : block.id);
                        }}
                        className="cursor-pointer touch-manipulation px-1.5 py-0.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono text-[9px] font-bold flex items-center gap-0.5"
                      >
                        {isExpanded ? "Ocultar" : "Detalle Dual"}
                      </button>
                    </div>
                  </div>

                  {/* CONTENIDO DESPLEGADO: TABLERO DUAL (IG CONSOLA vs TIKTOK BLANCO) + CHECKLIST */}
                  {isExpanded && (() => {
                    const subproductsList = [
                      ...(dual
                        ? [
                            {
                              id: `${block.id}_ig`,
                              time: times.video,
                              name: "1A. Video IG / FB (Consola Profunda)",
                              detail: `${dual.ig.theme} · ${dual.ig.durationTarget}`,
                              isDone: isIgDone,
                              action: (
                                <div className="flex items-center gap-1 shrink-0">
                                  {dual.ig.mp4Url && (
                                    <button
                                      type="button"
                                      onClick={() => void handleDescargar(dual.ig.mp4Url)}
                                      className="px-1.5 py-0.5 rounded bg-slate-900 text-cyan-300 font-mono text-[9px] font-black flex items-center gap-0.5"
                                    >
                                      <Download className="w-2.5 h-2.5" /> MP4 IG
                                    </button>
                                  )}
                                  <a
                                    href="https://www.instagram.com/create/select/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => handleLaunchSocialUpload("instagram", block)}
                                    className="px-1.5 py-0.5 rounded bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white font-mono text-[9px] font-black shadow-xs"
                                  >
                                    IG
                                  </a>
                                  <a
                                    href="https://www.facebook.com/people/Tuprofeindustrial/61596403543170/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => handleLaunchSocialUpload("facebook", block)}
                                    className="px-1.5 py-0.5 rounded bg-blue-600 text-white font-mono text-[9px] font-black shadow-xs"
                                  >
                                    FB
                                  </a>
                                </div>
                              ),
                            },
                            {
                              id: `${block.id}_tt`,
                              time: times.tiktokVideo,
                              name: `1B. Video TikTok (${times.tiktokVideo} · Blanco Limpio)`,
                              detail: `${dual.tiktok.theme} · ${dual.tiktok.durationTarget}`,
                              isDone: isTtDone,
                              action: (
                                <div className="flex items-center gap-1 shrink-0">
                                  {dual.tiktok.mp4Url && (
                                    <button
                                      type="button"
                                      onClick={() => void handleDescargar(dual.tiktok.mp4Url)}
                                      className="px-1.5 py-0.5 rounded bg-white border border-slate-400 text-slate-900 font-mono text-[9px] font-black flex items-center gap-0.5"
                                    >
                                      <Download className="w-2.5 h-2.5" /> MP4 TT
                                    </button>
                                  )}
                                  {dual.tiktok.coverUrl && (
                                    <button
                                      type="button"
                                      onClick={() => void handleDescargar(dual.tiktok.coverUrl)}
                                      className="px-1.5 py-0.5 rounded bg-white border border-slate-400 text-slate-900 font-mono text-[9px] font-bold flex items-center gap-0.5"
                                      title="Descargar Portada TikTok"
                                    >
                                      <Download className="w-2.5 h-2.5" /> Portada TT
                                    </button>
                                  )}
                                  <a
                                    href="https://www.tiktok.com/upload"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => handleLaunchSocialUpload("tiktok", block)}
                                    className="px-1.5 py-0.5 rounded bg-black text-white font-mono text-[9px] font-black shadow-xs"
                                  >
                                    TT
                                  </a>
                                </div>
                              ),
                            },
                          ]
                        : [
                            {
                              id: block.mainAction.id,
                              time: times.video,
                              name: "1. Video Master (Reels / TikTok)",
                              detail: "Vertical 9:16 con audio calibrado",
                              isDone: !!completedMap[block.mainAction.id],
                              action: (
                                <div className="flex items-center gap-1 shrink-0">
                                  {block.mainAction.videoDownloadUrl && (
                                    <button
                                      type="button"
                                      onClick={() => void handleDescargar(block.mainAction.videoDownloadUrl)}
                                      className="px-1.5 py-0.5 rounded bg-slate-900 text-white font-mono text-[9.5px] font-black flex items-center gap-0.5 shadow-xs"
                                    >
                                      <Download className="w-2.5 h-2.5" /> MP4
                                    </button>
                                  )}
                                </div>
                              ),
                            },
                          ]),
                      ...(block.mainAction.assetPreview
                        ? [
                            {
                              id: `${block.id}_cover`,
                              time: times.cover,
                              name: "2. Portada Oficial HD",
                              detail: "1080×1920 calibrada para Feed",
                              isDone: !!completedMap[`${block.id}_cover`],
                              action: (
                                <a
                                  href={assetUrl(block.mainAction.assetPreview.downloadUrl)}
                                  download={block.mainAction.assetPreview.name}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 font-mono text-[9.5px] font-bold flex items-center gap-0.5 shadow-xs"
                                >
                                  <Download className="w-2.5 h-2.5" /> Bajar
                                </a>
                              ),
                            },
                          ]
                        : []),
                      ...(block.carousel
                        ? [
                            {
                              id: `${block.id}_carousel`,
                              time: times.carousel,
                              name: `3. Carrusel Educativo (${block.carousel.slides.length} láminas)`,
                              detail: "Secuencia didáctica paso a paso (IG/FB)",
                              isDone: !!completedMap[`${block.id}_carousel`],
                              action: (
                                <div className="flex items-center gap-1 shrink-0">
                                  {block.carousel.sheetUrl && (
                                    <a
                                      href={assetUrl(block.carousel.sheetUrl)}
                                      download
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="px-1.5 py-0.5 rounded bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 font-mono text-[9.5px] font-bold flex items-center gap-0.5 shadow-xs"
                                    >
                                      <Download className="w-2.5 h-2.5" /> Hoja
                                    </a>
                                  )}
                                  <a
                                    href="https://www.instagram.com/create/select/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => handleLaunchSocialUpload("instagram", block)}
                                    className="px-1.5 py-0.5 rounded bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white font-mono text-[9px] font-black shadow-xs"
                                  >
                                    IG
                                  </a>
                                  <a
                                    href="https://www.facebook.com/people/Tuprofeindustrial/61596403543170/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => handleLaunchSocialUpload("facebook", block)}
                                    className="px-1.5 py-0.5 rounded bg-blue-600 text-white font-mono text-[9px] font-black shadow-xs"
                                  >
                                    FB
                                  </a>
                                </div>
                              ),
                            },
                          ]
                        : []),
                      ...(block.stories.length > 0
                        ? [
                            {
                              id: `${block.id}_stories`,
                              time: times.stories,
                              name: `4. Stories de Apoyo (${block.stories.length} láminas)`,
                              detail: "Encuesta y reto 9:16",
                              isDone: !!completedMap[`${block.id}_stories`],
                              action: (
                                <div className="flex items-center gap-1 shrink-0">
                                  <a
                                    href={assetUrl(block.stories[0]?.url)}
                                    download={block.stories[0]?.downloadName}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-1.5 py-0.5 rounded bg-purple-100 hover:bg-purple-200 text-purple-900 border border-purple-300 font-mono text-[9.5px] font-bold flex items-center gap-0.5 shadow-xs"
                                  >
                                    <Download className="w-2.5 h-2.5" /> Bajar
                                  </a>
                                </div>
                              ),
                            },
                          ]
                        : []),
                      ...(igCopyObj
                        ? [
                            {
                              id: `${block.id}_copy`,
                              time: times.copy,
                              name: "5A. Copy Largo Instagram / Facebook",
                              detail: igCopyObj.text.slice(0, 38) + "...",
                              isDone: !!completedMap[`${block.id}_copy`],
                              action: (
                                <button
                                  type="button"
                                  onClick={() => handleCopy(igCopyObj.key, igCopyObj.text)}
                                  className="px-2 py-0.5 rounded bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-mono text-[9.5px] font-black"
                                >
                                  {copiedKey === igCopyObj.key ? "¡COPIADO!" : "COPIAR IG"}
                                </button>
                              ),
                            },
                          ]
                        : []),
                      ...(tkCopyObj
                        ? [
                            {
                              id: `${block.id}_copy_tk`,
                              time: times.copy,
                              name: "5B. Copy Corto TikTok (Sin links/WA)",
                              detail: tkCopyObj.text.slice(0, 38) + "...",
                              isDone: !!completedMap[`${block.id}_copy_tk`],
                              action: (
                                <button
                                  type="button"
                                  onClick={() => handleCopy(tkCopyObj.key, tkCopyObj.text)}
                                  className="px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-white font-mono text-[9.5px] font-black"
                                >
                                  {copiedKey === tkCopyObj.key ? "¡COPIADO!" : "COPIAR TT"}
                                </button>
                              ),
                            },
                          ]
                        : []),
                      ...(block.mainAction.copies && block.mainAction.copies.length > 2
                        ? [
                            {
                              id: `${block.id}_comment`,
                              time: times.comment,
                              name: "6. Primer Comentario Fijado (DM Tutorías)",
                              detail: "Captación Tutorías personalizadas",
                              isDone: !!completedMap[`${block.id}_comment`],
                              action: (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleCopy(
                                      block.mainAction.copies![2].key,
                                      block.mainAction.copies![2].text
                                    )
                                  }
                                  className="px-2 py-0.5 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-mono text-[9.5px] font-black"
                                >
                                  {copiedKey === block.mainAction.copies[2].key
                                    ? "¡COPIADO!"
                                    : "COPIAR"}
                                </button>
                              ),
                            },
                          ]
                        : []),
                      ...(block.associatedActions.length > 0
                        ? [
                            {
                              id: `${block.id}_wa`,
                              time: times.wa,
                              name: "7. Difusión en Grupos WhatsApp",
                              detail: "Avisar en grupos de alumnos",
                              isDone: !!completedMap[`${block.id}_wa`],
                              action: block.associatedActions[0]?.copies?.[0]?.waShare ? (
                                <a
                                  href={`https://wa.me/?text=${encodeURIComponent(
                                    block.associatedActions[0].copies[0].text
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-2 py-0.5 rounded bg-[#25D366] text-white font-mono text-[9.5px] font-black shadow-xs"
                                >
                                  WA
                                </a>
                              ) : null,
                            },
                          ]
                        : []),
                    ];

                    const igQcKey = `${block.mainAction.id}_ig`;
                    const ttQcKey = `${block.mainAction.id}_tt`;
                    const igInQc = !!(dual?.ig?.mp4Url && isVideoQcPending(igQcKey, dual.ig.qcDefaultPending));
                    const ttInQc = !!(
                      dual?.tiktok?.mp4Url && isVideoQcPending(ttQcKey, dual.tiktok.qcDefaultPending)
                    );

                    return (
                      <div className="p-3 bg-slate-50 border-t border-slate-200 space-y-3 text-xs animate-in fade-in duration-200">
                        {/* 1. REPRODUCTORES DUALES + FINDER + CASILLA DE CORRECCIONES */}
                        {dual ? (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {/* CARRIL A: INSTAGRAM CONSOLA */}
                            <div className="rounded-xl bg-slate-950 text-white p-2.5 border border-slate-800 flex flex-col justify-between gap-2 shadow-xs">
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between gap-1">
                                  <span className="text-[10px] font-black text-pink-400 uppercase tracking-tight">
                                    📸 IG / FB Consola
                                  </span>
                                  <span className="text-[8.5px] font-mono bg-cyan-500/20 text-cyan-300 px-1.5 py-0.5 rounded border border-cyan-500/30">
                                    {dual.ig.durationTarget.split("·")[0].trim()}
                                  </span>
                                </div>

                                {dual.ig.mp4Url ? (
                                  <video
                                    controls
                                    playsInline
                                    preload="metadata"
                                    poster={assetUrl(dual.ig.coverUrl)}
                                    src={assetUrl(dual.ig.mp4Url)}
                                    className="w-full max-h-60 rounded-lg bg-black object-contain border border-slate-800"
                                  />
                                ) : (
                                  <div className="text-[9.5px] font-mono text-amber-300 text-center py-6 bg-slate-900 rounded-lg border border-slate-800">
                                    ⏳ Render a pedido
                                  </div>
                                )}
                              </div>

                              <div className="space-y-1.5 pt-1 border-t border-slate-800">
                                {(dual.ig.mp4Url || dual.ig.coverUrl) && (
                                  <div className={`grid ${dual.ig.coverUrl ? "grid-cols-3" : "grid-cols-2"} gap-1`}>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleOpenFinder(
                                          resolveMotorFinderPath(dual.ig?.finderPath, dual.ig?.mp4Url)
                                        )
                                      }
                                      className="cursor-pointer py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 font-black text-[10px] flex items-center justify-center gap-1"
                                    >
                                      <span>📂 Finder</span>
                                    </button>
                                    {dual.ig.mp4Url && (
                                      <button
                                        type="button"
                                        onClick={() => void handleDescargar(dual.ig?.mp4Url)}
                                        className="py-1 rounded-lg bg-cyan-500 text-slate-950 font-black text-[10px] flex items-center justify-center gap-1"
                                      >
                                        <Download className="w-3 h-3" /> MP4
                                      </button>
                                    )}
                                    {dual.ig.coverUrl && (
                                      <button
                                        type="button"
                                        onClick={() => void handleDescargar(dual.ig?.coverUrl)}
                                        className="py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-black text-[10px] flex items-center justify-center gap-1"
                                        title="Descargar Portada IG"
                                      >
                                        <Download className="w-3 h-3" /> Portada
                                      </button>
                                    )}
                                  </div>
                                )}

                                {dual.ig.mp4Url && (
                                  <div className="space-y-1">
                                    <textarea
                                      rows={2}
                                      value={qcNotesMap[igQcKey] ?? ""}
                                      onChange={(e) => updateQcNote(igQcKey, e.target.value)}
                                      placeholder="Comentarios o correcciones de IG..."
                                      className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2 py-1 text-[10px] text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400 resize-y"
                                    />
                                    <div className="flex items-center gap-1">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleCopyQcNote(
                                            igQcKey,
                                            `${cleanTitle} (IG)`,
                                            dual.ig.finderPath
                                          )
                                        }
                                        className="cursor-pointer flex-1 py-1 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 border border-amber-400/40 text-amber-200 font-black text-[9.5px] flex items-center justify-center gap-1"
                                      >
                                        <Copy className="w-2.5 h-2.5" />
                                        <span>
                                          {copiedKey === `qcnote_${igQcKey}`
                                            ? "Copiado ✓"
                                            : "Copiar corrección"}
                                        </span>
                                      </button>
                                      {igInQc ? (
                                        <button
                                          type="button"
                                          onClick={() => setVideoQcState(igQcKey, "approved")}
                                          className="cursor-pointer flex-1 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-[9.5px]"
                                        >
                                          ✅ Listo para subir
                                        </button>
                                      ) : (
                                        <button
                                          type="button"
                                          onClick={() => toggleTask(`${block.id}_ig`)}
                                          className={`cursor-pointer flex-1 py-1 rounded-lg font-black text-[9.5px] transition ${
                                            isIgDone
                                              ? "bg-emerald-600 text-white"
                                              : "bg-slate-800 hover:bg-slate-700 text-slate-200"
                                          }`}
                                        >
                                          {isIgDone ? "✓ Subido IG" : "Marcar subido"}
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* CARRIL B: TIKTOK BLANCO LIMPIO */}
                            <div className="rounded-xl bg-white text-slate-900 p-2.5 border border-slate-300 flex flex-col justify-between gap-2 shadow-xs">
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between gap-1">
                                  <span className="text-[10px] font-black text-slate-900 uppercase tracking-tight">
                                    🎵 TikTok Blanco
                                  </span>
                                  <span className="text-[8.5px] font-mono bg-slate-900 text-amber-300 px-1.5 py-0.5 rounded">
                                    {dual.tiktok.durationTarget.split("·")[0].trim()}
                                  </span>
                                </div>

                                {dual.tiktok.mp4Url ? (
                                  <video
                                    controls
                                    playsInline
                                    preload="metadata"
                                    poster={assetUrl(dual.tiktok.coverUrl)}
                                    src={assetUrl(dual.tiktok.mp4Url)}
                                    className="w-full max-h-60 rounded-lg bg-slate-100 object-contain border border-slate-200"
                                  />
                                ) : (
                                  <div className="text-[9.5px] font-mono text-slate-600 text-center py-6 bg-slate-100 rounded-lg border border-slate-200">
                                    ⏳ Render a pedido
                                  </div>
                                )}
                              </div>

                              <div className="space-y-1.5 pt-1 border-t border-slate-200">
                                {(dual.tiktok.mp4Url || dual.tiktok.coverUrl) && (
                                  <div className={`grid ${dual.tiktok.coverUrl ? "grid-cols-3" : "grid-cols-2"} gap-1`}>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleOpenFinder(
                                          resolveMotorFinderPath(
                                            dual.tiktok?.finderPath,
                                            dual.tiktok?.mp4Url
                                          )
                                        )
                                      }
                                      className="cursor-pointer py-1 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-black text-[10px] flex items-center justify-center gap-1"
                                    >
                                      <span>📂 Finder</span>
                                    </button>
                                    {dual.tiktok.mp4Url && (
                                      <button
                                        type="button"
                                        onClick={() => void handleDescargar(dual.tiktok?.mp4Url)}
                                        className="py-1 rounded-lg bg-slate-900 text-white font-black text-[10px] flex items-center justify-center gap-1"
                                      >
                                        <Download className="w-3 h-3" /> MP4
                                      </button>
                                    )}
                                    {dual.tiktok.coverUrl && (
                                      <button
                                        type="button"
                                        onClick={() => void handleDescargar(dual.tiktok?.coverUrl)}
                                        className="py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-400 text-slate-900 font-black text-[10px] flex items-center justify-center gap-1"
                                        title="Descargar Portada TikTok"
                                      >
                                        <Download className="w-3 h-3" /> Portada
                                      </button>
                                    )}
                                  </div>
                                )}

                                {dual.tiktok.mp4Url && (
                                  <div className="space-y-1">
                                    <textarea
                                      rows={2}
                                      value={qcNotesMap[ttQcKey] ?? ""}
                                      onChange={(e) => updateQcNote(ttQcKey, e.target.value)}
                                      placeholder="Comentarios o correcciones de TikTok..."
                                      className="w-full rounded-lg bg-slate-50 border border-slate-300 px-2 py-1 text-[10px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 resize-y"
                                    />
                                    <div className="flex items-center gap-1">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleCopyQcNote(
                                            ttQcKey,
                                            `${cleanTitle} (TikTok)`,
                                            dual.tiktok.finderPath
                                          )
                                        }
                                        className="cursor-pointer flex-1 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 font-black text-[9.5px] flex items-center justify-center gap-1"
                                      >
                                        <Copy className="w-2.5 h-2.5" />
                                        <span>
                                          {copiedKey === `qcnote_${ttQcKey}`
                                            ? "Copiado ✓"
                                            : "Copiar corrección"}
                                        </span>
                                      </button>
                                      {ttInQc ? (
                                        <button
                                          type="button"
                                          onClick={() => setVideoQcState(ttQcKey, "approved")}
                                          className="cursor-pointer flex-1 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-black text-[9.5px]"
                                        >
                                          ✅ Listo para subir
                                        </button>
                                      ) : (
                                        <button
                                          type="button"
                                          onClick={() => toggleTask(`${block.id}_tt`)}
                                          className={`cursor-pointer flex-1 py-1 rounded-lg font-black text-[9.5px] border transition ${
                                            isTtDone
                                              ? "bg-emerald-600 border-emerald-600 text-white"
                                              : "bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800"
                                          }`}
                                        >
                                          {isTtDone ? "✓ Subido TT" : "Marcar subido"}
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="bg-black rounded-xl overflow-hidden shadow-xs relative">
                            {block.mainAction.videoDownloadUrl ? (
                              <video
                                controls
                                playsInline
                                preload="metadata"
                                src={assetUrl(block.mainAction.videoDownloadUrl)}
                                className="w-full max-h-52 object-contain bg-black"
                              />
                            ) : (
                              <div className="p-4 text-center text-slate-300 text-xs font-medium">
                                ⏳ Pendiente de renderizar (tú decides cuándo crear el video)
                              </div>
                            )}
                          </div>
                        )}

                        {/* 2. FILA COMPACTA DE COPIES Y COMPLEMENTOS */}
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          {igCopyObj && (
                            <button
                              type="button"
                              onClick={() => handleCopy(igCopyObj.key, igCopyObj.text)}
                              className="cursor-pointer px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-black text-[10px] flex items-center gap-1"
                            >
                              <Copy className="w-3 h-3" />
                              <span>{copiedKey === igCopyObj.key ? "IG ✓" : "Copy IG"}</span>
                            </button>
                          )}
                          {tkCopyObj && (
                            <button
                              type="button"
                              onClick={() => handleCopy(tkCopyObj.key, tkCopyObj.text)}
                              className="cursor-pointer px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-black text-[10px] flex items-center gap-1"
                            >
                              <Copy className="w-3 h-3" />
                              <span>{copiedKey === tkCopyObj.key ? "TT ✓" : "Copy TT"}</span>
                            </button>
                          )}
                          {block.mainAction.copies && block.mainAction.copies[2] && (
                            <button
                              type="button"
                              onClick={() =>
                                handleCopy(
                                  block.mainAction.copies![2].key,
                                  block.mainAction.copies![2].text
                                )
                              }
                              className="cursor-pointer px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 font-black text-[10px] flex items-center gap-1"
                            >
                              <Copy className="w-3 h-3" />
                              <span>
                                {copiedKey === block.mainAction.copies[2].key
                                  ? "Fijado ✓"
                                  : "1er Comentario"}
                              </span>
                            </button>
                          )}
                          {block.mainAction.assetPreview && (
                            <a
                              href={assetUrl(block.mainAction.assetPreview.downloadUrl)}
                              download={block.mainAction.assetPreview.name}
                              className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 font-black text-[10px] flex items-center gap-1"
                            >
                              <Download className="w-3 h-3" /> Portada
                            </a>
                          )}
                          {block.carousel?.sheetUrl && (
                            <a
                              href={assetUrl(block.carousel.sheetUrl)}
                              download
                              className="px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 font-black text-[10px] flex items-center gap-1"
                            >
                              <Download className="w-3 h-3" /> Carrusel
                            </a>
                          )}
                          {block.stories.map((st, idx) => (
                            <a
                              key={st.id}
                              href={assetUrl(st.url)}
                              download={st.downloadName}
                              className="px-2.5 py-1.5 rounded-lg bg-purple-50 border border-purple-200 text-purple-900 font-black text-[10px] flex items-center gap-1"
                            >
                              <Download className="w-3 h-3" /> Story {idx + 1}
                            </a>
                          ))}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        /* 4. VISTA SEMANAL: OBJETIVO + LISTADO COMPLETO DE VIDEOS PLANIFICADOS */
        <section className="space-y-2">
          {(() => {
            const MOLDE_ETIQUETA: Record<string, string> = {
              mito_realidad: "Mito",
              tres_errores: "3 errores",
              pov: "Paso a paso",
              reto: "Reto",
              nadie_te_enseno: "¿Sabías que?",
              dato_nocturno: "Dato nocturno",
            };

            const resolverGanchoYCta = (ref: string, redKey: "ig" | "tiktok") => {
              let raw = "";
              if (ref.startsWith("backup:")) {
                const bid = ref.slice(7);
                const b = backupVideos.find((x) => x.id === bid);
                raw = b?.copyText || b?.note || "";
              } else {
                const m = ref.match(/^accion:([^#]+)#/);
                const aid = m?.[1];
                if (aid) {
                  for (const day of Object.values(daysData)) {
                    const act = day.actions.find((a) => a.id === aid);
                    if (act) {
                      const copyObj =
                        act.copies?.find((c) =>
                          redKey === "tiktok"
                            ? c.label.toLowerCase().includes("tiktok")
                            : c.label.toLowerCase().includes("ig") || c.label.toLowerCase().includes("reel")
                        ) ?? act.copies?.[0];
                      raw = copyObj?.text || act.detail || "";
                      break;
                    }
                  }
                }
              }
              const lineas = raw
                .split(/\r?\n/)
                .map((l) => l.trim())
                .filter((l) => l && !l.startsWith("#"));
              const gancho = lineas[0] || "Sin gancho definido en copy";
              const cta =
                lineas.find((l) =>
                  /comenta|guarda|escr[ií]b|dm|sígu|sigu|whatsapp|revisa|link/i.test(l)
                ) ||
                (lineas.length > 1 ? lineas[lineas.length - 1] : "Pendiente agregar CTA en copy");
              return { gancho, cta, copyText: raw, actionId: ref.match(/^accion:([^#]+)#/)?.[1] ?? "" };
            };

            const completedByDayMap = Object.fromEntries(
              dias.map((d) => {
                const dk = d.key as DayKey;
                if (dk === selectedDay) return [dk, completedMap];
                try {
                  const base = JSON.stringify(syncedData.completedBaseline[dk] ?? {});
                  return [dk, JSON.parse(getDayStorageSnapshot(dk, base)) as Record<string, boolean>];
                } catch {
                  return [dk, {} as Record<string, boolean>];
                }
              })
            ) as Record<string, Record<string, boolean>>;

            const listaVideos = bloquesParejas.flatMap((b) =>
              b.tarjetas.map((t) => {
                const { gancho, cta, copyText, actionId } = resolverGanchoYCta(t.ref, t.redKey);
                const hora = t.redKey === "ig" ? b.horaIg : b.horaTt;
                const doneKey = actionId ? `${actionId}_${t.redKey === "ig" ? "ig" : "tt"}` : "";
                const dayMatch = dias.find((d) => d.isoDate === b.isoFecha);
                const dayKey = (dayMatch?.key ?? null) as DayKey | null;
                const subido = Boolean(
                  doneKey && (dayKey ? completedByDayMap[dayKey]?.[doneKey] : completedMap[doneKey])
                );
                const aprobado = parejaRevisada(t.qcKey);
                return {
                  bloque: b,
                  tarjeta: t,
                  dayKey,
                  hora,
                  doneKey,
                  subido,
                  aprobado,
                  moldeLabel: MOLDE_ETIQUETA[b.molde] ?? b.molde,
                  gancho,
                  cta,
                  copyText,
                };
              })
            );

            const totalVideos = listaVideos.length;
            const totalSubidos = listaVideos.filter((v) => v.subido).length;
            const totalAprobados = listaVideos.filter((v) => v.aprobado).length;
            const pctSubidos = totalVideos ? Math.round((totalSubidos / totalVideos) * 100) : 0;
            const pctAprobados = totalVideos ? Math.round((totalAprobados / totalVideos) * 100) : 0;

            const filtrados = listaVideos.filter((v) => {
              if (weeklyFilter === "hoy") return v.bloque.isoFecha === santiagoNow.isoDate;
              if (weeklyFilter === "pendientes") return !v.subido;
              if (weeklyFilter === "ig") return v.tarjeta.redKey === "ig";
              if (weeklyFilter === "tiktok") return v.tarjeta.redKey === "tiktok";
              return true;
            });

            // Agrupar cronológicamente por día y ordenar por hora (12:30 -> 18:30 -> 21:00)
            const gruposPorDia: Array<{
              isoFecha: string;
              dia: string;
              dayKey: DayKey | null;
              items: typeof filtrados;
            }> = [];
            for (const item of filtrados) {
              let g = gruposPorDia.find((x) => x.isoFecha === item.bloque.isoFecha);
              if (!g) {
                g = {
                  isoFecha: item.bloque.isoFecha,
                  dia: item.bloque.dia,
                  dayKey: item.dayKey,
                  items: [],
                };
                gruposPorDia.push(g);
              }
              g.items.push(item);
            }
            for (const g of gruposPorDia) {
              g.items.sort((a, b) => a.hora.localeCompare(b.hora));
            }

            const filtros: Array<{ key: typeof weeklyFilter; label: string; count: number }> = [
              { key: "all", label: "Todos", count: totalVideos },
              { key: "hoy", label: "Hoy", count: listaVideos.filter((v) => v.bloque.isoFecha === santiagoNow.isoDate).length },
              { key: "pendientes", label: "Por subir", count: totalVideos - totalSubidos },
              { key: "ig", label: "IG", count: listaVideos.filter((v) => v.tarjeta.redKey === "ig").length },
              { key: "tiktok", label: "TikTok", count: listaVideos.filter((v) => v.tarjeta.redKey === "tiktok").length },
            ];

            return (
              <>
                {/* 1. Resumen semanal conectado al Plan Diario (Aprobados + Subidos) */}
                <div className="rounded-xl border border-blue-200 bg-blue-50/80 px-2.5 py-2 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-black text-blue-950 truncate">
                      🎯 Semana ({rangoLargo(dias)})
                    </span>
                    <div className="flex items-center gap-2 shrink-0 text-[10px] font-mono font-black">
                      <span className="text-blue-800">✅ {totalAprobados}/{totalVideos} pasa</span>
                      <span className="text-emerald-700">🟢 {totalSubidos}/{totalVideos} subidos</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="h-1.5 rounded-full bg-blue-100 overflow-hidden" title="Videos aprobados (Pasa)">
                      <div className="h-full bg-blue-600 transition-all" style={{ width: `${pctAprobados}%` }} />
                    </div>
                    <div className="h-1.5 rounded-full bg-emerald-100 overflow-hidden" title="Videos publicados en redes">
                      <div className="h-full bg-emerald-500 transition-all" style={{ width: `${pctSubidos}%` }} />
                    </div>
                  </div>
                  <p className="text-[10px] font-semibold text-blue-900/90 leading-snug">
                    Objetivo de la semana: 2 piezas por día (12:30 / 18:30 TikTok · 21:00 IG) conectadas al Plan Diario.
                  </p>
                </div>

                {/* 2. Filtros rápidos */}
                <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
                  {filtros.map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setWeeklyFilter(f.key)}
                      className={`cursor-pointer touch-manipulation shrink-0 px-2.5 py-1 rounded-full text-[10px] font-black border transition ${
                        weeklyFilter === f.key
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {f.label} ({f.count})
                    </button>
                  ))}
                </div>

                {/* 3. Tablero semanal agrupado por día con salto directo a Operación del Día */}
                <div className="space-y-3">
                  {gruposPorDia.length === 0 && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-center text-xs font-bold text-emerald-800">
                      🎉 No hay videos pendientes en este filtro.
                    </div>
                  )}
                  {gruposPorDia.map((grupo) => {
                    const isHoy = grupo.isoFecha === santiagoNow.isoDate;
                    const diaSubidos = grupo.items.filter((x) => x.subido).length;
                    return (
                      <div
                        key={grupo.isoFecha}
                        className={`rounded-xl border overflow-hidden ${
                          isHoy ? "border-blue-400 bg-blue-50/30" : "border-slate-200 bg-white"
                        }`}
                      >
                        {/* Cabecera del día */}
                        <div
                          className={`flex items-center justify-between gap-2 px-2.5 py-1.5 border-b ${
                            isHoy ? "bg-blue-600 text-white border-blue-600" : "bg-slate-900 text-white border-slate-800"
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-[11px] font-black truncate">
                              {isHoy ? `HOY · ${grupo.dia}` : grupo.dia}
                            </span>
                            <span className="text-[10px] font-mono opacity-85">
                              {diaSubidos}/{grupo.items.length} subidos
                            </span>
                          </div>
                          {grupo.dayKey && (
                            <button
                              type="button"
                              onClick={() => {
                                setDayOverride(grupo.dayKey);
                                setViewMode("diario");
                              }}
                              className="cursor-pointer touch-manipulation shrink-0 px-2 py-0.5 rounded bg-white/15 hover:bg-white/25 text-white text-[10px] font-black"
                            >
                              Ir al día →
                            </button>
                          )}
                        </div>

                        {/* Filas compactas del día */}
                        <div className="divide-y divide-slate-100">
                          {grupo.items.map(({ bloque, tarjeta, hora, doneKey, subido, aprobado, moldeLabel, gancho, cta, copyText }) => {
                            const redBadge = tarjeta.redKey === "ig" ? "📸 IG" : "🎵 TT";
                            return (
                              <div key={`list-${tarjeta.qcKey}`} className="p-2.5 space-y-1.5">
                                <div className="flex items-start justify-between gap-2">
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-1 flex-wrap text-[9.5px]">
                                      <span className="font-mono font-black px-1.5 py-0.5 rounded bg-slate-100 text-slate-900 border border-slate-200">
                                        {hora}
                                      </span>
                                      <span
                                        className={`font-black px-1.5 py-0.5 rounded ${
                                          tarjeta.redKey === "ig"
                                            ? "bg-slate-900 text-cyan-300"
                                            : "bg-slate-100 text-slate-900 border border-slate-300"
                                        }`}
                                      >
                                        {redBadge}
                                      </span>
                                      <span className="font-bold px-1.5 py-0.5 rounded bg-violet-100 text-violet-900 uppercase">
                                        {moldeLabel}
                                      </span>
                                      <span className="font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-900">
                                        {ROL_PIEZA_ETIQUETA[bloque.rol]}
                                      </span>
                                    </div>
                                    <div className="mt-1 text-xs font-black text-slate-900 leading-snug">
                                      {tarjeta.titulo}
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-1 shrink-0">
                                    {doneKey && (
                                      <button
                                        type="button"
                                        onClick={() => toggleTask(doneKey, grupo.dayKey ?? selectedDay)}
                                        className={`cursor-pointer touch-manipulation px-2 py-1 rounded-lg text-[10px] font-black transition active:scale-95 ${
                                          subido
                                            ? "bg-emerald-600 text-white"
                                            : "bg-slate-100 text-slate-700 border border-slate-300"
                                        }`}
                                        title="Marcar como subido (sincronizado con Operación del Día)"
                                      >
                                        {subido ? "🟢 Subido" : "Subir"}
                                      </button>
                                    )}
                                    <button
                                      type="button"
                                      disabled={tarjeta.pendiente}
                                      onClick={() =>
                                        setVideoQcState(tarjeta.qcKey, aprobado ? "pending" : "approved")
                                      }
                                      className={`cursor-pointer touch-manipulation px-2 py-1 rounded-lg text-[10px] font-black transition active:scale-95 disabled:opacity-50 ${
                                        tarjeta.pendiente
                                          ? "bg-amber-100 text-amber-800"
                                          : aprobado
                                            ? "bg-blue-600 text-white"
                                            : "bg-slate-100 text-slate-700 border border-slate-300"
                                      }`}
                                    >
                                      {tarjeta.pendiente ? "⏳" : aprobado ? "✅ Pasa" : "Pasa"}
                                    </button>
                                  </div>
                                </div>

                                {/* Acciones directas en línea: Ver, MP4, Portada, Copy */}
                                {!tarjeta.pendiente && (
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setQuickView({
                                          qcKey: tarjeta.qcKey,
                                          titulo: `${bloque.dia} · ${hora} · ${tarjeta.red}`,
                                          red: tarjeta.red,
                                          mp4Url: tarjeta.mp4Url,
                                          portadaUrl: tarjeta.portadaUrl,
                                          finderPath: tarjeta.finderPath,
                                        })
                                      }
                                      className="cursor-pointer touch-manipulation px-2 py-1 rounded-md bg-slate-900 text-white text-[9.5px] font-black"
                                    >
                                      ▶ Ver
                                    </button>
                                    {tarjeta.mp4Url && (
                                      <button
                                        type="button"
                                        onClick={() => void handleDescargar(tarjeta.mp4Url)}
                                        className="cursor-pointer touch-manipulation px-2 py-1 rounded-md bg-slate-100 border border-slate-300 text-slate-900 text-[9.5px] font-black flex items-center gap-0.5"
                                      >
                                        <Download className="w-2.5 h-2.5" /> MP4
                                      </button>
                                    )}
                                    {tarjeta.portadaUrl && (
                                      <button
                                        type="button"
                                        onClick={() => void handleDescargar(tarjeta.portadaUrl)}
                                        className="cursor-pointer touch-manipulation px-2 py-1 rounded-md bg-white border border-slate-300 text-slate-800 text-[9.5px] font-bold flex items-center gap-0.5"
                                      >
                                        <Download className="w-2.5 h-2.5" /> Portada
                                      </button>
                                    )}
                                    {copyText && (
                                      <button
                                        type="button"
                                        onClick={() => handleCopy(`sem_copy_${tarjeta.qcKey}`, copyText)}
                                        className="cursor-pointer touch-manipulation px-2 py-1 rounded-md bg-slate-100 border border-slate-300 text-slate-800 text-[9.5px] font-bold"
                                      >
                                        {copiedKey === `sem_copy_${tarjeta.qcKey}` ? "Copy ✓" : "📋 Copy"}
                                      </button>
                                    )}
                                  </div>
                                )}

                                <details className="text-[10px] text-slate-600">
                                  <summary className="cursor-pointer font-bold text-slate-500 select-none">
                                    Ver gancho y CTA · 🎨 {tarjeta.theme || "por definir"}
                                  </summary>
                                  <div className="mt-1 rounded-lg bg-slate-50 border border-slate-200/80 p-2 space-y-1 text-[10px] leading-snug">
                                    <div className="text-slate-800">
                                      <span className="font-black text-blue-800">🪝 Gancho: </span>
                                      {gancho}
                                    </div>
                                    <div className="text-slate-800">
                                      <span className="font-black text-emerald-800">📣 CTA: </span>
                                      {cta}
                                    </div>
                                  </div>
                                </details>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            );
          })()}
        </section>
      )}

      {/* VISTA RÁPIDA DE UNA PAREJA (SUPERPUESTA, SIN SALIR DE LA PÁGINA) */}
      {quickView ? (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 animate-in fade-in"
          onClick={() => setQuickView(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-2xl w-full max-w-sm max-h-[92dvh] overflow-y-auto p-2.5 space-y-2 shadow-lg"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[10px] font-mono font-black text-amber-800">
                  Vista rápida · {quickView.red}
                </div>
                <div className="font-black text-slate-900 leading-tight">{quickView.titulo}</div>
              </div>
              <button
                type="button"
                onClick={() => setQuickView(null)}
                className="cursor-pointer touch-manipulation w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center shrink-0"
                aria-label="Cerrar vista rápida"
              >
                <X className="w-4 h-4 text-slate-700" />
              </button>
            </div>

            <video
              controls
              playsInline
              preload="metadata"
              poster={assetUrl(quickView.portadaUrl)}
              src={assetUrl(quickView.mp4Url)}
              className="w-full max-h-[52dvh] rounded-lg bg-black object-contain border border-slate-200"
            />

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setVideoQcState(quickView.qcKey, "approved");
                  setQuickView(null);
                }}
                className="cursor-pointer touch-manipulation flex-1 min-h-[38px] px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-xs active:scale-95"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Pasa</span>
              </button>
              <button
                type="button"
                onClick={() => setVideoQcState(quickView.qcKey, "pending")}
                className="cursor-pointer touch-manipulation flex-1 min-h-[38px] px-3 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 font-black text-xs flex items-center justify-center gap-1.5 active:scale-95"
              >
                <RefreshCw className="w-4 h-4" />
                <span>No pasa</span>
              </button>
            </div>

            <div className="space-y-1.5 pt-1 border-t border-slate-100">
              <textarea
                rows={2}
                value={qcNotesMap[quickView.qcKey] ?? ""}
                onChange={(event) => updateQcNote(quickView.qcKey, event.target.value)}
                placeholder="Escribe aquí las correcciones mientras ves el video..."
                className="w-full rounded-lg bg-slate-50 border border-slate-300 px-2.5 py-1.5 text-[11px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-500 resize-y"
              />
              <button
                type="button"
                onClick={() =>
                  handleCopyQcNote(quickView.qcKey, quickView.titulo, quickView.finderPath)
                }
                className="cursor-pointer touch-manipulation w-full py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 font-black text-[10.5px] flex items-center justify-center gap-1.5"
              >
                <Copy className="w-3 h-3" />
                <span>
                  {copiedKey === `qcnote_${quickView.qcKey}`
                    ? "¡Correcciones copiadas! Pégalas en el chat ✓"
                    : "Copiar comentarios para corregir"}
                </span>
              </button>
            </div>

            <div className="text-[9.5px] font-bold text-slate-500 leading-snug">
              La marca se guarda en este teléfono y se refleja en Control de Calidad y en el
              mando del día.
            </div>
          </div>
        </div>
      ) : null}

      {/* 3B. QC & INVENTARIO UNIFICADO (LISTA MINIMALISTA CON SEMÁFORO) */}
      <div className="shrink-0 space-y-2">
        <button
          type="button"
          onClick={() => setShowQcPanel((v) => !v)}
          className={`cursor-pointer touch-manipulation w-full py-2 px-3 rounded-xl text-xs font-black flex items-center justify-between shadow-2xs transition border ${
            scopedCounts.qc > 0
              ? "bg-rose-50/70 border-rose-200 text-rose-950"
              : scopedCounts.waiting > 0
                ? "bg-amber-50/80 border-amber-200 text-amber-950"
                : "bg-emerald-50/70 border-emerald-200 text-emerald-950"
          }`}
        >
          <span className="flex items-center gap-2 truncate">
            <span>🎬 QC &amp; Inventario</span>
            <span className="font-mono text-[10px] font-bold text-slate-600">
              🔴 {scopedCounts.qc} · 🟡 {scopedCounts.waiting} · 🟢 {scopedCounts.uploaded}
            </span>
          </span>
          <ChevronDown
            className={`w-4 h-4 text-slate-500 transition-transform shrink-0 ${showQcPanel ? "rotate-180" : ""}`}
          />
        </button>

        {showQcPanel && (
          <div className="bg-white border border-slate-200 rounded-2xl p-2.5 space-y-2.5 shadow-2xs">
            {/* Alcance: Solo día vs Todos vs Temas ya tocados */}
            <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => {
                  setShowCoveredTopics(false);
                  setQcOnlySelectedDay(true);
                }}
                className={`cursor-pointer touch-manipulation py-1 px-1.5 rounded-lg text-[10px] font-bold transition truncate ${
                  !showCoveredTopics && qcOnlySelectedDay
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Solo {daysData[selectedDay]?.shortLabel ?? "hoy"} ({dayPendingCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowCoveredTopics(false);
                  setQcOnlySelectedDay(false);
                }}
                className={`cursor-pointer touch-manipulation py-1 px-1.5 rounded-lg text-[10px] font-bold transition truncate ${
                  !showCoveredTopics && !qcOnlySelectedDay
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Todos ({inventoryVideos.length})
              </button>
              <button
                type="button"
                onClick={() => setShowCoveredTopics(true)}
                className={`cursor-pointer touch-manipulation py-1 px-1.5 rounded-lg text-[10px] font-bold transition truncate ${
                  showCoveredTopics
                    ? "bg-white text-indigo-800 shadow-2xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                📚 Temas ({inventoryVideos.length})
              </button>
            </div>

            {showCoveredTopics ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={topicSearch}
                  onChange={(e) => setTopicSearch(e.target.value)}
                  placeholder="🔍 Buscar tema ya tocado (derivada, hueco, logaritmo...)"
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-2.5 py-1.5 text-[11px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400"
                />
                <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 overflow-hidden bg-white max-h-80 overflow-y-auto">
                  {inventoryVideos
                    .filter((item) => {
                      const q = topicSearch.trim().toLowerCase();
                      if (!q) return true;
                      return (
                        item.subtitle.toLowerCase().includes(q) ||
                        (item.forma ?? "").toLowerCase().includes(q) ||
                        (item.recomendacion ?? "").toLowerCase().includes(q) ||
                        (item.red ?? "").toLowerCase().includes(q)
                      );
                    })
                    .map((item) => {
                      const dotCls =
                        item.status === "uploaded"
                          ? "bg-emerald-500"
                          : item.status === "waiting"
                            ? "bg-amber-400"
                            : "bg-rose-500";
                      const redLabel =
                        item.red === "Instagram" ? "📸 IG" : item.red === "TikTok" ? "🎵 TT" : "📦 Inv";
                      return (
                        <div key={`topic_${item.qcKey}`} className="px-2.5 py-2 space-y-0.5 text-xs">
                          <div className="flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-full shrink-0 ${dotCls}`} />
                            <span className="font-black text-slate-900 truncate flex-1">
                              {item.subtitle}
                            </span>
                            <span className="text-[9.5px] font-mono font-bold text-slate-500 shrink-0">
                              {item.planificacion ?? "Inventario"}
                            </span>
                          </div>
                          <div className="pl-3.5 text-[10px] text-slate-600 flex flex-wrap items-center gap-1.5">
                            <span className="px-1.5 py-0.5 rounded bg-slate-100 font-bold text-slate-700">
                              {redLabel}
                            </span>
                            {item.forma && (
                              <span className="px-1.5 py-0.5 rounded bg-indigo-50 font-bold text-indigo-800">
                                {item.forma}
                              </span>
                            )}
                            {item.recomendacion && (
                              <span className="text-slate-500 truncate">· {item.recomendacion}</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            ) : (
              <>

            {/* Semáforo de proceso: Todos · 🔴 En QC · 🟡 Listos · 🟢 Subidos */}
            <div className="grid grid-cols-4 gap-1 bg-slate-100 p-1 rounded-xl">
              {(
                [
                  { id: "all", label: `Todos (${scopedCounts.all})` },
                  { id: "qc", label: `🔴 QC (${scopedCounts.qc})` },
                  { id: "waiting", label: `🟡 Listos (${scopedCounts.waiting})` },
                  { id: "uploaded", label: `🟢 Subidos (${scopedCounts.uploaded})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setQueueTab(tab.id)}
                  className={`cursor-pointer touch-manipulation py-1.5 px-1 rounded-lg text-[10px] font-bold transition truncate ${
                    queueTab === tab.id
                      ? "bg-white text-slate-900 shadow-2xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Lista minimalista unificada */}
            {activeQueueItems.length === 0 ? (
              <div className="text-center py-4 text-xs text-slate-400">
                Sin videos en este filtro.
              </div>
            ) : (
              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 overflow-hidden bg-white">
                {activeQueueItems.map((item) => {
                  const isOpen = expandedQcKey === item.qcKey;
                  const hasNotes = (qcNotesMap[item.qcKey] ?? "").trim().length > 0;
                  const semDot =
                    item.status === "uploaded"
                      ? "bg-emerald-500"
                      : item.status === "waiting"
                        ? "bg-amber-400"
                        : "bg-rose-500";
                  const semBadge =
                    item.status === "uploaded"
                      ? { text: "Subido", cls: "bg-emerald-50 text-emerald-800 border-emerald-200" }
                      : item.status === "waiting"
                        ? { text: "Listo", cls: "bg-amber-50 text-amber-900 border-amber-200" }
                        : { text: "En QC", cls: "bg-rose-50 text-rose-800 border-rose-200" };
                  const redLabel =
                    item.red === "Instagram" ? "📸 IG" : item.red === "TikTok" ? "🎵 TT" : "📦 Inv";
                  const m = videoMetrics[item.qcKey] ?? { views: "", saves: "", comments: "" };

                  return (
                    <div key={`unified_${item.qcKey}`} className="bg-white">
                      {/* Fila compacta */}
                      <button
                        type="button"
                        onClick={() => setExpandedQcKey(isOpen ? null : item.qcKey)}
                        className="w-full px-2.5 py-2 flex items-center gap-2 text-left hover:bg-slate-50 transition cursor-pointer touch-manipulation"
                      >
                        <span className={`w-2 h-2 rounded-full shrink-0 ${semDot}`} />
                        <div className="min-w-0 flex-1">
                          <div className="text-[11.5px] font-black text-slate-900 truncate">
                            {item.subtitle}
                          </div>
                          <div className="text-[9.5px] font-mono font-bold text-slate-500 flex items-center gap-1.5 truncate">
                            <span>{item.planificacion ?? "Inventario"}</span>
                            <span>·</span>
                            <span>{redLabel}</span>
                            {hasNotes && <span className="text-rose-600">· ✏️ Nota</span>}
                          </div>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[9px] font-black border shrink-0 ${semBadge.cls}`}
                        >
                          {semBadge.text}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {/* Detalle expandible minimalista */}
                      {isOpen && (
                        <div className="px-2.5 pb-2.5 pt-1.5 bg-slate-50/70 border-t border-slate-100 space-y-2 text-xs">
                          {item.recomendacion && (
                            <div className="text-[10px] text-slate-600 leading-snug">
                              💡 {item.recomendacion}
                            </div>
                          )}

                          <video
                            controls
                            playsInline
                            preload="metadata"
                            poster={assetUrl(item.coverUrl)}
                            src={assetUrl(item.mp4Url)}
                            className="w-full max-h-60 rounded-lg bg-black object-contain border border-slate-200"
                          />

                          {/* Selector rápido de semáforo */}
                          <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
                            <button
                              type="button"
                              onClick={() => {
                                setVideoQcState(item.qcKey, "pending");
                                if (item.status === "uploaded") {
                                  toggleInventoryUploaded(item.dayKey, item.taskId, false);
                                }
                              }}
                              className={`cursor-pointer touch-manipulation py-1.5 rounded-lg text-[10px] font-black transition ${
                                item.status === "qc"
                                  ? "bg-rose-600 text-white shadow-2xs"
                                  : "text-slate-600 hover:bg-white"
                              }`}
                            >
                              🔴 En QC
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setVideoQcState(item.qcKey, "approved");
                                if (item.status === "uploaded") {
                                  toggleInventoryUploaded(item.dayKey, item.taskId, false);
                                }
                              }}
                              className={`cursor-pointer touch-manipulation py-1.5 rounded-lg text-[10px] font-black transition ${
                                item.status === "waiting"
                                  ? "bg-amber-500 text-white shadow-2xs"
                                  : "text-slate-600 hover:bg-white"
                              }`}
                            >
                              🟡 Listo
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setVideoQcState(item.qcKey, "approved");
                                toggleInventoryUploaded(item.dayKey, item.taskId, true);
                              }}
                              className={`cursor-pointer touch-manipulation py-1.5 rounded-lg text-[10px] font-black transition ${
                                item.status === "uploaded"
                                  ? "bg-emerald-600 text-white shadow-2xs"
                                  : "text-slate-600 hover:bg-white"
                              }`}
                            >
                              🟢 Subido
                            </button>
                          </div>

                          {/* Acciones rápidas + Asignación de Inventario */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => void handleDescargar(item.mp4Url)}
                              className="cursor-pointer touch-manipulation px-2.5 py-1.5 rounded-lg bg-slate-900 text-white font-black text-[10px] flex items-center gap-1"
                            >
                              <Download className="w-3 h-3" />
                              <span>MP4</span>
                            </button>
                            {item.copyText && (
                              <button
                                type="button"
                                onClick={async () => {
                                  await copyTextSafe(item.copyText!);
                                  showToast("📋 Copy listo para pegar");
                                }}
                                className="cursor-pointer touch-manipulation px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-black text-[10px] flex items-center gap-1"
                              >
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </button>
                            )}
                            {(item.isBackup || !item.planificacion) && (
                              <select
                                aria-label="Asignar a turno de grilla"
                                value={
                                  backupAssignments[item.qcKey]
                                    ? `${backupAssignments[item.qcKey].dayKey}|${backupAssignments[item.qcKey].time}`
                                    : ""
                                }
                                onChange={(e) => assignBackupToSlot(item.qcKey, e.target.value)}
                                className="ml-auto px-2 py-1.5 rounded-lg border border-slate-300 bg-white text-[10px] font-bold text-slate-700 cursor-pointer"
                              >
                                <option value="">Asignar turno...</option>
                                {dayKeys.flatMap((dk) => [
                                  <option key={`${dk}|12:30`} value={`${dk}|12:30`}>
                                    {daysData[dk].shortLabel} · 12:30
                                  </option>,
                                  <option key={`${dk}|21:00`} value={`${dk}|21:00`}>
                                    {daysData[dk].shortLabel} · 21:00
                                  </option>,
                                ])}
                              </select>
                            )}
                          </div>

                          {/* Notas de corrección */}
                          {(item.status === "qc" || hasNotes) && (
                            <div className="space-y-1.5 pt-1 border-t border-slate-200/70">
                              <textarea
                                rows={2}
                                value={qcNotesMap[item.qcKey] ?? ""}
                                onChange={(e) => updateQcNote(item.qcKey, e.target.value)}
                                placeholder="Notas para corregir si algo falla..."
                                className="w-full rounded-lg bg-white border border-slate-300 px-2.5 py-1.5 text-[11px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-500 resize-y"
                              />
                              {hasNotes && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleCopyQcNote(
                                      item.qcKey,
                                      `${item.title} — ${item.subtitle}`,
                                      item.finderPath
                                    )
                                  }
                                  className="cursor-pointer touch-manipulation w-full py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 font-black text-[10.5px] flex items-center justify-center gap-1.5"
                                >
                                  <Copy className="w-3 h-3" />
                                  <span>
                                    {copiedKey === `qcnote_${item.qcKey}`
                                      ? "¡Correcciones copiadas! ✓"
                                      : "Copiar comentarios para corregir"}
                                  </span>
                                </button>
                              )}
                            </div>
                          )}

                          {/* Métricas inline si ya está subido */}
                          {item.status === "uploaded" && (
                            <div className="grid grid-cols-3 gap-1 pt-1 border-t border-slate-200/70">
                              <label className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg px-1.5 py-1 text-[10px] text-slate-600">
                                <span>👁</span>
                                <input
                                  type="text"
                                  inputMode="numeric"
                                  placeholder="Vistas"
                                  value={m.views}
                                  onChange={(e) => updateVideoMetric(item.qcKey, "views", e.target.value)}
                                  className="w-full bg-transparent text-slate-900 font-semibold outline-none placeholder:text-slate-400"
                                />
                              </label>
                              <label className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg px-1.5 py-1 text-[10px] text-slate-600">
                                <span>🔖</span>
                                <input
                                  type="text"
                                  inputMode="numeric"
                                  placeholder="Guard."
                                  value={m.saves}
                                  onChange={(e) => updateVideoMetric(item.qcKey, "saves", e.target.value)}
                                  className="w-full bg-transparent text-slate-900 font-semibold outline-none placeholder:text-slate-400"
                                />
                              </label>
                              <label className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg px-1.5 py-1 text-[10px] text-slate-600">
                                <span>💬</span>
                                <input
                                  type="text"
                                  inputMode="numeric"
                                  placeholder="Coment."
                                  value={m.comments}
                                  onChange={(e) => updateVideoMetric(item.qcKey, "comments", e.target.value)}
                                  className="w-full bg-transparent text-slate-900 font-semibold outline-none placeholder:text-slate-400"
                                />
                              </label>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
              </>
            )}
          </div>
        )}
      </div>

      {/* 4. EMBUDO DM GRATIS E ILIMITADO */}
      <div className="shrink-0 space-y-2">

        {/* EMBUDO DM GRATIS E ILIMITADO («FORMULARIO» / «TUTORÍA» · 1 CLIC) */}
        <div className="shrink-0 space-y-2">
          <button
            type="button"
            onClick={() => setShowDmFunnelPanel((v) => !v)}
            className={`cursor-pointer touch-manipulation w-full py-2 px-3 rounded-xl text-xs font-black flex items-center justify-between shadow-2xs transition border ${
              showDmFunnelPanel
                ? "bg-violet-50 border-violet-300 text-violet-950"
                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            <span>⚡ Embudo DM Gratis («FORMULARIO» / «TUTORÍA» · 1 clic)</span>
            <ChevronDown
              className={`w-4 h-4 text-slate-500 transition-transform ${showDmFunnelPanel ? "rotate-180" : ""}`}
            />
          </button>

          {showDmFunnelPanel && (
            <div className="bg-violet-50/70 border border-violet-200 rounded-2xl p-2.5 space-y-2 text-xs shadow-xs">
              <div className="text-[10.5px] text-violet-950 leading-snug bg-white rounded-xl p-2 border border-violet-200">
                <strong>Sin límite de contactos ni cobros:</strong> En Instagram Profesional{" "}
                <span className="font-mono font-bold">➔ Bandeja DM ➔ «+» ➔ Respuestas guardadas</span>, guarda los
                atajos <code className="font-mono font-black bg-violet-100 px-1 rounded">form</code> y{" "}
                <code className="font-mono font-black bg-violet-100 px-1 rounded">tuto</code> una sola vez.
              </div>

              {(
                [
                  {
                    key: "dm_public_reply",
                    btnLabel: "💬 Respuesta pública al comentario (duplica alcance)",
                    toastLabel: "Respuesta al comentario",
                    text: "¡Hola! 📐🚀 Te acabo de enviar toda la info directo por mensaje interno (revisa solicitudes de mensajes si aún no nos seguimos) 📩",
                  },
                  {
                    key: "dm_formulario",
                    btnLabel: "📄 DM «FORMULARIO» (Atajo IG: form · 1 clic)",
                    toastLabel: "DM Formulario PDF",
                    text: "¡Hola! 👋 Soy Matías (@tuprofeindustrial), Ingeniero Industrial.\n\nAquí tienes el acceso directo al PDF gratuito del Formulario Maestro de Ingeniería y Funciones:\n📄 https://tuprofeindustrial-web.vercel.app/formulario_maestro_ingenieria.pdf\n\nCuéntame: ¿qué ramo o examen estás preparando ahora (Cálculo, Álgebra, Física o PAES)?",
                  },
                  {
                    key: "dm_tutoria",
                    btnLabel: "🎓 DM «TUTORÍA» (Atajo IG: tuto · 1 clic)",
                    toastLabel: "DM Tutorías + WhatsApp",
                    text: "¡Hola! 👋 Soy Matías (@tuprofeindustrial), Ingeniero Industrial.\n\nCuento con cupos para Tutorías personalizadas (online en todo Chile y presencial en Santiago), Programa de Nivelación de Contenidos y Programa Intensivo de Ingeniería.\n\nCuéntame qué ramo estás cursando o escríbeme directo a WhatsApp para enviarte valores y coordinar horario:\n📲 https://wa.me/56957936649",
                  },
                ] as const
              ).map((tpl) => (
                <div
                  key={tpl.key}
                  className="bg-white border border-violet-200 rounded-xl p-2 space-y-1.5 shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await copyTextSafe(tpl.text);
                      setCopiedKey(tpl.key);
                      showToast(ok ? `📋 ¡${tpl.toastLabel} copiado en 1 clic!` : "⚠️ No se pudo copiar");
                      setTimeout(() => setCopiedKey(null), 2000);
                    }}
                    className="cursor-pointer touch-manipulation w-full py-1.5 px-2.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-black text-[10.5px] flex items-center justify-between gap-1.5 transition active:scale-[0.99]"
                  >
                    <span>{tpl.btnLabel}</span>
                    <span className="font-mono text-[9.5px] bg-white/20 px-1.5 py-0.5 rounded">
                      {copiedKey === tpl.key ? "Copiado ✓" : "Copiar"}
                    </span>
                  </button>
                  <p className="text-[10px] text-slate-600 whitespace-pre-line leading-snug">
                    {tpl.text}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ACCESOS RÁPIDOS PLEGADOS */}
        <button
          type="button"
          onClick={() => setShowExtras((v) => !v)}
          className="cursor-pointer touch-manipulation w-full py-1.5 px-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-bold text-slate-600 flex items-center justify-between transition"
        >
          <span>🔗 Accesos rápidos (Meta, TikTok, Web, Superprof)</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-slate-400 transition-transform ${showExtras ? "rotate-180" : ""}`}
          />
        </button>

        {showExtras && (
          <div className="space-y-1.5">
            <div className="grid grid-cols-3 gap-1">
              <a
                href="https://business.facebook.com/latest/reels_composer"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleLaunchSocialUpload("instagram")}
                className="cursor-pointer touch-manipulation min-h-[34px] px-1 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white font-black text-[11px] flex items-center justify-center gap-1"
              >
                <span>📸 Meta Reels</span>
              </a>
              <a
                href="https://www.tiktok.com/upload"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleLaunchSocialUpload("tiktok")}
                className="cursor-pointer touch-manipulation min-h-[34px] px-1 rounded-xl bg-black text-white font-black text-[11px] flex items-center justify-center gap-1"
              >
                <span>🎵 TikTok</span>
              </a>
              <a
                href="https://business.facebook.com/latest/story_composer"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleLaunchSocialUpload("facebook")}
                className="cursor-pointer touch-manipulation min-h-[34px] px-1 rounded-xl bg-blue-600 text-white font-black text-[11px] flex items-center justify-center gap-1"
              >
                <span>📘 Historias</span>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <Link
                href="/"
                className="cursor-pointer touch-manipulation min-h-[34px] px-2.5 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl text-xs font-black text-slate-800 flex items-center justify-center gap-1.5"
              >
                <Globe className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span className="truncate">Mi Página Web</span>
              </Link>
              <a
                href={
                  superprofUrl ||
                  "https://www.superprof.cl/ingeniero-industrial-diplomado-docencia-innovacion-educacion-superior-clases-calculo-algebra-fisica.html"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer touch-manipulation min-h-[34px] px-2.5 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-xl text-xs font-black text-amber-950 flex items-center justify-center gap-1.5"
              >
                <span className="text-amber-500 shrink-0">⭐</span>
                <span className="truncate">Superprof (5.0)</span>
                <ExternalLink className="w-3 h-3 text-amber-700 shrink-0" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* 6. BARRA INFERIOR DE ACCESO RÁPIDO CON CONTADOR DE LEADS */}
      <footer className="grid grid-cols-4 gap-1.5 pt-1 shrink-0">
        <button
          type="button"
          onClick={() => setViewMode(viewMode === "diario" ? "semanal" : "diario")}
          className="cursor-pointer touch-manipulation min-h-[44px] bg-white hover:bg-slate-50 border-2 border-slate-200 rounded-xl text-xs font-black text-slate-800 flex flex-col items-center justify-center shadow-xs"
        >
          <Calendar className="w-3.5 h-3.5 text-amber-500" />
          <span className="text-[10px]">{viewMode === "diario" ? "Semana" : "Hoy"}</span>
        </button>

        <button
          type="button"
          onClick={() => setShowQuotesModal(true)}
          className="cursor-pointer touch-manipulation min-h-[44px] bg-white hover:bg-slate-50 border-2 border-slate-200 rounded-xl text-xs font-black text-slate-800 flex flex-col items-center justify-center shadow-xs"
        >
          <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
          <span className="text-[10px]">Cotizar</span>
        </button>

        {/* CONTADOR DE LEADS TÁCTIL */}
        <button
          type="button"
          onClick={() => addLead(1)}
          className="cursor-pointer touch-manipulation min-h-[44px] bg-emerald-50 hover:bg-emerald-100 border-2 border-emerald-400 rounded-xl text-emerald-950 font-black flex flex-col items-center justify-center shadow-xs"
          title="Toca para registrar un alumno que escribió al WhatsApp"
        >
          <div className="flex items-center gap-1 leading-none">
            <Users className="w-3 h-3 text-emerald-700" />
            <span className="text-xs font-mono">{leadCount}</span>
          </div>
          <span className="text-[9.5px] uppercase tracking-tight">+1 Alumno</span>
        </button>

        <a
          href={formularioMaestroPdf}
          target="_blank"
          rel="noopener noreferrer"
          download="formulario_maestro_ingenieria.pdf"
          className="cursor-pointer touch-manipulation min-h-[44px] bg-blue-600 hover:bg-blue-700 rounded-xl text-xs font-black text-white flex flex-col items-center justify-center shadow-xs"
        >
          <FileText className="w-3.5 h-3.5" />
          <span className="text-[10px]">PDF Form</span>
        </a>
      </footer>

      {/* ======================================================== */}
      {/* MODAL FICHA DE OPERACIONES (ENTREGA DE TODOS LOS SUBPRODUCTOS) */}
      {/* ======================================================== */}
      {inspectedBlock && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-3 animate-in fade-in">
          <div className="bg-white border-2 border-slate-300 rounded-3xl w-full max-w-sm max-h-[88dvh] flex flex-col overflow-hidden shadow-2xl text-slate-900">
            {/* CABECERA DE LA FICHA */}
            <div className="p-3.5 border-b border-slate-200 flex items-center justify-between bg-slate-50 shrink-0">
              <div className="min-w-0">
                <span className="text-[10px] font-mono font-black text-blue-700 uppercase">
                  {inspectedBlock.timeSlot} HRS · ENTREGA TOTAL DE SUBPRODUCTOS
                </span>
                <h3 className="text-xs font-black text-slate-900 truncate">
                  {inspectedBlock.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectBlockId(null)}
                className="p-1 rounded-full bg-slate-200 text-slate-700 hover:bg-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* CONTENIDO SCROLLABLE DE TODOS LOS SUBPRODUCTOS */}
            <div className="p-3.5 space-y-3.5 overflow-y-auto text-xs">
              {/* CONTROL DE AVANCE OPERATIVO: ¿SUBIÓ O NO SE SUBIÓ? */}
              {(() => {
                const isVideoDone = !!completedMap[inspectedBlock.mainAction.id];
                return (
                  <div className="space-y-1.5">
                    <div
                      className={`p-3 rounded-2xl border-2 flex items-center justify-between gap-2 shadow-xs transition ${
                        isVideoDone
                          ? "bg-emerald-50 border-emerald-500 text-emerald-950"
                          : "bg-amber-50 border-amber-400 text-amber-950"
                      }`}
                    >
                      <div>
                        <div className="text-xs font-black uppercase flex items-center gap-1">
                          {isVideoDone ? "🟢 Video Subido y Confirmado" : "🟡 Video Pendiente de Subir"}
                        </div>
                        <div className="text-[10px] opacity-80 mt-0.5">
                          {isVideoDone
                            ? "Marcado en tu mando de operaciones"
                            : "Toca para registrar la subida"}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleTask(inspectedBlock.mainAction.id)}
                        className={`cursor-pointer touch-manipulation min-h-[38px] px-3.5 rounded-xl font-black text-xs shadow-xs transition active:scale-95 flex items-center gap-1 ${
                          isVideoDone
                            ? "bg-emerald-600 text-white hover:bg-emerald-700"
                            : "bg-slate-900 text-white hover:bg-slate-800"
                        }`}
                      >
                        {isVideoDone ? (
                          <>
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                            <span>Listo ✓</span>
                          </>
                        ) : (
                          <span>Marcar Subido</span>
                        )}
                      </button>
                    </div>

                    {/* ATAJOS DIRECTOS PARA SUBIR A REDES SOCIALES */}
                    <div className="grid grid-cols-2 gap-1.5">
                      <a
                        href="https://www.instagram.com/create/select/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleLaunchSocialUpload("instagram", inspectedBlock)}
                        className="cursor-pointer touch-manipulation min-h-[36px] px-2 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white font-black text-xs flex items-center justify-center gap-1 shadow-xs hover:opacity-90 active:scale-95 transition"
                      >
                        <span>📸 Subir a Instagram</span>
                      </a>
                      <a
                        href="https://www.tiktok.com/upload"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleLaunchSocialUpload("tiktok", inspectedBlock)}
                        className="cursor-pointer touch-manipulation min-h-[36px] px-2 rounded-xl bg-black text-white font-black text-xs flex items-center justify-center gap-1 shadow-xs hover:bg-slate-800 active:scale-95 transition"
                      >
                        <span>🎵 Subir a TikTok</span>
                      </a>
                    </div>
                  </div>
                );
              })()}

              {/* 1. SUBPRODUCTO VIDEO MASTER (MP4 9:16) */}
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-mono font-black text-slate-500 uppercase flex items-center gap-1">
                      <Film className="w-3 h-3 text-blue-600" />
                      <span>Subproducto 1: Video Master (9:16)</span>
                    </div>
                    <div className="text-xs font-black text-slate-900 truncate mt-0.5">
                      {inspectedBlock.mainAction.videoLabel || "Video Vertical HD"}
                    </div>
                  </div>
                  {inspectedBlock.mainAction.videoDownloadUrl && (
                    <button
                      type="button"
                      onClick={() => void handleDescargar(inspectedBlock.mainAction.videoDownloadUrl)}
                      className="cursor-pointer touch-manipulation min-h-[34px] px-3 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs rounded-xl flex items-center gap-1 shadow-xs shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" /> Bajar MP4
                    </button>
                  )}
                </div>

                {/* REPRODUCTOR HTML5 EN VIVO */}
                {inspectedBlock.mainAction.videoDownloadUrl && (
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    src={assetUrl(inspectedBlock.mainAction.videoDownloadUrl)}
                    className="w-full max-h-48 rounded-xl bg-black border border-slate-300"
                  />
                )}
              </div>

              {/* 2. SUBPRODUCTO PORTADA OFICIAL DEL VIDEO */}
              {inspectedBlock.mainAction.assetPreview && (
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 flex items-center gap-3">
                  <div className="relative w-16 h-20 bg-slate-200 rounded-xl overflow-hidden shrink-0 border border-slate-300">
                    <Image
                      src={inspectedBlock.mainAction.assetPreview.url}
                      alt={inspectedBlock.mainAction.assetPreview.name}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] font-mono font-black text-slate-500 uppercase">
                      Subproducto 2: Portada HD
                    </div>
                    <div className="text-xs font-black text-slate-900 truncate">
                      {inspectedBlock.mainAction.assetPreview.name}
                    </div>
                    <div className="text-[10px] text-slate-500 mt-0.5">
                      1080×1920 px · Calibrada para Reels y TikTok
                    </div>
                    <a
                      href={assetUrl(inspectedBlock.mainAction.assetPreview.downloadUrl)}
                      download={inspectedBlock.mainAction.assetPreview.name}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-pointer touch-manipulation mt-1.5 inline-flex items-center gap-1 min-h-[30px] px-2.5 bg-slate-900 hover:bg-slate-800 text-white font-black text-[10.5px] rounded-lg shadow-xs"
                    >
                      <Download className="w-3 h-3" /> Bajar Portada
                    </a>
                  </div>
                </div>
              )}

              {/* 3. SUBPRODUCTO CARRUSEL (LÁMINAS HD) */}
              {inspectedBlock.carousel && (
                <div className="space-y-2 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-black text-amber-700 uppercase flex items-center gap-1">
                        <Layers className="w-3 h-3 text-amber-600" />
                        <span>Subproducto 3: Carrusel ({inspectedBlock.carousel.slides.length} Láminas)</span>
                      </span>
                      <div className="text-xs font-black text-slate-900 truncate mt-0.5">
                        {inspectedBlock.carousel.title}
                      </div>
                    </div>
                    {inspectedBlock.carousel.sheetUrl && (
                      <a
                        href={assetUrl(inspectedBlock.carousel.sheetUrl)}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-pointer touch-manipulation text-[10px] font-black bg-amber-500 hover:bg-amber-600 text-slate-950 px-2.5 py-1 rounded-lg shrink-0 shadow-xs"
                      >
                        Hoja Completa
                      </a>
                    )}
                  </div>

                  {/* Galería horizontal deslizable con cada una de las láminas */}
                  <div className="flex gap-2 overflow-x-auto pb-1 pt-0.5">
                    {inspectedBlock.carousel.slides.map((sl) => {
                      const slideUrl = `${inspectedBlock.carousel!.folderPath}/${sl.file}`;
                      return (
                        <div
                          key={sl.num}
                          className="w-24 shrink-0 bg-white p-1.5 rounded-xl border border-slate-200 text-center space-y-1 shadow-xs"
                        >
                          <div className="relative w-full h-28 bg-slate-100 rounded-lg overflow-hidden border border-slate-200">
                            <Image
                              src={slideUrl}
                              alt={`${sl.num} ${sl.name}`}
                              fill
                              unoptimized
                              className="object-cover"
                            />
                          </div>
                          <div className="text-[9px] font-black text-slate-800 truncate">
                            {sl.num}. {sl.name}
                          </div>
                          <a
                            href={assetUrl(slideUrl)}
                            download={sl.file}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cursor-pointer touch-manipulation min-h-[26px] w-full bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md text-[9px] font-black flex items-center justify-center gap-0.5"
                          >
                            <Download className="w-2.5 h-2.5" /> Bajar
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 4. SUBPRODUCTO STORIES 9:16 */}
              {inspectedBlock.stories.length > 0 && (
                <div className="space-y-1.5 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                  <span className="text-[10px] font-mono font-black text-purple-700 uppercase flex items-center gap-1">
                    <span>Subproducto 4: Stories 9:16 ({inspectedBlock.stories.length} Láminas)</span>
                  </span>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {inspectedBlock.stories.map((st) => (
                      <div key={st.id} className="bg-white p-2 rounded-xl border border-slate-200 text-center space-y-1.5">
                        <div className="relative w-full h-28 bg-slate-100 rounded-lg overflow-hidden border border-slate-300">
                          <Image
                            src={st.url}
                            alt={st.title}
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        </div>
                        <div className="text-[9.5px] font-black text-slate-800 truncate">
                          {st.title}
                        </div>
                        <a
                          href={assetUrl(st.url)}
                          download={st.downloadName}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cursor-pointer touch-manipulation min-h-[30px] w-full bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 rounded-lg text-[10px] font-black flex items-center justify-center gap-1 shadow-xs"
                        >
                          <Download className="w-3 h-3" /> Bajar Story
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. SUBPRODUCTO COPIES Y TEXTOS LISTOS */}
              {inspectedBlock.mainAction.copies && inspectedBlock.mainAction.copies.length > 0 && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-black text-slate-700 uppercase tracking-wide">
                      Subproducto 5: Copies Listos para Publicar
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium">1 toque para copiar</span>
                  </div>
                  {inspectedBlock.mainAction.copies.map((c) => (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => handleCopy(c.key, c.text)}
                      className="cursor-pointer touch-manipulation w-full min-h-[46px] px-3.5 py-2.5 bg-slate-50 hover:bg-slate-100 border-2 border-slate-200 rounded-xl text-left flex items-center justify-between text-xs font-bold transition active:scale-[0.99]"
                    >
                      <div className="min-w-0 pr-2">
                        <div className="truncate text-slate-900 font-black">{c.label}</div>
                        <div className="text-[10px] text-slate-500 truncate font-normal">
                          {c.text.slice(0, 55)}...
                        </div>
                      </div>
                      <span className="font-mono text-[11px] text-blue-700 font-black shrink-0 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-lg">
                        {copiedKey === c.key ? "¡COPIADO!" : "COPIAR"}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* ACCIONES VINCULADAS (WHATSAPP / GRUPOS) */}
              {inspectedBlock.associatedActions.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">
                    Difusión en Grupos & WhatsApp:
                  </span>
                  {inspectedBlock.associatedActions.map((a) => {
                    const done = !!completedMap[a.id];
                    return (
                      <div
                        key={a.id}
                        className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-2"
                      >
                        <span className={`text-xs truncate ${done ? "line-through text-slate-400" : "text-slate-900 font-bold"}`}>
                          {a.time} · {a.title}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          {a.copies && a.copies[0]?.waShare && (
                            <a
                              href={`https://wa.me/?text=${encodeURIComponent(a.copies[0].text)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="cursor-pointer touch-manipulation min-h-[34px] px-2.5 bg-[#25D366] text-white text-[11px] font-black rounded-lg flex items-center gap-1"
                            >
                              WA
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleTask(a.id)}
                            className={`cursor-pointer touch-manipulation min-h-[34px] px-3 rounded-lg text-xs font-black ${
                              done ? "bg-emerald-600 text-white" : "bg-white border border-slate-300 text-slate-800"
                            }`}
                          >
                            {done ? "✓" : "Marcar"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL REPORTE DIARIO DE CIERRE (PANTALLAZO Y EXPORTACIÓN) */}
      {/* ======================================================== */}
      {showDailyReportModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 animate-in fade-in">
          <div className="bg-slate-900 border-2 border-slate-700 rounded-3xl w-full max-w-sm p-4 space-y-3.5 shadow-2xl text-white">
            {/* CABECERA PANTALLAZO */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <div>
                  <h3 className="text-xs font-black tracking-tight text-white uppercase">
                    Reporte de Operaciones · Cierre
                  </h3>
                  <span className="text-[10px] font-mono text-slate-400">
                    {currentDayData.fullLabel} · {santiagoNow.timeStr} CLT
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowDailyReportModal(false)}
                className="p-1 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* GRAN MEDIDOR DE AVANCE */}
            <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 text-center space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">
                Avance Total del Checklist Diario
              </span>
              <div className="text-3xl font-black text-emerald-400 font-mono leading-none">
                {checklistPercent}%
              </div>
              <span className="text-xs text-slate-300 font-bold block mt-1">
                {completedSubproductsCount} de {totalSubproducts} subproductos subidos
              </span>
            </div>

            {/* TABLA RESUMEN POR CATEGORÍAS */}
            <div className="bg-slate-800/80 rounded-xl p-2.5 border border-slate-700 space-y-1.5 text-xs font-mono">
              <div className="flex justify-between items-center text-slate-300">
                <span>🎬 Videos Reels/TikTok:</span>
                <span className="font-bold text-white">
                  {stats.videos.done}/{stats.videos.total}
                </span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>🖼️ Portadas Oficiales HD:</span>
                <span className="font-bold text-white">
                  {stats.covers.done}/{stats.covers.total}
                </span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>📑 Carruseles Educativos:</span>
                <span className="font-bold text-white">
                  {stats.carousels.done}/{stats.carousels.total}
                </span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>📱 Stories de Apoyo:</span>
                <span className="font-bold text-white">
                  {stats.stories.done}/{stats.stories.total}
                </span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>📝 Copies, Comentarios & WA:</span>
                <span className="font-bold text-white">
                  {stats.copies.done + stats.comments.done + stats.wa.done}/
                  {stats.copies.total + stats.comments.total + stats.wa.total}
                </span>
              </div>
            </div>

            {/* BOTONES DE ACCIÓN PARA GUARDAR */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopyDailyReport}
                className="cursor-pointer touch-manipulation min-h-[40px] px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition active:scale-95"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copiar Texto</span>
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(buildDailyReportText())}`}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer touch-manipulation min-h-[40px] px-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-black text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition active:scale-95"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Enviar a WA</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL COTIZACIONES                                       */}
      {/* ======================================================== */}
      {showQuotesModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 animate-in fade-in">
          <div className="bg-white border-2 border-slate-300 rounded-3xl w-full max-w-sm max-h-[85dvh] flex flex-col overflow-hidden shadow-2xl text-slate-900">
            <div className="p-3.5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <h3 className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                Cotizaciones Tutorías (1 Toque)
              </h3>
              <button
                type="button"
                onClick={() => setShowQuotesModal(false)}
                className="p-1 rounded-full bg-slate-200 text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3.5 space-y-2 overflow-y-auto text-xs">
              {quotesWa.map((q) => (
                <div key={q.key} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <div>
                    <div className="font-black text-slate-900">{q.name} · <span className="text-emerald-700 font-mono">{q.price}</span></div>
                    <div className="text-[10px] text-slate-500">{q.sub}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(q.key, q.message)}
                      className="cursor-pointer touch-manipulation min-h-[38px] bg-white border border-slate-300 text-slate-900 font-bold rounded-xl text-xs hover:bg-slate-100"
                    >
                      {copiedKey === q.key ? "¡Copiado!" : "Copiar"}
                    </button>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(q.message)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-pointer touch-manipulation min-h-[38px] bg-[#25D366] text-white font-black rounded-xl text-xs flex items-center justify-center gap-1"
                    >
                      Abrir WA
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL SYNC                                               */}
      {/* ======================================================== */}
      {showSyncModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 animate-in fade-in">
          <div className="bg-white border-2 border-slate-300 rounded-3xl w-full max-w-sm p-4 space-y-3 shadow-2xl text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h3 className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                <Share2 className="w-4 h-4 text-blue-600" />
                Sincronía Mac ↔ Celular
              </h3>
              <button
                type="button"
                onClick={() => setShowSyncModal(false)}
                className="p-1 rounded-full bg-slate-200 text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Copia tu enlace con hash <code className="bg-slate-100 text-emerald-800 px-1 rounded font-mono font-bold">#s=</code> para abrir en tu celular sin perder los tickets hechos.
            </p>

            <p className="text-[11px] font-bold leading-snug">
              {bridgeBackend === "redis" && (
                <span className="text-emerald-700">
                  🟢 Nube activa: lo que marques aquí aparece en el otro dispositivo.
                </span>
              )}
              {bridgeBackend === "local" && (
                <span className="text-amber-700">
                  🟠 Puente local (tu Mac): compartido entre este navegador y el Mac. En el celular no
                  se sincroniza todavía.
                </span>
              )}
              {bridgeBackend === "none" && (
                <span className="text-red-700">
                  🔴 Sin nube: lo que marques queda solo en este dispositivo. Copia el token
                  #s= o conecta una base compartida en Vercel.
                </span>
              )}
              {bridgeBackend === null && (
                <span className="text-slate-500">
                  ⚪ El puente de estado no respondió: nada se guarda fuera de este dispositivo.
                </span>
              )}
            </p>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCopySyncLink}
                className="cursor-pointer touch-manipulation min-h-[42px] bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl flex items-center justify-center gap-1 shadow-xs"
              >
                <Copy className="w-3.5 h-3.5" /> Copiar #s=
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`🔄 Grilla TPI: ${buildCurrentSyncUrl()}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer touch-manipulation min-h-[42px] bg-[#25D366] hover:bg-[#1ebe5d] text-white font-black text-xs rounded-xl flex items-center justify-center gap-1 shadow-xs"
              >
                <MessageCircle className="w-3.5 h-3.5" /> A mi WA
              </a>
            </div>

            <div className="flex gap-1.5 pt-1">
              <input
                type="text"
                value={manualSyncInput}
                onChange={(e) => setManualSyncInput(e.target.value)}
                placeholder="Pega token #s=v1..."
                className="flex-1 min-h-[38px] rounded-xl bg-slate-50 border border-slate-300 px-2.5 text-xs text-slate-900"
              />
              <button
                type="button"
                onClick={handleImportManualSync}
                className="cursor-pointer touch-manipulation min-h-[38px] bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs px-3 rounded-xl shadow-xs"
              >
                Unir
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST CONFIRMACIÓN */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-14 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 text-white text-xs font-black px-4 py-2 rounded-full shadow-2xl border border-slate-700 whitespace-nowrap animate-in fade-in"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
