import { test } from "vitest";
import assert from "node:assert/strict";
import worker, { assetlinks, type Env } from "../worker/index.ts";

const H1 = Array.from({ length: 32 }, (_, i) => i.toString(16).padStart(2, "0")).join(":");
const H2 = Array(32).fill("AB").join(":");
const env = (o: Partial<Env> = {}): Env => ({
  ASSETS: { fetch: async () => new Response("web") },
  TWA_PAQUETE: "dev.ejemplo.armario",
  TWA_HUELLAS: `${H1}, ${H2}`,
  ...o
});
const pide = () => new Request("https://armario.test/.well-known/assetlinks.json");

test("assetlinks devuelve el paquete y las huellas en mayúsculas", async () => {
  const r = await worker.fetch(pide(), env());
  assert.equal(r.status, 200);
  assert.match(r.headers.get("content-type") || "", /application\/json/);
  assert.deepEqual(await r.json(), [
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: {
        namespace: "android_app",
        package_name: "dev.ejemplo.armario",
        sha256_cert_fingerprints: [H1.toUpperCase(), H2]
      }
    }
  ]);
});

test("assetlinks da 404 si falta la configuración o no es válida", () => {
  const casos: Partial<Env>[] = [
    { TWA_PAQUETE: undefined },
    { TWA_HUELLAS: undefined },
    { TWA_HUELLAS: " , " },
    { TWA_PAQUETE: "sinpuntos" },
    { TWA_PAQUETE: "dev.ejemplo/../x" },
    { TWA_HUELLAS: "AB:CD" },
    { TWA_HUELLAS: `${H2},no-es-huella` }
  ];
  for (const c of casos) assert.equal(assetlinks(env(c)).status, 404, JSON.stringify(c));
});
