# Weball — Landing WeballPro (carpeta `pro/`, ruta `/pro/`)

Landing de **WeballPro, "el sistema para las grandes ligas, con tu marca"**: el servicio de marca blanca para
federaciones y ligas grandes (el que usa FUTSALA). Menos foco en la IA automática (a una liga grande le asusta):
la IA aparece sólo en el Tribunal, y siempre con el tribunal decidiendo. Los textos salen de la V2 que armó Gui
(`v2/src/procesos/*.js`, verificados en noviembre de 2026): no prometas funciones que no estén ahí.
Las reglas generales (idioma, cómo publicar, diseño) están en el `CLAUDE.md` de la raíz.

- `src/App.jsx` — orden de las secciones: portada, marca blanca, fichajes a medida, torneos, resultados vía app,
  Tribunal IA, cómo lo implementamos, ligas, preguntas y contacto (un archivo por sección en `src/components/`).
- `src/marcas.js` — las ligas inventadas que muestran la marca blanca (nombre, sigla y color).
- `src/tareas.js` — clubes y partidos de ejemplo que usan los mockups (`PanelVivo.jsx`, `AppLiga.jsx`).
- Mismo diseño que la página principal (V3). Imágenes en `pro/public/`.
- Se compila con `vite.pro.config.js` (en la raíz) hacia `dist/pro`; `npm run dev:pro` la levanta en local.
- Páginas por proceso: `fichajes.html`, `fixture.html`, `programacion.html`, `planillas.html`, `arbitros.html`,
  `resultados.html`, `tribunal.html`, `comunicacion.html`. Todas usan `src/proceso.jsx` y la plantilla
  `src/components/ProcesoPage.jsx`; **los textos están en `src/procesos/<slug>.js`** (copiados de la V2).
  Para sumar una página, agregala a `pages` en `vite.pro.config.js`.
- Ligas con detalle (FUTSALA y filiales, BAFI, handball, Edmonton): `src/ligas.js` (de la V2). Las cifras generales
  de la sección "Ligas" (`components/Ligas.jsx`) las puso el socio y **mandan**: +40.000 jugadores, +3.500 entrenadores,
  +400 árbitros, +500 clubes, +150 torneos y +1.500 partidos por semana. No muestres cifras (de la V2 o de una liga) que las contradigan.
- Marcas de ejemplo (FIFA, CONMEBOL, UEFA) y sus equipos: `src/marcas.js`. Logos y escudos en `public/ejemplos/`.
