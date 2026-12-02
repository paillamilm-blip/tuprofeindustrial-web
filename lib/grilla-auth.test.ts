import test from "node:test";
import assert from "node:assert/strict";
import {
  createGrillaSessionToken,
  GRILLA_SESSION_COOKIE,
  hasValidGrillaCookie,
  isGrillaPinConfigured,
  verifyGrillaPin,
  verifyGrillaSessionToken,
} from "./grilla-auth";

test("isGrillaPinConfigured solo retorna true con PIN no vacío", () => {
  assert.equal(isGrillaPinConfigured(undefined), false);
  assert.equal(isGrillaPinConfigured(""), false);
  assert.equal(isGrillaPinConfigured("   "), false);
  assert.equal(isGrillaPinConfigured("1234"), true);
});

test("verifyGrillaPin compara en tiempo constante", () => {
  assert.equal(verifyGrillaPin("4321", "4321"), true);
  assert.equal(verifyGrillaPin(" 4321 ", "4321"), true);
  assert.equal(verifyGrillaPin("0000", "4321"), false);
  assert.equal(verifyGrillaPin("", "4321"), false);
});

test("createGrillaSessionToken y verifyGrillaSessionToken validan firma y expiración", () => {
  const now = 1_700_000_000_000;
  const token = createGrillaSessionToken("4321", "sec", now, 60);
  assert.equal(verifyGrillaSessionToken(token, "4321", "sec", now + 10_000), true);
  assert.equal(verifyGrillaSessionToken(token, "9999", "sec", now + 10_000), false);
  assert.equal(verifyGrillaSessionToken(token, "4321", "other", now + 10_000), false);
  assert.equal(verifyGrillaSessionToken(token, "4321", "sec", now + 61_000), false);
  assert.equal(verifyGrillaSessionToken("invalido", "4321", "sec", now), false);
});

test("hasValidGrillaCookie acepta solo la cookie de sesión vigente", () => {
  const token = createGrillaSessionToken("4321", "sec");
  const cookie = `${GRILLA_SESSION_COOKIE}=${encodeURIComponent(token)}`;

  assert.equal(hasValidGrillaCookie(cookie, "4321", "sec"), true);
  assert.equal(hasValidGrillaCookie(`otra=1; ${cookie}; otra2=2`, "4321", "sec"), true);
  assert.equal(hasValidGrillaCookie(null, "4321", "sec"), false);
  assert.equal(hasValidGrillaCookie("otra=1", "4321", "sec"), false);
  assert.equal(hasValidGrillaCookie(`${GRILLA_SESSION_COOKIE}=basura`, "4321", "sec"), false);
  assert.equal(hasValidGrillaCookie(cookie, "9999", "sec"), false);
});
