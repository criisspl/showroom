// Importar una copia de seguridad (.armario.json): la usan Ajustes y la bienvenida.
import { app, setPerfil, repinta } from "../state.js";
import { normaliza } from "../lib/analysis.ts";
import { guardaConfig } from "../lib/config.ts";
import { ver } from "./comun.js";
import { aviso } from "./dom.js";

/** Importa una copia ya leída y deja la app lista; si algo falla, el error lo trata quien llama. */
async function importaDatos(data) {
  await app.store.importa(data);
  const p = await app.store.kget("perfil");
  if (p) {
    setPerfil(normaliza(p, p.respuestas || {}, p.origen || "importado"));
  }
  // Quien importa su copia en una instalación nueva se queda con lo sugerido (lo cambia en Ajustes)
  if (!app.configElegida) {
    await guardaConfig(app.store, app.config);
    app.configElegida = true;
  }
  repinta();
  ver(app.perfil ? "hoy" : "bienvenida");
}

/** Lee el archivo elegido, lo importa y avisa del resultado con `dice(texto)`. */
export async function importaArchivo(input, dice) {
  const file = input.files && input.files[0];
  if (!file) return;
  dice("Importando…");
  try {
    await importaDatos(JSON.parse(await file.text()));
    dice("Copia importada.");
  } catch (e) {
    dice(e.message || "No he podido leer ese archivo.");
  }
  input.value = "";
}

/** Carga el armario de ejemplo (inventado, va dentro de la app): nada se sube ni se pide a la IA. */
export async function cargaEjemplo(dice) {
  try {
    // A la bienvenida también se llega con datos (Rehacer, Análisis): importar reemplazaría lo real.
    if (app.perfil || (await app.store.todos("prendas")).length) {
      dice(
        "Ya tienes datos guardados y el ejemplo los sustituiría. Si quieres probarlo, bórralos antes en Ajustes."
      );
      return;
    }
    dice("Cargando el armario de ejemplo…");
    const { default: ejemplo } = await import("../data/armario-ejemplo.json");
    await importaDatos(structuredClone(ejemplo));
    dice("");
    aviso(
      "Estás viendo un armario de ejemplo inventado. Para empezar el tuyo, borra los datos en Ajustes.",
      10000
    );
  } catch (e) {
    dice(e.message || "No he podido cargar el armario de ejemplo.");
  }
}
