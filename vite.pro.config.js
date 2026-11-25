import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'

// WeballPro (marca blanca para federaciones): vive entera en la carpeta pro/
// y se publica en la ruta /pro/.
const pro = fileURLToPath(new URL('./pro', import.meta.url))
// La principal y una página por proceso (textos en pro/src/procesos/<slug>.js)
const pages = ['index', 'fichajes', 'fixture', 'programacion', 'planillas', 'arbitros', 'resultados', 'tribunal', 'comunicacion']

export default defineConfig({
  root: pro,
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: resolve(pro, '../dist/pro'),
    emptyOutDir: true,
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p === 'index' ? 'main' : p, resolve(pro, `${p}.html`)])),
    },
  },
})
