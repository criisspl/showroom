import { test } from "vitest";
import assert from "node:assert/strict";
import "fake-indexeddb/auto";
import { creaStore, type Copia } from "../src/lib/store.ts";
import ejemplo from "../src/data/armario-ejemplo.json";

test("el armario de ejemplo se importa en un almacén vacío con perfil y prendas", async () => {
  const store = await creaStore({ onError: () => {} });
  await store.importa(structuredClone(ejemplo) as unknown as Copia);
  const prendas = await store.todos("prendas");
  assert.ok(prendas.length >= 10);
  const perfil = (await store.kget("perfil")) as { color?: { estacion?: string } } | undefined;
  assert.equal(perfil?.color?.estacion, "Verano Suave");
});

test("el armario de ejemplo no lleva fotos ni claves y pesa poco", () => {
  assert.deepEqual(ejemplo.fotos, {});
  // Va dentro del bundle: solo el perfil, nunca ajustes ni config con claves
  assert.deepEqual(Object.keys(ejemplo.kv), ["perfil"]);
  assert.ok(JSON.stringify(ejemplo).length < 100_000);
  assert.ok(!JSON.stringify(ejemplo).includes("data:image"));
});
