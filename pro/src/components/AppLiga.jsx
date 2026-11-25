import { clubes, fecha1 } from '../tareas.js'
import { EscudoLiga } from './Marca.jsx'

// La app de la liga en el celular, con su nombre y su color (marca blanca). Se dibuja a 360 px de ancho.
// `vista`: 'ingreso' (pantalla de ingreso), 'inicio' (próximo partido y resultados) o 'credencial' (credencial digital).
function Escudo({ id, size = 22 }) {
  return <img src={`./clubes/${clubes[id].escudo}.png`} alt="" className="shrink-0 object-contain" style={{ width: size, height: size }} />
}

// Pantalla de ingreso de la app, copiada de la app real: fondo con el color de la liga, su logo, DNI y contraseña
function Ingreso({ marca }) {
  const c = marca.color
  const campo = 'flex items-center rounded-xl border border-white/25 bg-white/10 px-4 py-3.5 text-[14px] text-white/60'
  return (
    <div
      className="flex flex-col px-6 text-left font-[Inter,Roboto,Arial,sans-serif] text-white transition-[background] duration-700"
      style={{ height: 780, background: `linear-gradient(180deg, ${c}, color-mix(in srgb, ${c} 45%, #021a28))` }}
    >
      <div className="flex items-center justify-between pt-4 text-[14px] font-semibold">
        <span>9:41</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-sm bg-white/90" /><span className="h-3 w-6 rounded-[4px] border-2 border-white/90" /></span>
      </div>
      <div className="mt-16 flex flex-col items-center">
        <EscudoLiga marca={marca} blanco className="h-20 w-20" />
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
        Tu contraseña <span>👁</span>
      </div>
      <p className="mt-3 text-right text-[12px] font-semibold">¿Olvidaste tu contraseña?</p>
      <span className="mt-8 rounded-xl bg-white py-3.5 text-center text-[15px] font-semibold transition-colors duration-700" style={{ color: c }}>
        Ingresar
      </span>
      <p className="mt-5 text-center text-[13px] text-white/80">
        ¿Primera vez? <b className="text-white">Registrate</b>
      </p>
    </div>
  )
}

export default function AppLiga({ marca, vista = 'inicio' }) {
  const c = marca.color
  if (vista === 'ingreso') return <Ingreso marca={marca} />
  return (
    <div className="flex flex-col bg-[#f3f5f9] text-left font-[Inter,Roboto,Arial,sans-serif] text-[#1f2433]" style={{ height: 780 }}>
      {/* Encabezado con la marca de la liga */}
      <div className="px-5 pt-12 pb-6 text-white transition-colors duration-700" style={{ background: c }}>
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-[15px] font-black transition-colors duration-700" style={{ color: c }}>
            {marca.sigla}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[18px] font-bold">{marca.nombre}</p>
            <p className="text-[12px] opacity-80">Temporada 2027</p>
          </div>
        </div>
        <div className="mt-5 flex gap-2 text-[13px] font-semibold">
          {['Partidos', 'Tablas', 'Credencial'].map((t) => {
            const on = vista === 'credencial' ? t === 'Credencial' : t === 'Partidos'
            return (
              <span key={t} className={`rounded-full px-3.5 py-1.5 ${on ? 'bg-white' : 'bg-white/15'}`} style={on ? { color: c } : undefined}>
                {t}
              </span>
            )
          })}
        </div>
      </div>

      {vista === 'credencial' ? (
        <div className="p-5">
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="flex items-center justify-between px-4 py-3 text-[12px] font-bold text-white transition-colors duration-700" style={{ background: c }}>
              <span>CREDENCIAL DIGITAL</span>
              <span>{marca.sigla}</span>
            </div>
            <div className="flex gap-4 p-4">
              <div className="h-24 w-20 shrink-0 rounded-lg bg-gradient-to-b from-[#dfe5ee] to-[#c3ccd9]" />
              <div className="min-w-0 text-[13px]">
                <p className="text-[16px] font-bold">Martín Gómez</p>
                <p className="mt-1 text-[#6b7280]">DNI 44.123.456</p>
                <p className="mt-1 flex items-center gap-1.5"><Escudo id="boca" size={18} />Boca Juniors</p>
                <p className="mt-1 text-[#6b7280]">Primera · Masculino</p>
              </div>
            </div>
            <div className="flex items-center gap-2 border-t border-[#e9ebf2] px-4 py-3 text-[13px] font-semibold text-[#1e7b34]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#1e7b34]" /> Habilitado para jugar
            </div>
          </div>
          <p className="mt-4 text-center text-[12px] text-[#8a90a2]">Se muestra en la puerta de la cancha.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3 p-5">
          <p className="text-[12px] font-bold text-[#8a90a2]">PRÓXIMO PARTIDO</p>
          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between text-[14px] font-semibold">
              <span className="flex items-center gap-2"><Escudo id="sanlorenzo" />San Lorenzo</span>
              <span className="text-[12px] text-[#8a90a2]">vs</span>
              <span className="flex items-center gap-2">Huracán<Escudo id="huracan" /></span>
            </div>
            <p className="mt-3 text-center text-[12px] font-semibold transition-colors duration-700" style={{ color: c }}>Sáb 21/03 · 10:30 · Cancha 1</p>
          </div>
          <p className="mt-2 text-[12px] font-bold text-[#8a90a2]">ÚLTIMOS RESULTADOS</p>
          <div className="rounded-2xl bg-white px-4 shadow-sm">
            {fecha1.slice(0, 3).map((m) => (
              <div key={m.a} className="flex flex-col gap-1.5 border-b border-[#e9ebf2] py-3 text-[14px] last:border-0">
                <span className="flex items-center gap-2"><Escudo id={m.a} /><span className="flex-1">{clubes[m.a].nombre}</span><b>{m.ga}</b></span>
                <span className="flex items-center gap-2"><Escudo id={m.b} /><span className="flex-1">{clubes[m.b].nombre}</span><b>{m.gb}</b></span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
