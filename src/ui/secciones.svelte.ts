// Subpestaña abierta en Inspiración y en Historial. Se comparte para que otras pantallas
// (Hoy, Armario) puedan llevar directamente a una sección, por ejemplo «¿Lo compro?».
import type { SeccionHistorial, SeccionInspiracion } from "../lib/secciones.ts";
import { ver } from "./comun.js";

export const seccion: { inspiracion: SeccionInspiracion; historial: SeccionHistorial } = $state({
  inspiracion: "falta",
  historial: "usos"
});

/** Abre Inspiración en la sección indicada. */
export function verInspiracion(s: SeccionInspiracion) {
  seccion.inspiracion = s;
  ver("deseos");
}
