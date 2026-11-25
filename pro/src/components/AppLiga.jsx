import { clubes } from '../tareas.js'
import { EscudoLiga } from './Marca.jsx'

// La app de la liga en el celular, copiada de la app real, con el nombre, el logo y el color de cada liga (marca blanca).
// Se dibuja a 360 × 780. `vista`: 'ingreso' (pantalla de ingreso), 'inicio' (home) o 'menu' (menú).
// Las personas y los partidos son de ejemplo; los clubes juegan en ligas que usan Weball.

const fondo = (c) => `linear-gradient(180deg, ${c}, color-mix(in srgb, ${c} 45%, #021a28))`

function Escudo({ id, size = 22 }) {
  return <img src={`./clubes/${clubes[id].escudo}.png`} alt="" className="shrink-0 object-contain" style={{ width: size, height: size }} />
}

function Icono({ d, className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  )
}

function Estado({ hora = '23:03' }) {
  return (
    <div className="flex items-center justify-between pt-4 text-[14px] font-semibold text-white">
      <span>{hora}</span>
      <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-sm bg-white/90" /><span className="h-3 w-6 rounded-[4px] border-2 border-white/90" /></span>
    </div>
  )
}

// ---------- Ingreso ----------
function Ingreso({ marca }) {
  const c = marca.color
  const campo = 'flex items-center rounded-xl border border-white/25 bg-white/10 px-4 py-3.5 text-[14px] text-white/60'
  return (
    <div className="flex flex-col px-6 text-white" style={{ height: 780, background: fondo(c) }}>
      <Estado hora="9:41" />
      <div className="mt-16 flex flex-col items-center">
        <EscudoLiga marca={marca} blanco className={marca.logoBlanco ? 'h-24 w-44' : 'h-20 w-20'} />
        <p className="mt-5 text-center text-[22px] font-bold">Ingresá a {marca.nombre}</p>
      </div>
      <p className="mt-10 text-[13px] font-semibold">Documento</p>
      <div className={`${campo} mt-2 gap-3`}>
        <span className="font-semibold text-white">DNI ⌄</span>
        <span className="h-5 w-px bg-white/30" />
        Número, sin puntos
      </div>
      <p className="mt-5 text-[13px] font-semibold">Contraseña</p>
      <div className={`${campo} mt-2 justify-between`}>
        Tu contraseña <Icono d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" className="h-4 w-4" />
      </div>
      <p className="mt-3 text-right text-[12px] font-semibold">¿Olvidaste tu contraseña?</p>
      <span className="mt-8 rounded-xl bg-white py-3.5 text-center text-[15px] font-semibold" style={{ color: c }}>
        Ingresar
      </span>
      <p className="mt-5 text-center text-[13px] text-white/80">
        ¿Primera vez? <b className="text-white">Registrate</b>
      </p>
    </div>
  )
}

// ---------- Inicio (home) ----------
const historias = ['moron', 'kimberley', 'villaluro', 'pacifico', 'allboys']

