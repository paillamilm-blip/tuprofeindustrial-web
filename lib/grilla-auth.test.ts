import test from "node:test";
import assert from "node:assert/strict";
import {
  createGrillaSessionToken,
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
