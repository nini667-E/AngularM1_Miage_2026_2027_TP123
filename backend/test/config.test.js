import { test } from "node:test";
import assert from "node:assert/strict";
import { checkSecret, DEV_SECRET, SECRET_MIN_LENGTH } from "../src/config.js";

// Secret JWT obligatoire au démarrage (V2, check-up du 29/11/2026).

test("checkSecret : secret absent ou vide refusé", () => {
  assert.throws(() => checkSecret(undefined), /JWT_SECRET manque/);
  assert.throws(() => checkSecret(""), /JWT_SECRET manque/);
});

test("checkSecret : le secret de développement, public, est refusé", () => {
  assert.throws(() => checkSecret(DEV_SECRET), /secret de développement/);
});

test("checkSecret : trop court refusé, 32 caractères acceptés", () => {
  assert.equal(SECRET_MIN_LENGTH, 32);
  assert.throws(() => checkSecret("a".repeat(31)), /trop court/);
  assert.doesNotThrow(() => checkSecret("a".repeat(32)));
  assert.doesNotThrow(() => checkSecret("f3".repeat(32)));
});

test("checkSecret : le message d'erreur ne contient jamais la valeur", () => {
  const value = "secret-court-123";
  assert.throws(
    () => checkSecret(value),
    (error) => !error.message.includes(value),
  );
});
