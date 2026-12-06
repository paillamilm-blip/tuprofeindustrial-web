import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import {
  HORAS_POR_DEFECTO,
  PAREJAS_CALENDARIO,
  lineaDePlan,
  notaDeHoras,
  resolvParejas,
} from "./grilla-parejas";
import { BACKUP_VIDEOS, DAYS_DATA } from "../app/grilla/grilla-data";

const DIA_ES = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const MES_ES = [
  "Ene", "Feb", "Mar", "Abr", "May", "Jun",
  "Jul", "Ago", "Sep", "Oct", "Nov", "Dic",
];

/** Fechas del calendario: una pareja por día, del domingo 6 al domingo 13 dic 2026. */
const FECHAS_ESPERADAS = [
  "2026-12-06",
  "2026-12-07",
  "2026-12-08",
  "2026-12-09",
  "2026-12-10",
  "2026-12-11",
  "2026-12-12",
  "2026-12-13",
];

describe("calendario de parejas (lib/grilla-parejas)", () => {
  it("cubre ocho parejas consecutivas del 6 al 13 de diciembre", () => {
    assert.equal(PAREJAS_CALENDARIO.length, 8);
    assert.deepEqual(
      PAREJAS_CALENDARIO.map((p) => p.isoFecha),
      FECHAS_ESPERADAS
    );
    assert.deepEqual(
      [...PAREJAS_CALENDARIO.map((p) => p.pareja)].sort((a, b) => a - b),
      [1, 2, 3, 4, 5, 6, 7, 8]
    );
  });

  it("el rótulo del día coincide con la fecha ISO", () => {
    for (const pareja of PAREJAS_CALENDARIO) {
      const d = new Date(`${pareja.isoFecha}T12:00:00Z`);
      const esperado = `${DIA_ES[d.getUTCDay()]} ${String(d.getUTCDate()).padStart(2, "0")} ${
        MES_ES[d.getUTCMonth()]
      }`;
      assert.equal(pareja.dia, esperado, pareja.isoFecha);
    }
  });

  it("la recomendación por pareja es real, breve y sin precio público", () => {
    for (const pareja of PAREJAS_CALENDARIO) {
      assert.ok(pareja.porQue.length >= 40, `porqué corto en pareja ${pareja.pareja}`);
      assert.ok(pareja.porQue.length <= 400, `porqué largo en pareja ${pareja.pareja}`);
      assert.equal(pareja.porQue.includes("\n"), false);
      assert.match(pareja.molde, /^[a-z0-9_]+$/);
      assert.match(pareja.materia, /.+ · .+/);
      assert.doesNotMatch(pareja.porQue, /\$\s*\d{1,3}(?:\.\d{3}|k\b)/i);
    }
  });

  it("cada slot declara su rol de semana (alcance, confianza o acción)", () => {
    assert.deepEqual(
      PAREJAS_CALENDARIO.map((pareja) => pareja.rol),
      [
        "alcance", // P3 Caída · mito
        "accion", // P4 Cateto · reto
        "confianza", // P1 Ángulo · paso a paso
        "confianza", // P5 Continuidad · paso a paso
        "alcance", // P2 Resorte · 3 errores
        "accion", // P6 Porcentaje · atajo
        "alcance", // P7 Paridad · mito
        "confianza", // P8 Signo · paso a paso
      ]
    );
  });

  it("la nota de horas nombra el carril del repo en vez de una hora suelta", () => {
    const bloques = resolvParejas({ daysData: DAYS_DATA, backupVideos: BACKUP_VIDEOS });
    const conRepo = bloques.filter((b) => b.origenHoras === "repo");
    assert.equal(conRepo.length, 1, "solo la Pareja 1 trae hora del repo");
    const bloque = conRepo[0];
    assert.equal(bloque.pareja, 1);
    assert.equal(bloque.carrilRepo?.accionId, "jue-2100-video");
    assert.equal(bloque.carrilRepo?.hora, bloque.horaIg);
    assert.equal(bloque.carrilRepo?.diaLabel, "Jueves 03 Dic");

    const nota = notaDeHoras(bloque);
    assert.match(nota, /hora del carril del repo/i);
    assert.doesNotMatch(nota, /^Horario del repo\b/);
    assert.doesNotMatch(nota, /por defecto/i);
    assert.ok(nota.includes("Jueves 03 Dic"), `no nombra el día del carril: ${nota}`);
    assert.ok(nota.includes("21:00"), `no trae la hora del carril: ${nota}`);
    // el día del calendario no se mueve: sigue martes 08
    assert.equal(bloque.dia, "martes 08 Dic");
    assert.ok(nota.includes(bloque.dia), `aclaración del día faltante: ${nota}`);

    for (const defecto of bloques.filter((b) => b.origenHoras === "por-defecto")) {
      assert.equal(defecto.carrilRepo, undefined, `pareja ${defecto.pareja} con carril falso`);
      assert.match(notaDeHoras(defecto), /Horario por defecto: IG 11:00 · TikTok 18:00/);
    }
  });

  it("la línea que se copia marca el carril, no una hora inventada", () => {
    const bloques = resolvParejas({ daysData: DAYS_DATA, backupVideos: BACKUP_VIDEOS });
    const lineaRepo = lineaDePlan(bloques.find((b) => b.pareja === 1)!);
    assert.match(lineaRepo, /\[hora del carril del repo[^\]]*\]/i);
    assert.ok(lineaRepo.includes("Jueves 03 Dic"), lineaRepo);
    const lineaDefecto = lineaDePlan(bloques.find((b) => b.pareja === 3)!);
    assert.match(lineaDefecto, /\[hora por defecto\]/);
  });

  it("usa las horas del repo cuando existen y las por defecto cuando no", () => {
    for (const pareja of PAREJAS_CALENDARIO) {
      if (pareja.origenHoras === "por-defecto") {
        assert.equal(pareja.horaIg, HORAS_POR_DEFECTO.ig);
        assert.equal(pareja.horaTt, HORAS_POR_DEFECTO.tiktok);
        continue;
      }
      assert.equal(pareja.origenHoras, "repo");
      const actionId = pareja.ig.replace(/^accion:/, "").split("#")[0];
      const accion = Object.values(DAYS_DATA)
        .flatMap((dia) => dia.actions)
        .find((a) => a.id === actionId);
      assert.ok(accion, `acción ${actionId} no existe en DAYS_DATA`);
      assert.equal(pareja.horaIg, accion!.time);
      assert.equal(pareja.horaTt, accion!.time);
    }
  });
});

