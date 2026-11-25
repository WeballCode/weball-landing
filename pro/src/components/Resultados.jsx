import { useEffect, useState } from 'react'
import { clubes } from '../tareas.js'
import { Celular } from './Dispositivos.jsx'
import { prefersReducedMotion, Reveal, useInView } from './motion.jsx'
import { Lead, Section, Title } from './ui.jsx'

// Carga de resultados vía app: el árbitro suma goles y tarjetas desde el celular, envía la planilla
// y todo queda actualizado. Los eventos son de ejemplo.
const eventos = [
  { min: "8'", tipo: 'gol', equipo: 'a', jugador: 'M. Gómez' },
  { min: "15'", tipo: 'amarilla', equipo: 'b', jugador: 'L. Fernández' },
  { min: "22'", tipo: 'gol', equipo: 'b', jugador: 'J. Ruiz' },
  { min: "31'", tipo: 'gol', equipo: 'a', jugador: 'F. Díaz' },
  { min: "38'", tipo: 'roja', equipo: 'b', jugador: 'L. Fernández' },
]
const PASO = 1100
const ENVIO = eventos.length * PASO + 600
const FIN = ENVIO + 4200

const iconos = {
  gol: <span className="grid h-5 w-5 place-items-center rounded-full bg-[#1f2433] text-[10px] text-white">⚽</span>,
  amarilla: <span className="inline-block h-5 w-3.5 rounded-[3px] bg-[#f5c518]" />,
  roja: <span className="inline-block h-5 w-3.5 rounded-[3px] bg-[#d33]" />,
}

function Escudo({ id }) {
  return <img src={`./clubes/${clubes[id].escudo}.png`} alt="" className="h-12 w-12 object-contain" />
}

function AppArbitro({ t }) {
  const vistos = eventos.filter((_, i) => t >= (i + 1) * PASO)
  const goles = (e) => vistos.filter((x) => x.tipo === 'gol' && x.equipo === e).length
  const enviado = t >= ENVIO
  return (
    <div className="flex flex-col bg-[#f3f5f9] text-left font-[Inter,Roboto,Arial,sans-serif] text-[#1f2433]" style={{ height: 780 }}>
      <div className="bg-[#1b74b8] px-5 pt-12 pb-5 text-white">
        <p className="text-[12px] opacity-80">Planilla del partido · Primera</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex w-20 flex-col items-center gap-1 text-[12px] font-semibold"><span className="rounded-full bg-white p-1"><Escudo id="boca" /></span>Boca</div>
          <div className="text-[40px] font-bold tabular-nums">{goles('a')} – {goles('b')}</div>
          <div className="flex w-20 flex-col items-center gap-1 text-[12px] font-semibold"><span className="rounded-full bg-white p-1"><Escudo id="river" /></span>River</div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="grid grid-cols-3 gap-2 text-[12px] font-semibold">
          {['+ Gol', '+ Tarjeta', '+ Informe'].map((b) => (
            <span key={b} className="rounded-xl bg-white py-2.5 text-center shadow-sm">{b}</span>
          ))}
        </div>
        <div className="mt-3 flex flex-col gap-2">
          {vistos.map((e) => (
            <div key={e.min} className="msg-in flex items-center gap-3 rounded-xl bg-white px-3 py-2.5 text-[14px] shadow-sm">
              <span className="w-8 text-[12px] font-bold text-[#8a90a2]">{e.min}</span>
              {iconos[e.tipo]}
              <span className="flex-1 font-medium">{e.jugador}</span>
              <span className="text-[12px] text-[#8a90a2]">{e.equipo === 'a' ? 'Boca' : 'River'}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto">
          {enviado ? (
            <div className="msg-in rounded-xl bg-[#e7f7ec] px-4 py-3 text-[13px] text-[#1e7b34]">
              <p className="font-bold">✓ Planilla enviada</p>
              <p className="mt-1">Tabla, goleadores y suspendidos actualizados. Avisamos a los dos equipos.</p>
            </div>
          ) : (
            <span className="block rounded-xl bg-[#1b74b8] py-3 text-center text-[14px] font-semibold text-white">Enviar planilla</span>
          )}
        </div>
      </div>
    </div>
  )
}

const puntos = [
  { titulo: 'Cada gol y cada tarjeta', texto: 'Se guardan por jugador y alimentan goleadores, tarjetas y suspendidos.' },
  { titulo: 'Sanciones automáticas', texto: 'La doble amarilla y las amarillas acumuladas generan su sanción solas.' },
  { titulo: 'Al instante en tu app y tu web', texto: 'Tablas y goleadores por categoría, publicados apenas termina el partido.' },
  { titulo: 'Historial de cada cambio', texto: 'Quién cambió qué y cuándo: marcador, estado, árbitro y sede, con el antes y el después.' },
]

export default function Resultados() {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const quieto = prefersReducedMotion()
  const [vuelta, setVuelta] = useState(0)
  const [t, setT] = useState(quieto ? FIN : 0)

  useEffect(() => {
    if (!inView || quieto) return
    const t0 = performance.now()
    const id = setInterval(() => {
      const now = performance.now() - t0
      if (now >= FIN) {
        clearInterval(id)
        setT(0)
        setVuelta((v) => v + 1)
      } else setT(now)
    }, 80)
    return () => clearInterval(id)
  }, [inView, quieto, vuelta])

  return (
    <Section id="resultados">
      <div className="mx-auto grid max-w-5xl items-center gap-14 lg:grid-cols-[1fr_340px]">
        <div className="text-center lg:text-left">
          <Reveal as="p" className="texto-ia mx-auto w-fit text-sm font-bold tracking-[0.2em] uppercase lg:mx-0">
            Resultados
          </Reveal>
          <Reveal as="h2" className="mt-3 text-[2.5rem] leading-[1.05] font-bold tracking-[-0.03em] text-balance sm:text-6xl">
            Resultados desde la cancha.
          </Reveal>
          <Reveal as="p" delay={100} className="mt-5 text-[1.2rem] leading-relaxed font-medium text-pretty text-gris sm:text-[1.35rem]">
            El árbitro carga goles y tarjetas desde la app. Nadie vuelve a tipear una planilla.
          </Reveal>
          <div className="mt-10 grid gap-x-8 gap-y-6 text-left sm:grid-cols-2">
            {puntos.map((p, i) => (
              <Reveal key={p.titulo} delay={i * 70}>
                <h3 className="text-lg font-semibold tracking-tight">{p.titulo}</h3>
                <p className="mt-1.5 leading-relaxed text-gris">{p.texto}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={150} className="mx-auto w-[260px] sm:w-[300px] lg:w-full">
          <div ref={ref}>
            <Celular>
              <AppArbitro key={vuelta} t={t} />
            </Celular>
          </div>
        </Reveal>
      </div>
      <Reveal className="mt-12 text-center">
        <a href="./resultados.html" className="group inline-flex items-center gap-1 text-[1.05rem] font-medium hover:underline text-accion">
          Ver cómo funciona <span aria-hidden="true" className="transition group-hover:translate-x-0.5">›</span>
        </a>
      </Reveal>
    </Section>
  )
}
