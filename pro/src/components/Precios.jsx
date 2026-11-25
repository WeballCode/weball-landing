// Precios (de la V2 de Gui): WeballPro completo se paga por jugador. Para cambiar el precio, tocá PRECIO_ANUAL.
import { Reveal } from './motion.jsx'
import { abrirAgenda, agendaLink } from '../links.js'
import { Boton, Lead, Section, Title } from './ui.jsx'

const PRECIO_ANUAL = 6 // USD por jugador al año
const PRECIO_MES = PRECIO_ANUAL / 12 // 0,50
const usd = (n, dec = 0) => n.toLocaleString('es-AR', { minimumFractionDigits: dec, maximumFractionDigits: dec })

const incluye = [
  'Sistema, app y web con tu marca',
  'Fichajes a medida y credencial digital',
  'Torneos, fixture y tablas',
  'Programación de partidos',
  'Planillas y asignación de árbitros',
  'Carga de resultados desde la app',
  'Tribunal IA',
  'Avisos a jugadores y clubes',
]

export default function Precios() {
  return (
    <Section id="precios">
      <Reveal as="p" className="texto-ia mx-auto w-fit text-sm font-bold tracking-[0.2em] uppercase">
        Precios
      </Reveal>
      <Title className="mt-3">Crece con tu liga.</Title>
      <Lead>WeballPro completo se paga por jugador. Si sólo necesitás algunos procesos, te cotizamos esos.</Lead>

      <div className="mx-auto mt-14 grid max-w-5xl items-stretch gap-6 lg:grid-cols-2">
        {/* El precio */}
        <Reveal delay={100} className="flex flex-col rounded-[1.6rem] bg-marino p-7 text-blanco sm:p-9">
          <p className="text-sm font-semibold text-celeste">Por jugador</p>
          <p className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-bruma">USD</span>
            <span className="text-7xl leading-none font-bold tracking-tight tabular-nums sm:text-8xl">{usd(PRECIO_MES, 2)}</span>
            <span className="text-lg font-semibold text-bruma">/ mes</span>
          </p>
          <p className="mt-3 text-lg font-semibold">USD {usd(PRECIO_ANUAL)} al año por jugador</p>
          <div className="mt-6 border-t border-linea pt-5 leading-relaxed text-bruma">
            Lo paga <b className="text-blanco">cada jugador</b> cuando activa su credencial digital de juego. Si la liga prefiere, lo puede pagar ella.
          </div>
          <p className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-6 text-sm font-semibold text-celeste">
            <span>Incluye todo</span>
            <span>En dólares</span>
            <span>En Argentina, por Mercado Pago</span>
          </p>
        </Reveal>

        {/* Qué incluye */}
        <Reveal delay={200} className="flex flex-col rounded-[1.6rem] bg-fondo p-7 sm:p-9">
          <p className="font-semibold">Qué incluye</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {incluye.map((x) => (
              <li key={x} className="flex items-start gap-3 text-[1.05rem]">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-celeste text-[11px] font-bold text-marino">✓</span>
                {x}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-7">
            <Boton href={agendaLink} onClick={abrirAgenda} target="_blank" rel="noopener noreferrer">Consultá por tu liga</Boton>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
