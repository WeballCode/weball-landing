import { fecha1 } from '../tareas.js'
import { equiposDe } from '../marcas.js'
import { EscudoLiga } from './Marca.jsx'

// El inicio del sistema de la liga, copiado del panel real: la liga en números, las alertas y los partidos del día.
// Se dibuja a 1280 × 800 con el color y el nombre de la liga (marca blanca). Los números son de ejemplo.
const TINTA = '#1f2433'
const GRIS = '#8a90a2'
const LINEA = '#e9ebf2'

const iconos = [
  'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  'M4 20c0-3 3-5 6-5s6 2 6 5M10 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM17 11h4M19 9v4',
  'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  'M7 4h10v4a5 5 0 0 1-10 0zM5 5H3v2a3 3 0 0 0 3 3M19 5h2v2a3 3 0 0 1-3 3M12 13v4M8 21h8M9 17h6',
  'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4',
  'M5 12a7 7 0 1 0 14 0 7 7 0 0 0-14 0zM12 8v4l3 2',
  'M4 20l6-6M14 4l6 6-8 8-6-6z',
  'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
]

const numeros = [
  ['380', 'Clubes', 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'],
  ['3.500', 'Planteles', 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3 3-5 6-5s6 2 6 5M14 15c3 0 6 2 6 5'],
  ['35.000', 'Jugadores', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6'],
  ['4.000', 'Staff', 'M4 8h16v11H4zM9 8V5h6v3M4 13h16'],
  ['350', 'Árbitros', 'M5 21V4M5 4h11l-2 4 2 4H5'],
  ['280', 'Sedes', 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'],
]

const alertas = [
  ['69', 'Programaciones vencen hoy', 'Ver programaciones', '#e5242a', '#fdecec'],
  ['120', 'Partidos sin árbitro', 'Asignar árbitros', '#e5242a', '#fdecec'],
  ['6', 'Fichajes para validar', 'Validar', '#ef7d1a', '#fdf1e6'],
  ['15', 'Informes para revisar', 'Revisar', '#f3d21b', '#fdf8e2'],
  ['14', 'Resultados para confirmar', 'Confirmar', '#f3d21b', '#fdf8e2'],
]

const categorias = ['Primera Masculino', 'Tercera Masculino', 'Cuarta Masculino', 'Quinta Masculino', 'Sexta Masculino', 'Séptima Masculino', 'Octava Masculino', 'Promocionales', 'Primera Femenino']

function Escudo({ e }) {
  return <img src={e.escudo} alt="" className="h-[18px] w-[18px] shrink-0 object-contain" />
}

export default function PanelInicio({ marca }) {
  const c = marca.color
  // Los partidos del día: los cruces de la fecha, uno por categoría
  const E = equiposDe(marca)
  // Todos los cruces posibles entre los equipos de la marca, uno por categoría
  const cruces = E.flatMap((a, i) => E.slice(i + 1).map((b) => [a, b]))
  const partidos = (marca.categorias || categorias).map((cat, i) => {
    const [a, b] = cruces[i % cruces.length]
    return { ...fecha1[i % fecha1.length], a, b, cat }
  })

  return (
    <div className="flex bg-[#f3f5f9] text-left font-[Inter,Roboto,Arial,sans-serif]" style={{ height: 800, color: TINTA }}>
      {/* Barra lateral con el color de la liga */}
      <aside className="flex w-[64px] shrink-0 flex-col items-center gap-1.5 py-4 transition-colors duration-700" style={{ background: c }}>
        <span className="mb-5 grid h-10 w-10 place-items-center">
          <EscudoLiga marca={marca} blanco className="h-10 w-10" />
        </span>
        {iconos.map((d, i) => (
          <span key={i} className={`grid h-10 w-10 place-items-center rounded-full ${i === 0 ? 'bg-white/20' : ''}`}>
            <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill={i === 0 ? 'white' : 'none'} stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d={d} />
            </svg>
          </span>
        ))}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Barra superior */}
        <div className="flex h-[56px] shrink-0 items-center gap-3 border-b bg-white px-5" style={{ borderColor: LINEA }}>
          <EscudoLiga marca={marca} className="h-8 w-8" />
          <span className="text-[17px] font-bold">{marca.nombre}</span>
          <span className="ml-2 rounded-md border px-3 py-1.5 text-[12px] font-semibold" style={{ borderColor: LINEA }}>Temporada 2027 ▾</span>
          <span className="ml-auto flex w-[260px] items-center gap-2 rounded-md border px-3 py-1.5 text-[13px]" style={{ borderColor: LINEA, color: '#9aa1b4' }}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
            Buscar
          </span>
          <span className="text-[12px]" style={{ color: GRIS }}>Backup: 21/03 09:18</span>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#dcedfb] text-[13px] font-bold" style={{ color: c }}>J</span>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[330px_1fr] gap-4 p-4">
          {/* Columna izquierda: la liga en números y las alertas */}
          <div className="flex flex-col gap-4">
            <div className="rounded-xl border bg-white p-4" style={{ borderColor: LINEA }}>
              <p className="text-[14px] font-bold">La liga en números</p>
              <div className="mt-3 flex items-center gap-3">
                <EscudoLiga marca={marca} className="h-12 w-12" />
                <div>
                  <p className="text-[17px] font-bold">{marca.nombre}</p>
                  <p className="text-[12px]" style={{ color: GRIS }}>{marca.pais}</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3">
                {numeros.map(([n, l, d]) => (
                  <div key={l} className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f1f3f8]">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="#5b6275" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
                    </span>
                    <span>
                      <b className="block text-[15px] leading-tight">{n}</b>
                      <span className="text-[11px]" style={{ color: GRIS }}>{l}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 rounded-xl border bg-white p-4" style={{ borderColor: LINEA }}>
              <div className="flex justify-between">
                <p className="text-[14px] font-bold">Alertas</p>
                <p className="text-[12px]" style={{ color: GRIS }}>5 para resolver</p>
              </div>
              <div className="mt-3 flex flex-col gap-2">
                {alertas.map(([n, t, a, fuerte, suave]) => (
                  <div key={t} className="flex items-center gap-3 rounded-lg p-2" style={{ background: suave }}>
                    <span className="grid h-10 w-12 shrink-0 place-items-center rounded-md text-[16px] font-bold" style={{ background: fuerte, color: fuerte === '#f3d21b' ? TINTA : '#fff' }}>
                      {n}
                    </span>
                    <span>
                      <b className="block text-[13px]">{t}</b>
                      <span className="text-[11px] font-semibold" style={{ color: c }}>{a} ›</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Columna derecha: los partidos */}
          <div className="flex min-w-0 flex-col rounded-xl border bg-white" style={{ borderColor: LINEA }}>
            <div className="flex items-center gap-3 p-4">
              <span className="flex rounded-lg bg-[#eef0f5] p-1 text-[13px] font-semibold">
                <span className="rounded-md bg-white px-3.5 py-1.5 shadow-sm">Partidos</span>
                <span className="px-3.5 py-1.5" style={{ color: '#5b6275' }}>Áreas</span>
              </span>
              <span className="flex w-[200px] items-center justify-between rounded-lg border px-3 py-1.5 text-[13px] font-semibold" style={{ borderColor: LINEA }}>
                <span>‹</span>Ayer<span>›</span>
              </span>
              <span className="ml-auto rounded-lg px-4 py-2 text-[13px] font-semibold text-white transition-colors duration-700" style={{ background: c }}>Nuevo ⌄</span>
            </div>
            <div className="grid grid-cols-[110px_1fr_30px_1fr_110px] border-y px-5 py-2.5 text-[12px] font-bold" style={{ borderColor: LINEA }}>
              <span>Partido</span><span /><span /><span>Competición</span><span>Sede</span>
            </div>
            {partidos.map((m) => (
              <div key={m.cat} className="grid grid-cols-[110px_1fr_30px_1fr_110px] items-center border-b px-5 text-[13px]" style={{ height: 62, borderColor: LINEA }}>
                <span>
                  <span className="inline-block rounded px-2 py-0.5 text-[11px] font-bold text-white" style={{ background: '#1e7b34' }}>Finalizado</span>
                  <span className="mt-1 block text-[11px]" style={{ color: GRIS }}>20/03 · {m.hora}</span>
                </span>
                <span className="flex flex-col gap-1 font-semibold transition-colors duration-700" style={{ color: c }}>
                  <span className="flex items-center gap-2"><Escudo e={m.a} />{m.a.nombre}</span>
                  <span className="flex items-center gap-2"><Escudo e={m.b} />{m.b.nombre}</span>
                </span>
                <span className="flex flex-col gap-1 font-bold"><span>{m.ga}</span><span>{m.gb}</span></span>
                <span><b>{marca.torneo || 'Apertura'}</b> · {m.cat}</span>
                <span className="transition-colors duration-700" style={{ color: c }}>{m.cancha}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
