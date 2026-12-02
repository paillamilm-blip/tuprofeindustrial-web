import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  diasDeSemana,
  diaPorDefecto,
  rangoCorto,
  rangoLargo,
  carpetaDelDia,
  claveDeTiempo,
} from "./grilla-week";

const SEMANA = {
  lun30: { isoDate: "2026-11-30", shortLabel: "Lun" },
  mar01: { isoDate: "2026-12-01", shortLabel: "Mar" },
  mie02: { isoDate: "2026-12-02", shortLabel: "Mié" },
  jue03: { isoDate: "2026-12-03", shortLabel: "Jue" },
  vie04: { isoDate: "2026-12-04", shortLabel: "Vie" },
  sab05: { isoDate: "2026-12-05", shortLabel: "Sáb" },
  dom06: { isoDate: "2026-12-06", shortLabel: "Dom" },
};

describe("grilla week anchoring (lib/grilla-week)", () => {
  it("lee los dias desde DAYS_DATA sin importar el orden de las claves", () => {
    const dias = diasDeSemana({ dom06: SEMANA.dom06, lun30: SEMANA.lun30, mie02: SEMANA.mie02 });
    assert.deepEqual(dias.map((d) => d.key), ["lun30", "mie02", "dom06"]);
    assert.deepEqual(dias.map((d) => d.isoDate), ["2026-11-30", "2026-12-02", "2026-12-06"]);
  });

  it("descarta entradas sin fecha valida", () => {
    const dias = diasDeSemana({
      lun30: SEMANA.lun30,
      roto: { isoDate: "", shortLabel: "—" },
      mal: { isoDate: "30/11/2026", shortLabel: "—" },
    });
    assert.deepEqual(dias.map((d) => d.key), ["lun30"]);
  });

  it("abre el dia de hoy cuando esta dentro de la semana", () => {
    assert.equal(diaPorDefecto(diasDeSemana(SEMANA), "2026-12-02"), "mie02");
  });

  it("salta al proximo dia disponible antes del lunes de la semana", () => {
    assert.equal(diaPorDefecto(diasDeSemana(SEMANA), "2026-11-27"), "lun30");
  });

  it("no se queda sin dia cuando la semana vencio: cierra en el ultimo", () => {
    assert.equal(diaPorDefecto(diasDeSemana(SEMANA), "2027-01-15"), "dom06");
    assert.equal(diaPorDefecto([], "2026-12-02"), "");
  });

  it("arma el rango de la cabecera a partir de las fechas reales", () => {
    const dias = diasDeSemana(SEMANA);
    assert.equal(rangoCorto(dias), "Lun 30 – Dom 6");
    assert.equal(rangoLargo(dias), "30 nov – 6 dic");
  });

  it("funciona cuando la semana cruza de mes y de anio", () => {
    const dias = diasDeSemana({
      lun28: { isoDate: "2026-12-28", shortLabel: "Lun" },
      dom03: { isoDate: "2027-01-03", shortLabel: "Dom" },
    });
    assert.equal(rangoCorto(dias), "Lun 28 – Dom 3");
    assert.equal(rangoLargo(dias), "28 dic – 3 ene");
    assert.equal(diaPorDefecto(dias, "2027-01-01"), "dom03");
  });

  it("traduce cada fecha a su carpeta de Publicar/", () => {
    assert.deepEqual(
      diasDeSemana(SEMANA).map((d) => carpetaDelDia(d.isoDate)),
      ["LUNES", "MARTES", "MIERCOLES", "JUEVES", "VIERNES", "SABADO", "DOMINGO"],
    );
    assert.equal(carpetaDelDia(""), "");
  });

  it("da la instantanea de reloj con el formato que espera el cliente", () => {
    const clave = claveDeTiempo(new Date("2026-12-02T19:17:00Z"));
    const [iso, minutos, hora] = clave.split("|");
    assert.equal(iso, "2026-12-02");
    assert.equal(hora, "16:17");
    assert.equal(Number(minutos), 16 * 60 + 17);
  });
});
