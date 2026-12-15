import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { nombreDeDescarga, urlConToken } from "./descarga-asset";

describe("descarga-asset", () => {
  it("nombreDeDescarga ignora la consulta de caché y devuelve el nombre real", () => {
    assert.equal(
      nombreDeDescarga(
        "/motor-assets/videos/MAR15-1230-IG-RAIZ-VALOR-ABSOLUTO.mp4?v=202612151307"
      ),
      "MAR15-1230-IG-RAIZ-VALOR-ABSOLUTO.mp4"
    );
  });

  it("urlConToken agrega el token de sesión a los assets del cockpit", () => {
    assert.equal(
      urlConToken("/motor-assets/videos/A.mp4", "tok.123"),
      "/motor-assets/videos/A.mp4?token=tok.123"
    );
    assert.equal(
      urlConToken("/motor-assets/videos/A.mp4?v=1", "tok.123"),
      "/motor-assets/videos/A.mp4?v=1&token=tok.123"
    );
  });

  it("urlConToken deja la url intacta sin token o fuera de motor-assets", () => {
    assert.equal(urlConToken("/motor-assets/videos/A.mp4", ""), "/motor-assets/videos/A.mp4");
    assert.equal(urlConToken("/grilla.html", "tok"), "/grilla.html");
  });

  it("el cockpit guarda el mp4 con blob en vez de abrirlo en una pestaña", () => {
    const codigo = readFileSync(
      path.join(process.cwd(), "app/grilla/grilla-cockpit-client.tsx"),
      "utf8"
    );
    assert.ok(codigo.includes("descargarArchivo("), "el cliente debe llamar al helper de descarga");
    assert.ok(
      !codigo.includes("href={dual.ig.mp4Url}"),
      "el enlace de IG no debe apuntar directo al mp4"
    );
    assert.ok(
      !codigo.includes("href={dual.tiktok.mp4Url}"),
      "el enlace de TikTok no debe apuntar directo al mp4"
    );
    assert.ok(
      !codigo.includes("href={block.mainAction.videoDownloadUrl}"),
      "el enlace del video principal no debe apuntar directo al mp4"
    );
  });
});