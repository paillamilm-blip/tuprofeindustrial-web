import test from "node:test";
import assert from "node:assert/strict";
import { proxy } from "../proxy";
import { createGrillaSessionToken, GRILLA_SESSION_COOKIE } from "./grilla-auth";

function req(headers: Record<string, string>): any {
  return new Request("https://tuprofeindustrial-web.vercel.app/motor-assets/videos/x.mp4", {
    headers,
  }) as any;
}

test("proxy deja pasar motor-assets en el puente local", () => {
  delete process.env.VERCEL;
  delete process.env.GRILLA_PIN;
  assert.equal(proxy(req({})).status, 200);
});

test("proxy cierra motor-assets en Vercel sin la sesión de /grilla", () => {
  process.env.VERCEL = "1";
  process.env.GRILLA_PIN = "4321";
  process.env.GRILLA_SESSION_SECRET = "sec";
  try {
    assert.equal(proxy(req({})).status, 401);
    assert.equal(proxy(req({ cookie: "otra=1" })).status, 401);

    const token = createGrillaSessionToken("4321", "sec");
    const res = proxy(
      req({ cookie: `${GRILLA_SESSION_COOKIE}=${encodeURIComponent(token)}` })
    );
    assert.equal(res.status, 200);

    const resToken = proxy(
      new Request(`https://tuprofeindustrial-web.vercel.app/motor-assets/videos/x.mp4?token=${encodeURIComponent(token)}`) as any
    );
    assert.equal(resToken.status, 200);
  } finally {
    delete process.env.VERCEL;
    delete process.env.GRILLA_PIN;
    delete process.env.GRILLA_SESSION_SECRET;
  }
});
