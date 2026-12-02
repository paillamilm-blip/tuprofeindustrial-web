import test from "node:test";
import assert from "node:assert/strict";
import { apiDenial, isAllowedApiOrigin } from "./grilla-api-guard";
import { createGrillaSessionToken, GRILLA_SESSION_COOKIE } from "./grilla-auth";

test("isAllowedApiOrigin acepta el cockpit publicado y el puente local", () => {
  assert.equal(isAllowedApiOrigin(null), true);
  assert.equal(isAllowedApiOrigin("https://tuprofeindustrial-web.vercel.app"), true);
  assert.equal(isAllowedApiOrigin("http://localhost:3000"), true);
  assert.equal(isAllowedApiOrigin("http://127.0.0.1:3000"), true);
});

test("isAllowedApiOrigin rechaza webs ajenas y subdominios parecidos", () => {
  assert.equal(isAllowedApiOrigin("https://evil.com"), false);
  assert.equal(isAllowedApiOrigin("https://tuprofeindustrial-web.vercel.app.evil.com"), false);
  assert.equal(isAllowedApiOrigin("https://localhost.evil.com"), false);
  assert.equal(isAllowedApiOrigin("http://192.168.0.20:3000"), false);
});

function request(headers: Record<string, string>): Request {
  return new Request("http://localhost:3000/api/qc-state", { headers });
}

test("apiDenial bloquea origin ajeno incluso sin PIN configurado", async () => {
  const res = await apiDenial(request({ origin: "https://evil.com" }), "GET, POST, OPTIONS");
  assert.equal(res?.status, 403);
});

test("apiDenial no exige sesión en el puente local", async () => {
  const res = await apiDenial(request({ origin: "http://localhost:3000" }), "GET, POST, OPTIONS");
  assert.equal(res, null);
});

test("apiDenial exige la sesión de /grilla cuando Vercel tiene PIN", async () => {
  process.env.VERCEL = "1";
  process.env.GRILLA_PIN = "4321";
  process.env.GRILLA_SESSION_SECRET = "sec";
  try {
    assert.equal(apiDenial(request({ origin: "https://x.vercel.app" }), "GET")?.status, 403);
    assert.equal(apiDenial(request({ origin: "http://127.0.0.1:3000" }), "GET")?.status, 401);

    const token = createGrillaSessionToken("4321", "sec");
    const ok = apiDenial(
      request({ origin: "https://tuprofeindustrial-web.vercel.app", cookie: `${GRILLA_SESSION_COOKIE}=${token}` }),
      "GET"
    );
    assert.equal(ok, null);

    const viejo = apiDenial(
      request({ origin: "https://tuprofeindustrial-web.vercel.app", cookie: `${GRILLA_SESSION_COOKIE}=basura` }),
      "GET"
    );
    assert.equal(viejo?.status, 401);
  } finally {
    delete process.env.VERCEL;
    delete process.env.GRILLA_PIN;
    delete process.env.GRILLA_SESSION_SECRET;
  }
});
