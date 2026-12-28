# emmanuelh.dev

Portafolio y blog de Emmanuel Díaz Leal Hernández en español e inglés. Next.js genera los archivos de publicación en `out/`. El sitio se puede alojar en cualquier servidor de archivos que resuelva las carpetas a `index.html` y use `404.html` para las rutas inexistentes.

## Desarrollo

Usa Node.js 22 o 24 y Bun 1.3.8. La instalación usa `bun.lock`. No se necesitan claves de servicios externos.

```sh
bun install --frozen-lockfile
npm run dev
```

El español se publica en `/` mediante el grupo de rutas `app/(es)`. Estas páginas reutilizan los componentes de `app/[locale]` con el idioma español. Next.js genera las rutas inglesas en `/en/`. El selector de idioma de un artículo lleva al índice del blog en el otro idioma, ya que los artículos no siempre tienen traducción.

## Escribir un artículo

1. Crea un archivo en `data/blog/es/` o `data/blog/en/`. Su ruta relativa sin la extensión `.mdx` determina la URL dentro del blog.
2. Incluye los metadatos al principio del archivo. Usa `draft: true` para excluirlo de la publicación.
3. Reinicia el servidor de desarrollo después de cambiar los archivos MDX. Vuelve a compilar para publicar.

```mdx
---
title: Mi artículo
date: '2026-01-15'
language: es
tags: [desarrollo]
draft: false
---

## Introducción

Texto del artículo.
```

`lib/content.mjs` lee los archivos de artículos y autores con gray-matter. `lib/mdx.ts` procesa MDX, Markdown de GitHub, encabezados e índices y resaltado de código. El MDX puede ejecutar JavaScript durante la compilación. Usa únicamente contenido de confianza.

## Verificación y publicación

```sh
npm run lint
npm run build
npm test
npm run serve
```

El último comando usa Python 3 para servir `out/` en el puerto 3000. Publica solo el contenido de esa carpeta. El build incluye las fuentes, las imágenes locales, los feeds RSS por idioma y etiqueta, el sitemap y robots.txt. Las cabeceras para Vercel están en `vercel.json`. En otro alojamiento, configura las cabeceras equivalentes. El contacto usa correo electrónico y el navegador carga el script externo de Umami en producción.

El proyecto partió de [Tailwind Nextjs Starter Blog](https://github.com/timlrx/tailwind-nextjs-starter-blog) y su adaptación multilingüe.

## Licencia

[MIT](https://github.com/timlrx/tailwind-nextjs-starter-blog/blob/master/LICENSE)

## Créditos

*   [Timothy Lin (timlrx)](https://github.com/timlrx) por el template original [Tailwind Nextjs Starter Blog](https://github.com/timlrx/tailwind-nextjs-starter-blog).
*   La comunidad de [i18next](https://www.i18next.com/) por las librerías de internacionalización.
