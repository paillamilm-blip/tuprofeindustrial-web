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

  it("la nota de horas nombra el carril del repo cuando existe", () => {
    const bloques = resolvParejas({ daysData: DAYS_DATA, backupVideos: BACKUP_VIDEOS });
    const conRepo = bloques.filter((b) => b.origenHoras === "repo");
    for (const bloque of conRepo) {
      const nota = notaDeHoras(bloque);
      assert.match(nota, /hora del carril del repo|Horario/i);
    }

    for (const defecto of bloques.filter((b) => b.origenHoras === "por-defecto")) {
      assert.equal(defecto.carrilRepo, undefined, `pareja ${defecto.pareja} con carril falso`);
      assert.match(notaDeHoras(defecto), /Horario por defecto: IG 11:00 · TikTok 18:00/);
    }
  });

  it("la nota de horas y la línea que se copia funcionan en cualquier pareja", () => {
    const bloques = resolvParejas({ daysData: DAYS_DATA, backupVideos: BACKUP_VIDEOS });
    for (const bloque of bloques) {
      assert.ok(notaDeHoras(bloque).length > 0);
      assert.ok(lineaDePlan(bloque).includes(bloque.dia));
    }
  });

  it("usa las horas del repo o las por defecto según origenHoras", () => {
    for (const pareja of PAREJAS_CALENDARIO) {
      if (pareja.origenHoras === "por-defecto") {
        assert.equal(pareja.horaIg, HORAS_POR_DEFECTO.ig);
        assert.equal(pareja.horaTt, HORAS_POR_DEFECTO.tiktok);
      } else {
        assert.equal(pareja.origenHoras, "repo");
        assert.match(pareja.horaIg, /^\d{2}:\d{2}$/);
        assert.match(pareja.horaTt, /^\d{2}:\d{2}$/);
      }
    }
  });
});

describe("resolución de tarjetas desde la fuente de la grilla", () => {
  const bloques = resolvParejas({ daysData: DAYS_DATA, backupVideos: BACKUP_VIDEOS });

  it("cada bloque resuelto con pareja produce dos tarjetas con Instagram primero", () => {
    for (const bloque of bloques) {
      if (bloque.tarjetas.length === 0) continue;
      assert.equal(bloque.tarjetas.length, 2);
      assert.equal(bloque.tarjetas[0].red, "Instagram");
      assert.equal(bloque.tarjetas[1].red, "TikTok");
    }
  });

  it("los qcKey de las tarjetas resueltas son únicos", () => {
    const qcKeys = bloques.flatMap((b) => b.tarjetas.map((t) => t.qcKey));
    assert.equal(new Set(qcKeys).size, qcKeys.length, `qcKey duplicado: ${qcKeys.join(", ")}`);
  });

  it("cada tarjeta renderizada apunta a un MP4 y una portada servibles", () => {
    for (const tarjeta of bloques.flatMap((b) => b.tarjetas)) {
      if (tarjeta.pendiente) {
        assert.equal(tarjeta.mp4Url, "", `${tarjeta.ref} pendiente no debe tener MP4`);
        assert.equal(tarjeta.portadaUrl, undefined, `${tarjeta.ref} pendiente no debe tener portada`);
        assert.equal(tarjeta.duracion, "—");
        continue;
      }
      assert.match(tarjeta.mp4Url, /^\/motor-assets\/videos\/.+\.mp4(?:\?v=[^"']+)?$/);
      assert.match(tarjeta.portadaUrl ?? "", /^\/motor-assets\/portadas\/.+\.jpg(?:\?v=[^"']+)?$/);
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

  it("las entradas backup-pareja, si existen, apuntan a assets válidos", () => {
    const backupsNuevos = BACKUP_VIDEOS.filter((b) => b.id.startsWith("backup-pareja"));
    for (const item of backupsNuevos.filter((b) => !b.pendiente)) {
      assert.match(item.mp4Url, /^\/motor-assets\/videos\/.+\.mp4(?:\?v=[^"']+)?$/);
      assert.match(item.coverUrl ?? "", /^\/motor-assets\/portadas\/.+\.jpg(?:\?v=[^"']+)?$/);
      assert.doesNotMatch(item.copyText, /\$\s*\d{1,3}(?:\.\d{3}|k\b)/i);
      assert.equal(item.copyText.includes("clases particulares"), false);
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
    assert.match(codigo, /Objetivo de la semana/);
    assert.match(codigo, /ROL_PIEZA_ETIQUETA\[bloque\.rol\]/);
    assert.match(codigo, /OBJETIVO_POR_RED\[tarjeta\.redKey\]/);
    assert.match(codigo, /agruparColaRevision\(pendingQcVideos/);
    assert.match(codigo, /esColaVigente\(item, santiagoNow\.isoDate\)/);
    assert.match(codigo, /diaCortoDeIso\(publicacion\.isoFecha\)/);
    assert.match(codigo, /✅ Aprobado · listo para subir/);
    assert.match(codigo, /const igReady = !igPend && !isIgDone/);
    assert.match(codigo, /const ttReady = !ttPend && !isTtDone/);
    assert.match(codigo, /"Listo para subir · tocar para marcar subido"/);
    assert.doesNotMatch(codigo, /En espera/);
    assert.doesNotMatch(codigo, /⏸️/);
    assert.doesNotMatch(codigo, /Horario del repo \(ya está en el mando diario/);
  });
});
