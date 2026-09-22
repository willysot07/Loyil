# LOYIL — Official Website

Sitio editorial de LOYIL y presentación de **BEFORE EVERYTHING**.

## Vista local

Abre `dist/index.html` con Live Server desde Visual Studio Code.

## Publicación

La carpeta pública es `dist/`. Está preparada para publicarse como sitio estático en Cloudflare Pages.

## Exportación de un solo archivo

Para generar una versión HTML autocontenida:

```bash
node build-standalone.mjs
```

El archivo generado `dist/LOYIL_standalone.html` no se guarda en Git porque puede reconstruirse cuando sea necesario.
