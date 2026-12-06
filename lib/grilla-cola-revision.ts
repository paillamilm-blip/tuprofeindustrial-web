import { PAREJAS_CALENDARIO, type RedKey } from "./grilla-parejas";

/** Fecha y hora reales del slot en que se publica una pieza. */
export interface SlotPublicacion {
  isoFecha: string;
  hora: string;
}

/** Ítem mínimo que necesita la cola para ordenarse sin tocar su presentación. */
export interface ItemColaOrdenable {
  qcKey: string;
  /** Título visible de la pieza, usado solo para desempatar. */
  titulo: string;
  /** null = pieza sin fecha asignada: va al final. */
  publicacion: SlotPublicacion | null;
}

function qcKeyDeRef(ref: string, red: RedKey): string | null {
  if (ref.startsWith("backup:")) return ref.slice(7);
  const coincidencia = ref.match(/^accion:([^#]+)#/);
  if (!coincidencia) return null;
  return `${coincidencia[1]}_${red === "ig" ? "ig" : "tt"}`;
}

/**
 * Traduce las referencias del calendario de parejas a la clave que usa Control de Calidad.
 * La fecha/hora es la del slot del calendario, no la del carril de origen: la Pareja 1
 * sale jueves 03 en DAYS_DATA, pero se publica el martes 08 a las 21:00.
 */
export function publicacionesPorQcKey(): Map<string, SlotPublicacion> {
  const mapa = new Map<string, SlotPublicacion>();
  for (const pareja of PAREJAS_CALENDARIO) {
    const pares: Array<[RedKey, string, string]> = [
      ["ig", pareja.ig, pareja.horaIg],
      ["tiktok", pareja.tiktok, pareja.horaTt],
    ];
    for (const [red, ref, hora] of pares) {
      const qcKey = qcKeyDeRef(ref, red);
      if (qcKey) mapa.set(qcKey, { isoFecha: pareja.isoFecha, hora });
    }
  }
  return mapa;
}

/**
 * Orden cronológico de publicación: fecha, hora, título y qcKey. Las piezas sin fecha
 * van al final, también ordenadas por título para que el listado no baile al re-renderizar.
 */
export function compararColaRevision(a: ItemColaOrdenable, b: ItemColaOrdenable): number {
  const fechaA = a.publicacion;
  const fechaB = b.publicacion;
  if (!fechaA && !fechaB) return compararTitulo(a, b);
  if (!fechaA) return 1;
  if (!fechaB) return -1;

  return (
    fechaA.isoFecha.localeCompare(fechaB.isoFecha) ||
    fechaA.hora.localeCompare(fechaB.hora) ||
    compararTitulo(a, b)
  );
}

function compararTitulo(a: ItemColaOrdenable, b: ItemColaOrdenable): number {
  return a.titulo.localeCompare(b.titulo, "es") || a.qcKey.localeCompare(b.qcKey);
}

/** Un día de publicación con sus piezas ya ordenadas por hora. */
export interface GrupoColaRevision<T extends ItemColaOrdenable = ItemColaOrdenable> {
  /** ISO del día; `null` = grupo final de piezas sin fecha asignada. */
  isoFecha: string | null;
  /** Rótulo visible del grupo: «Hoy · Domingo 06 Dic» o «Sin fecha asignada». */
  etiqueta: string;
  items: T[];
}

const DIAS_ES = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
];
const MESES_ES = [
  "Ene",
  "Feb",
  "Mar",
  "Abr",
  "May",
  "Jun",
  "Jul",
  "Ago",
  "Sep",
  "Oct",
  "Nov",
  "Dic",
];

const DIAS_CORTOS_ES = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

/** «2026-12-08» → «Mar»: rótulo corto del día real de publicación. */
export function diaCortoDeIso(isoFecha: string): string {
  const fecha = new Date(`${isoFecha}T12:00:00Z`);
  if (Number.isNaN(fecha.getTime())) return isoFecha;
  return DIAS_CORTOS_ES[fecha.getUTCDay()];
}

/**
 * La cola de revisión solo muestra piezas que todavía no han pasado de fecha:
 * lo ya publicado no se revisa. Las piezas sin fecha asignada se mantienen al final.
 */
export function esColaVigente(item: ItemColaOrdenable, hoyIso: string): boolean {
  return !item.publicacion || item.publicacion.isoFecha >= hoyIso;
}

/** «2026-12-06» → «Domingo 06 Dic»; si es hoy, antepone «Hoy · ». */
export function etiquetaDiaDeCola(isoFecha: string, hoyIso?: string): string {
  const fecha = new Date(`${isoFecha}T12:00:00Z`);
  if (Number.isNaN(fecha.getTime())) return isoFecha;
  const dia = `${DIAS_ES[fecha.getUTCDay()]} ${String(fecha.getUTCDate()).padStart(2, "0")} ${
    MESES_ES[fecha.getUTCMonth()]
  }`;
  return isoFecha === hoyIso ? `Hoy · ${dia}` : dia;
}

/**
 * Agrupa la cola por día de publicación en orden cronológico. Dentro de cada día
 * respeta el orden fecha → hora → título; las piezas sin fecha quedan en un grupo final.
 */
export function agruparColaRevision<T extends ItemColaOrdenable>(
  items: readonly T[],
  hoyIso?: string
): GrupoColaRevision<T>[] {
  const ordenados = [...items].sort(compararColaRevision);
  const porDia = new Map<string, GrupoColaRevision<T>>();

  for (const item of ordenados) {
    const isoFecha = item.publicacion?.isoFecha ?? null;
    const clave = isoFecha ?? "sin-fecha";
    const grupo = porDia.get(clave) ?? {
      isoFecha,
      etiqueta: isoFecha ? etiquetaDiaDeCola(isoFecha, hoyIso) : "Sin fecha asignada",
      items: [],
    };
    grupo.items.push(item);
    porDia.set(clave, grupo);
  }

  return [...porDia.values()].sort((a, b) => {
    if (a.isoFecha && b.isoFecha) return a.isoFecha.localeCompare(b.isoFecha);
    if (a.isoFecha) return -1;
    if (b.isoFecha) return 1;
    return 0;
  });
}
