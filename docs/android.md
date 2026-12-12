# Publicar Armario en Google Play

Armario es una PWA. Para Google Play se empaqueta tal cual como **Trusted Web Activity (TWA)**: una app Android mínima que abre la web a pantalla completa con Chrome. No hay código Android en el repo ni dependencias nuevas; el paquete se genera fuera.

## Qué pone el repo

- `public/manifest.webmanifest`: nombre, iconos (192, 512 y maskable), `id`, colores, orientación y categorías.
- `/.well-known/assetlinks.json`: lo sirve el Worker (`worker/index.ts`, `assetlinks()`) con dos variables de texto que se ponen en el panel de Cloudflare, no en el código:
  - `TWA_PAQUETE`: el nombre del paquete Android (p. ej. `dev.workers.armario.twa`).
  - `TWA_HUELLAS`: huellas SHA-256 del certificado, separadas por comas. Hacen falta dos: la de la clave de subida y la de la clave de firma de Google Play (Play Console → la app → Prueba y lanzamiento → Configuración → Integridad de la app → Firma de apps).
  - Sin las dos variables, o con un formato inválido, responde 404. `keep_vars: true` en `wrangler.jsonc` evita que un despliegue las borre.
- `public/privacidad.html`: política de privacidad (la URL que pide Play), enlazada desde Ajustes.

## Generar el paquete

**Opción fácil: [PWABuilder](https://www.pwabuilder.com)**

1. Pega la URL de producción (`https://showroom.<subdominio>.workers.dev`) y pulsa _Start_.
2. _Package for stores_ → _Android_ → _Generate Package_.
3. Revisa: _Package ID_ (será `TWA_PAQUETE`; no se puede cambiar después), nombre de la app, versión `1` / `1.0.0`. _Signing key_: _Create new_.
4. Descarga el zip. Dentro vienen el `.aab` (para Play), un `.apk` (para probar en tu móvil), el `signing.keystore` con su `signing-key-info.txt` y un `assetlinks.json` con la huella de la clave de subida.
5. **Guarda el keystore y sus contraseñas en un sitio seguro (gestor de contraseñas) y nunca en el repo.** Sin él no se pueden publicar actualizaciones.

**Opción por terminal: [Bubblewrap](https://github.com/GoogleChromeLabs/bubblewrap)** (necesita JDK y Android SDK; los instala él)

```bash
npx @bubblewrap/cli init --manifest https://showroom.<subdominio>.workers.dev/manifest.webmanifest
npx @bubblewrap/cli build      # genera app-release-bundle.aab y app-release-signed.apk
npx @bubblewrap/cli fingerprint list
```

Hazlo en una carpeta fuera del repo.

## Comprobar el enlace

Tras poner las variables en Cloudflare:

- Abre `https://showroom.<subdominio>.workers.dev/.well-known/assetlinks.json`: tiene que salir el paquete y las dos huellas.
- Valídalo con la [herramienta de Google](https://developers.google.com/digital-asset-links/tools/generator).
- Si la app abierta desde el móvil muestra una barra con la URL arriba, falta una huella o no coincide.

## Actualizaciones

Los cambios en la web llegan solos: cada push a `main` despliega y la app los ve al abrirse. Solo hay que subir un `.aab` nuevo si cambian el nombre, el icono, los colores o la versión mínima de Android que pida Google (sube `versionCode` en cada subida).
