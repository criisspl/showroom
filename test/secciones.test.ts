import { test } from "vitest";
import assert from "node:assert/strict";
import { SUB_HISTORIAL, SUB_INSPIRACION } from "../src/lib/secciones.ts";

test("Inspiración abre por «Me falta» y tiene sus tres secciones", () => {
  assert.deepEqual(
    SUB_INSPIRACION.map((s) => s[0]),
    ["falta", "refs", "compra"]
  );
});

test("Historial abre por lo que te has puesto y no repite secciones", () => {
  assert.equal(SUB_HISTORIAL[0][0], "usos");
  assert.equal(new Set(SUB_HISTORIAL.map((s) => s[0])).size, SUB_HISTORIAL.length);
});
