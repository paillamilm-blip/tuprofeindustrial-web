import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  agruparColaRevision,
  compararColaRevision,
  diaCortoDeIso,
  esColaVigente,
  etiquetaDiaDeCola,
  publicacionesPorQcKey,
  type ItemColaOrdenable,
} from "./grilla-cola-revision";

describe("cola de revisión por día de publicación", () => {
  it("toma la fecha del calendario de parejas, no la del carril de origen", () => {
    const publicaciones = publicacionesPorQcKey();
    assert.equal(publicaciones.size, 16);
    assert.deepEqual(publicaciones.get("backup-pareja3-ig"), {
      isoFecha: "2026-12-06",
      hora: "11:00",
    });
    assert.deepEqual(publicaciones.get("backup-pareja3-tt"), {
      isoFecha: "2026-12-06",
      hora: "18:00",
    });
    // La Pareja 1 vive en el carril jueves 03, pero se publica el martes 08 a las 21:00.
    assert.deepEqual(publicaciones.get("jue-2100-video_ig"), {
      isoFecha: "2026-12-08",
      hora: "21:00",
    });
    assert.deepEqual(publicaciones.get("jue-2100-video_tt"), {
      isoFecha: "2026-12-08",
      hora: "21:00",
    });
  });

  it("ordena por fecha, hora y título, y deja las piezas sin fecha al final", () => {
    const items: ItemColaOrdenable[] = [
      { qcKey: "c", titulo: "B", publicacion: { isoFecha: "2026-12-07", hora: "11:00" } },
      { qcKey: "a", titulo: "A", publicacion: { isoFecha: "2026-12-06", hora: "18:00" } },
      { qcKey: "d", titulo: "Sin fecha", publicacion: null },
      { qcKey: "b", titulo: "A", publicacion: { isoFecha: "2026-12-06", hora: "11:00" } },
      { qcKey: "e", titulo: "Otra", publicacion: null },
      { qcKey: "f", titulo: "A", publicacion: { isoFecha: "2026-12-06", hora: "11:00" } },
    ];
    assert.deepEqual(
      [...items].sort(compararColaRevision).map((item) => item.qcKey),
      ["b", "f", "a", "c", "e", "d"]
    );
  });

  it("agrupa por día cronológico con fecha visible y hora dentro de cada pieza", () => {
    const items: ItemColaOrdenable[] = [
      { qcKey: "f", titulo: "F", publicacion: { isoFecha: "2026-12-08", hora: "21:00" } },
      { qcKey: "a", titulo: "A", publicacion: { isoFecha: "2026-12-06", hora: "18:00" } },
      { qcKey: "sin", titulo: "Sin fecha", publicacion: null },
      { qcKey: "b", titulo: "B", publicacion: { isoFecha: "2026-12-06", hora: "11:00" } },
      { qcKey: "e", titulo: "E", publicacion: { isoFecha: "2026-12-08", hora: "18:00" } },
    ];
    const grupos = agruparColaRevision(items, "2026-12-06");
    assert.deepEqual(
      grupos.map((g) => g.isoFecha),
      ["2026-12-06", "2026-12-08", null]
    );
    assert.equal(grupos[0].etiqueta, "Hoy · Domingo 06 Dic");
    assert.deepEqual(
      grupos[0].items.map((i) => `${i.publicacion?.hora} ${i.qcKey}`),
      ["11:00 b", "18:00 a"]
    );
    assert.deepEqual(
      grupos[1].items.map((i) => `${i.publicacion?.hora} ${i.qcKey}`),
      ["18:00 e", "21:00 f"]
    );
    assert.equal(grupos[2].etiqueta, "Sin fecha asignada");
  });

  it("etiqueta cualquier día con su nombre y fecha", () => {
    assert.equal(etiquetaDiaDeCola("2026-12-13"), "Domingo 13 Dic");
    assert.equal(etiquetaDiaDeCola("2026-12-08", "2026-12-08"), "Hoy · Martes 08 Dic");
  });

  it("usa el día corto de la fecha real de publicación", () => {
    assert.equal(diaCortoDeIso("2026-12-06"), "Dom");
    assert.equal(diaCortoDeIso("2026-12-08"), "Mar");
  });

  it("deja fuera lo ya publicado y conserva hoy, el futuro y lo sin fecha", () => {
    const hoy = "2026-12-06";
    const items: ItemColaOrdenable[] = [
      { qcKey: "viejo", titulo: "Ayer", publicacion: { isoFecha: "2026-12-05", hora: "21:00" } },
      { qcKey: "hoy", titulo: "Hoy", publicacion: { isoFecha: hoy, hora: "18:00" } },
      { qcKey: "futuro", titulo: "Futuro", publicacion: { isoFecha: "2026-12-13", hora: "11:00" } },
      { qcKey: "sin", titulo: "Sin fecha", publicacion: null },
    ];
    assert.deepEqual(
      items.filter((item) => esColaVigente(item, hoy)).map((item) => item.qcKey),
      ["hoy", "futuro", "sin"]
    );
  });
});