describe("resolución de tarjetas desde la fuente de la grilla", () => {
  const bloques = resolvParejas({ daysData: DAYS_DATA, backupVideos: BACKUP_VIDEOS });

  it("produce dieciséis tarjetas, dos por pareja, Instagram primero", () => {
    assert.equal(bloques.length, 8);
    for (const bloque of bloques) {
      assert.equal(bloque.tarjetas.length, 2);
      assert.equal(bloque.tarjetas[0].red, "Instagram");
      assert.equal(bloque.tarjetas[1].red, "TikTok");
    }
    assert.equal(bloques.flatMap((b) => b.tarjetas).length, 16);
  });

  it("los qcKey coinciden con los que ya usa Control de Calidad", () => {
    const qcKeys = bloques.flatMap((b) => b.tarjetas.map((t) => t.qcKey));
    assert.equal(new Set(qcKeys).size, 16, `qcKey duplicado: ${qcKeys.join(", ")}`);
    const pareja1 = bloques.find((b) => b.pareja === 1)!;
    assert.equal(pareja1.tarjetas[0].qcKey, "jue-2100-video_ig");
    assert.equal(pareja1.tarjetas[1].qcKey, "jue-2100-video_tt");
  });

  it("cada tarjeta renderizada apunta a un MP4 y una portada servibles", () => {
    for (const tarjeta of bloques.flatMap((b) => b.tarjetas)) {
      if (tarjeta.pendiente) {
        assert.equal(tarjeta.mp4Url, "", `${tarjeta.ref} pendiente no debe tener MP4`);
        assert.equal(tarjeta.portadaUrl, undefined, `${tarjeta.ref} pendiente no debe tener portada`);
        assert.equal(tarjeta.duracion, "—");
        continue;
      }
      assert.match(tarjeta.mp4Url, /^\/motor-assets\/videos\/.+\.mp4$/);
      assert.match(tarjeta.portadaUrl ?? "", /^\/motor-assets\/portadas\/.+\.jpg$/);
      assert.match(tarjeta.duracion, /^\d+(?:[.,]\d+)? s$/);
      assert.ok(tarjeta.tamanoMb > 0, `${tarjeta.slug} sin tamaño`);
      assert.ok(tarjeta.slug.length > 0);
      assert.ok(
        existsSync(path.join(process.cwd(), "public", tarjeta.mp4Url.split("?")[0])),
        `falta ${tarjeta.mp4Url}`
      );
      assert.ok(
        existsSync(path.join(process.cwd(), "public", (tarjeta.portadaUrl ?? "").split("?")[0])),
        `falta ${tarjeta.portadaUrl}`
      );
    }
  });

  it("no duplica metadatos: todo sale de DAYS_DATA o BACKUP_VIDEOS", () => {
    for (const bloque of bloques) {
      for (const tarjeta of bloque.tarjetas) {
        if (tarjeta.ref.startsWith("backup:")) {
          const item = BACKUP_VIDEOS.find((b) => b.id === tarjeta.ref.slice(7));
          assert.ok(item, `backup ${tarjeta.ref} no existe`);
          assert.equal(tarjeta.titulo, item!.title);
          assert.equal(tarjeta.mp4Url, item!.mp4Url);
          assert.equal(tarjeta.duracion, item!.duration);
        } else {
          const [, id, canal] = tarjeta.ref.match(/^accion:([^#]+)#(.+)$/) ?? [];
          const accion = Object.values(DAYS_DATA)
            .flatMap((dia) => dia.actions)
            .find((a) => a.id === id);
          const pista = accion?.dual?.[canal as "ig" | "tiktok"];
          assert.ok(pista, `carril ${tarjeta.ref} no existe`);
          assert.equal(tarjeta.mp4Url, pista!.mp4Url);
        }
      }
    }
  });

  it("los temas de la vista de parejas ya existen en la fuente de la grilla", () => {
    const texto = readFileSync(path.join("app", "grilla", "grilla-data.ts"), "utf8");
    const temasDeLaGrilla = new Set(
      [...texto.matchAll(/theme:\s*"([^"]+)"/g)].map((m) => m[1].split("·")[0].trim())
    );
    for (const tarjeta of bloques.flatMap((b) => b.tarjetas)) {
      const clave = tarjeta.theme.split("·")[0].trim();
      assert.ok(temasDeLaGrilla.has(clave), `tema ${clave} fuera de grilla-data.ts`);
    }
  });

  it("las doce entradas renderizadas entran a QC sin aprobar", () => {
    const backupsNuevos = BACKUP_VIDEOS.filter((b) => b.id.startsWith("backup-pareja"));
    assert.equal(backupsNuevos.length, 12);
    const renderizadas = backupsNuevos.filter((item) => !item.pendiente);
    const pendientes = backupsNuevos.filter((item) => item.pendiente);
    assert.equal(renderizadas.length, 12, "las ocho parejas tienen sus dos carriles");
    assert.equal(pendientes.length, 0, "ya no quedan piezas por renderizar");
    const sinCopy = new Set(["backup-pareja7-ig", "backup-pareja8-ig"]);
    for (const item of renderizadas) {
      assert.equal(item.qcDefaultPending, true, `${item.id} no entra a QC`);
      assert.equal(
        item.statusTone,
        sinCopy.has(item.id) ? "parcial" : "inedito",
        `${item.id} con estado inesperado`
      );
      assert.match(item.mp4Url, /^\/motor-assets\/videos\/.+\.mp4$/);
      assert.match(item.coverUrl ?? "", /^\/motor-assets\/portadas\/.+\.jpg$/);
      assert.doesNotMatch(item.copyText, /\$\s*\d{1,3}(?:\.\d{3}|k\b)/i);
      assert.equal(item.copyText.includes("clases particulares"), false);
      if (item.id === "backup-pareja7-ig" || item.id === "backup-pareja8-ig") {
        assert.match(item.finderPath ?? "", /Institucion_6_Estilos/);
      } else {
        assert.match(item.finderPath ?? "", /salida\//);
      }
    }
    for (const id of ["backup-hooke-ig", "backup-hooke-tt"]) {
      const comodin = BACKUP_VIDEOS.find((b) => b.id === id);
      assert.equal(comodin?.qcDefaultPending, true, `${id} no entra a QC`);
    }
  });
});

describe("integración en la página", () => {
  it("el cockpit renderiza el calendario con las tarjetas existentes", () => {
    const codigo = readFileSync(
      path.join("app", "grilla", "grilla-cockpit-client.tsx"),
      "utf8"
    );
    assert.match(codigo, /from "@\/lib\/grilla-parejas"/);
    assert.match(codigo, /resolvParejas\(/);
    assert.match(codigo, /Vista rápida/);
    assert.match(codigo, /isVideoQcPending\(\s*b\.id,\s*b\.qcDefaultPending\s*\)/);
    // objetivo, rol y KPI visibles en la vista semanal y en cada tarjeta
    assert.match(codigo, /Objetivo de la semana/);
    assert.match(codigo, /ROL_PIEZA_ETIQUETA\[bloque\.rol\]/);
    assert.match(codigo, /OBJETIVO_POR_RED\[tarjeta\.redKey\]/);
    assert.match(codigo, /agruparColaRevision\(pendingQcVideos/);
    // la cola parte en la fecha de publicación real y no arrastra días ya publicados
    assert.match(codigo, /esColaVigente\(item, santiagoNow\.isoDate\)/);
    assert.match(codigo, /diaCortoDeIso\(publicacion\.isoFecha\)/);
    // aprobar en QC deja la pieza lista para subir: el botón lo dice y el carril se abre
    assert.match(codigo, /✅ Aprobado · listo para subir/);
    assert.match(codigo, /const igReady = !igPend && !isIgDone/);
    assert.match(codigo, /const ttReady = !ttPend && !isTtDone/);
    assert.match(codigo, /"Listo para subir · tocar para marcar subido"/);
    assert.doesNotMatch(codigo, /En espera/);
    assert.doesNotMatch(codigo, /⏸️/);
    // diagnóstico y plan de la semana: contenido exacto y visible en la vista semanal
    for (const frase of [
      "Qué falta",
      "Copy completo de P7 IG (sáb 12) y P8 IG (dom 13).",
      "CTA «guárdalo» en P5 IG y P6 IG.",
      "CTA «sígueme» en los 8 TikTok",
      "Recortes: P2 a 55–60 s en IG y 28–30 s en TT",
      "P6 TT a ≤30 s",
      "P1 al límite",
      "QC: 15 de 16 piezas sin aprobar.",
      "Plan de la semana",
      "Aprobar lo que ya calza: P3 TT, P4 ambas, P5 TT.",
      "Recortar P2 y P6 TT según arriba.",
      "Escribir copy P7/P8 IG y CTA de guardar en P5/P6 IG.",
      "No mover horarios hasta tener dos semanas de datos",
      "1.000 vistas y seguidores cada viernes.",
    ]) {
      assert.ok(codigo.includes(frase), `falta el texto: ${frase}`);
    }
    // la nota de horas vive en el lib: la página la llama y no la escribe a mano
    assert.match(codigo, /notaDeHoras\(bloque\)/);
    assert.doesNotMatch(codigo, /Horario del repo \(ya está en el mando diario/);
  });
});
