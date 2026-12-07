// Subpestañas de Inspiración e Historial: qué secciones hay y cómo se llaman.

export type SeccionInspiracion = "falta" | "refs" | "compra";
export type SeccionHistorial = "usos" | "favs" | "votos" | "altas";

export const SUB_INSPIRACION: [SeccionInspiracion, string][] = [
  ["falta", "Me falta"],
  ["refs", "Referencias"],
  ["compra", "¿Lo compro?"]
];

export const SUB_HISTORIAL: [SeccionHistorial, string][] = [
  ["usos", "Puestos"],
  ["favs", "Guardados"],
  ["votos", "Valoraciones"],
  ["altas", "Altas"]
];