function Inicio({ marca }) {
  const c = marca.color
  return (
    <div className="flex flex-col bg-[#f3f5f9] text-[#1f2433]" style={{ minHeight: 780 }}>
      {/* Barra de arriba con la marca */}
      <div className="px-4 pb-4" style={{ background: fondo(c) }}>
        <Estado />
        <div className="mt-4 flex items-center gap-3 text-white">
          <EscudoLiga marca={marca} blanco className={marca.logoBlanco ? 'h-9 w-12' : 'h-9 w-9'} />
          <span className="flex flex-1 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-[14px] text-white/70">
            <Icono d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4" className="h-4 w-4" /> Buscar
          </span>
          <span className="relative">
            <Icono d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0" className="h-6 w-6" />
            <span className="absolute -top-0.5 right-0 h-2 w-2 rounded-full bg-[#ff4d4f]" />
          </span>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#f1c9a5] text-[13px] font-bold text-[#7a4a2a]">TG</span>
        </div>
      </div>

      {/* Historias de los clubes */}
      <div className="flex gap-3 overflow-hidden px-4 pt-4 text-[11px]">
        <div className="flex w-[62px] shrink-0 flex-col items-center gap-1.5">
          <span className="relative grid h-[58px] w-[58px] place-items-center rounded-full bg-[#dfe3ea] ring-2 ring-white">
            <Icono d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6" className="h-7 w-7 text-white" />
            <span className="absolute right-0 bottom-0 grid h-5 w-5 place-items-center rounded-full text-[14px] leading-none font-bold text-white ring-2 ring-white" style={{ background: c }}>+</span>
          </span>
          Tu historia
        </div>
        {historias.map((id) => (
          <div key={id} className="flex w-[62px] shrink-0 flex-col items-center gap-1.5">
            <span className="grid h-[58px] w-[58px] place-items-center rounded-full bg-white p-[3px] ring-2" style={{ '--tw-ring-color': c }}>
              <Escudo id={id} size={42} />
            </span>
            <span className="w-full truncate text-center">{clubes[id].nombre}</span>
          </div>
        ))}
      </div>

      {/* Mis partidos */}
      <div className="mt-5 flex items-center justify-between px-4">
        <b className="text-[17px]">Mis partidos</b>
        <span className="text-[13px] font-semibold" style={{ color: c }}>Ver más →</span>
      </div>
      <div className="mx-4 mt-3 rounded-2xl p-4 text-white shadow-lg" style={{ background: fondo(c) }}>
        <div className="flex items-start gap-2.5">
          <EscudoLiga marca={marca} blanco className={marca.logoBlanco ? 'h-8 w-10' : 'h-8 w-8'} />
          <div className="flex-1">
            <p className="text-[14px] font-bold">Liga de Honor A</p>
            <p className="text-[11px] text-white/75">Torneo Apertura · Fecha 7</p>
          </div>
          <span className="rounded-full bg-[#1e7b34] px-2.5 py-1 text-[11px] font-semibold">Finalizado</span>
        </div>
        <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center text-center">
          <span className="flex flex-col items-center gap-1.5 text-[11px]"><span className="rounded-full bg-white p-1"><Escudo id="villaluro" size={44} /></span>Amigos de Villa Luro</span>
          <span>
            <span className="block text-[11px] text-white/75">Sáb 4 Oct</span>
            <span className="block text-[30px] font-bold">1 - 2</span>
            <span className="block text-[11px] text-white/75">Primera Masculino</span>
          </span>
          <span className="flex flex-col items-center gap-1.5 text-[11px] font-bold"><span className="rounded-full bg-white p-1"><Escudo id="moron" size={44} /></span>Deportivo Morón</span>
        </div>
        <span className="mt-4 block rounded-xl border border-white/30 bg-white/10 py-2.5 text-center text-[14px] font-semibold">☰ Ver resumen</span>
      </div>

      {/* Cara a cara */}
      <div className="mx-4 mt-4 rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <b className="text-[15px]">Cara a cara</b>
            <p className="text-[11px] text-[#8a90a2]">Análisis vs Amigos de Villa Luro</p>
          </div>
          <span className="flex items-center gap-1.5 text-[11px] text-[#8a90a2]"><Escudo id="villaluro" size={24} />vs<Escudo id="moron" size={24} /></span>
        </div>
        <div className="mt-3 border-t border-[#e9ebf2] pt-3">
          <b className="text-[15px]">Historial</b>
          <p className="text-[11px] text-[#8a90a2]">5 partidos</p>
          <div className="mt-2 grid grid-cols-[30px_1fr_1fr_1fr_30px] items-center text-center">
            <Escudo id="villaluro" size={26} />
            {[['1', 'Victorias'], ['1', 'Empates'], ['3', 'Victorias']].map(([n, l], i) => (
              <span key={i}><b className="block text-[20px]">{n}</b><span className="text-[11px] text-[#8a90a2]">{l}</span></span>
            ))}
            <Escudo id="moron" size={26} />
          </div>
        </div>
        <div className="mt-3 border-t border-[#e9ebf2] pt-3">
          <b className="text-[15px]">Último enfrentamiento</b>
          <p className="text-[11px] text-[#8a90a2]">Clausura 2026</p>
          <div className="mt-2 flex items-center gap-3 rounded-xl border border-[#e9ebf2] p-3 text-[13px]">
            <span className="w-14 text-center text-[11px] text-[#8a90a2]">Sáb 18/10<br />20:00</span>
            <span className="flex flex-1 flex-col gap-1.5">
              <span className="flex items-center gap-2"><Escudo id="villaluro" size={18} /><span className="flex-1">Amigos de Villa Luro</span>1</span>
              <span className="flex items-center gap-2 font-bold"><Escudo id="moron" size={18} /><span className="flex-1">Deportivo Morón</span>3</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

// ---------- Menú ----------
const secciones = [
  ['Mi liga', [
    ['liga', null],
    ['Clubes', 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'],
    ['Sedes', 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'],
    ['Sponsors', 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z'],
    ['Boletines', 'M4 20l6-6M14 4l6 6-8 8-6-6z'],
    ['Documentos', 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7'],
    ['Contacto', 'M4 5h16v11H8l-4 4z'],
  ]],
  ['Mi club', [
    ['Cambiar rol', 'M4 8h14l-3-3M20 16H6l3 3'],
    ['club', null],
    ['Credenciales', 'M3 6h18v12H3zM7 10h5M7 14h8'],
  ]],
  ['General', [
    ['Notificaciones', 'M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0'],
    ['Configuración', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-1-3-2 .3-1.4-1.4.3-2-3-1-1 2h-2l-1-2-3 1 .3 2L6.8 7.3 4.8 7l-1 3 2 1v2l-2 1 1 3 2-.3 1.4 1.4-.3 2 3 1 1-2h2l1 2 3-1-.3-2 1.4-1.4 2 .3 1-3-2-1z'],
    ['Términos y privacidad', 'M6 3h9l4 4v14H6zM14 3v5h5'],
  ]],
]

function Menu({ marca }) {
  return (
    <div className="flex flex-col px-5 text-white" style={{ minHeight: 780, background: fondo(marca.color) }}>
      <Estado />
      <div className="mt-5 flex items-center justify-between">
        <b className="text-[22px]">Menú</b>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-[18px]">✕</span>
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-3.5">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-[#f1c9a5] text-[15px] font-bold text-[#7a4a2a]">TG</span>
        <span className="flex-1">
          <b className="block text-[15px]">Tomás González</b>
          <span className="text-[12px] text-white/75">Jugador · Deportivo Morón</span>
        </span>
        <span className="text-white/70">›</span>
      </div>
      {secciones.map(([titulo, items]) => (
        <div key={titulo} className="mt-4">
          <p className="text-[12px] font-semibold text-white/60">{titulo}</p>
          {items.map(([nombre, d]) => (
            <div key={nombre} className="flex items-center gap-3 py-[7px] text-[14px] font-medium">
              {nombre === 'liga' ? (
                <><EscudoLiga marca={marca} blanco className="h-5 w-5" />{marca.nombre}</>
              ) : nombre === 'club' ? (
                <><Escudo id="moron" size={20} />Deportivo Morón<span className="ml-auto text-white/60">›</span></>
              ) : (
                <><Icono d={d} />{nombre}<span className="ml-auto text-white/60">›</span></>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default function AppLiga({ marca, vista = 'inicio' }) {
  const Pantalla = { ingreso: Ingreso, menu: Menu }[vista] || Inicio
  return (
    <div className="overflow-hidden text-left font-[Inter,Roboto,Arial,sans-serif]" style={{ height: 780 }}>
      <Pantalla marca={marca} />
    </div>
  )
}
