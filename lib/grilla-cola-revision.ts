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
 * Orden estable por próxima subida: fecha, hora, título y qcKey. Las piezas sin fecha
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
