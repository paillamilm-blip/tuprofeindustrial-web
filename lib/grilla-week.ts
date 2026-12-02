/** Todo lo que la grilla necesita saber de SU semana, leído de DAYS_DATA (grilla-data.ts).
 *
 * Cada día ya trae `isoDate` y `shortLabel` escritos junto a su contenido, así que la semana se lee
 * de ahí: al autorar una semana nueva (cambiar `DAYS_DATA`) el panel se solo se ancla al día de hoy,
 * muestra el rango de fechas correcto y arma la ruta `Publicar/<DIA>/`. Nada de listas de fechas ni
 * claves `lun30…dom06` copiadas en dos lugares.
 */

import { getSantiagoNow } from "./grilla-sync";

export interface DiaDeGrilla {
  readonly key: string;
  readonly isoDate: string;
  readonly shortLabel: string;
}

const CARPETA_POR_DIA = [
  "DOMINGO",
  "LUNES",
  "MARTES",
  "MIERCOLES",
  "JUEVES",
  "VIERNES",
  "SABADO",
];
const MES_CORTO = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

function parte(isoDate: string, posicion: number, largo = 2): number {
  const n = Number(isoDate.slice(posicion, posicion + largo));
  return Number.isFinite(n) ? n : 0;
}

/** `DAYS_DATA` (o cualquier registro con `isoDate` y `shortLabel`) ordenado de lunes a domingo. */
export function diasDeSemana(
  daysData: Record<string, { isoDate: string; shortLabel: string }>,
): DiaDeGrilla[] {
  return Object.entries(daysData)
    .map(([key, dia]) => ({ key, isoDate: dia.isoDate, shortLabel: dia.shortLabel }))
    .filter((dia) => /^\d{4}-\d{2}-\d{2}$/.test(dia.isoDate))
    .sort((a, b) => a.isoDate.localeCompare(b.isoDate));
}

/** El día que se abre al entrar: hoy; si no cae en la semana, el próximo; si ya cerró, el último. */
export function diaPorDefecto(dias: readonly DiaDeGrilla[], hoyIso: string): string {
  if (dias.length === 0) return "";
  return (
    dias.find((dia) => dia.isoDate === hoyIso)?.key ??
    dias.find((dia) => dia.isoDate > hoyIso)?.key ??
    dias[dias.length - 1].key
  );
}

/** "Lun 30 – Dom 6", para la cabecera. */
export function rangoCorto(dias: readonly DiaDeGrilla[]): string {
  if (dias.length === 0) return "";
  const primero = dias[0];
  const ultimo = dias[dias.length - 1];
  return `${primero.shortLabel} ${parte(primero.isoDate, 8)} – ${ultimo.shortLabel} ${parte(ultimo.isoDate, 8)}`;
}

/** "30 nov – 6 dic", para el título del Plan Semanal. */
export function rangoLargo(dias: readonly DiaDeGrilla[]): string {
  if (dias.length === 0) return "";
  const primero = dias[0];
  const ultimo = dias[dias.length - 1];
  return `${parte(primero.isoDate, 8)} ${MES_CORTO[parte(primero.isoDate, 5) - 1]} – ${parte(
    ultimo.isoDate,
    8,
  )} ${MES_CORTO[parte(ultimo.isoDate, 5) - 1]}`;
}

/** La carpeta de Publicar/ que corresponde a una fecha: "2026-12-02" → "MIERCOLES". */
export function carpetaDelDia(isoDate: string): string {
  const y = parte(isoDate, 0, 4);
  const m = parte(isoDate, 5);
  const d = parte(isoDate, 8);
  if (!y || !m || !d) return "";
  const indice = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return CARPETA_POR_DIA[indice] ?? "";
}

/** La instantánea de reloj que se manda desde el servidor para que la primera pintura ya esté en el día de hoy. */
export function claveDeTiempo(now: Date = new Date()): string {
  const s = getSantiagoNow(now);
  return `${s.isoDate}|${String(s.minutes).padStart(4, "0")}|${s.timeStr}`;
}
