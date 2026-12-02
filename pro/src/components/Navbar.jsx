import { useState } from 'react'
import { abrirAgenda, agendaLink } from '../links.js'

const links = [
  { href: './#marca-blanca', label: 'Marca blanca' },
  { href: './#fichajes', label: 'Fichajes' },
  { href: './#torneos', label: 'Torneos' },
  { href: './#resultados', label: 'Resultados' },
  { href: './#tribunal', label: 'Tribunal IA' },
  { href: './#ligas', label: 'Ligas' },
  { href: './#precios', label: 'Precios' },
]

// Barra fina, blanca translúcida, como un menú de sistema
export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-marino/10 bg-white/80 backdrop-blur-xl backdrop-saturate-150">
      <nav className="mx-auto flex h-12 max-w-6xl items-center justify-between px-5 sm:px-6">
        <span className="flex items-center gap-1.5">
          {/* El logo de Weball lleva a la página principal del sitio; la etiqueta PRO, al inicio de WeballPro */}
          <a href="../" aria-label="Weball, página principal" className="logo-marino block h-6 w-[52px]" />
          <a href="./" aria-label="WeballPro, inicio" className="rounded-md bg-marino px-1.5 py-0.5 text-[11px] font-bold tracking-wide text-blanco">PRO</a>
        </span>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[13px] text-tinta/80 transition hover:text-tinta">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a href={agendaLink} onClick={abrirAgenda} target="_blank" rel="noopener noreferrer" className="rounded-full bg-celeste px-3.5 py-1 text-[13px] font-semibold text-marino transition hover:bg-celeste-claro">
            Ver mi liga funcionando
          </a>
          <button
            type="button"
            className="grid h-8 w-8 place-items-center md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-[1.5px] w-4 bg-tinta transition ${open ? 'top-[5px] rotate-45' : 'top-0.5'}`} />
              <span className={`absolute left-0 h-[1.5px] w-4 bg-tinta transition ${open ? 'top-[5px] -rotate-45' : 'top-2'}`} />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-marino/10 px-8 pt-4 pb-8 md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-2.5 text-2xl font-semibold text-tinta">
              {l.label}
            </a>
          ))}
          <a href="../" className="mt-4 block border-t border-marino/10 pt-5 text-[15px] font-medium text-accion">‹ Volver a Weball</a>
        </div>
      )}
    </header>
  )
}
