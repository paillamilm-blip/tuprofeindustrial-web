import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  compararColaRevision,
  publicacionesPorQcKey,
  type ItemColaOrdenable,
} from "./grilla-cola-revision";

describe("cola de revisión por próxima subida", () => {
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
});
