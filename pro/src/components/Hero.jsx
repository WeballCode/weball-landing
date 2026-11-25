import { useEffect, useState } from 'react'
import PanelVivo, { CAMBIOS } from './PanelVivo.jsx'
import AppLiga from './AppLiga.jsx'
import { Celular, Notebook } from './Dispositivos.jsx'
import { prefersReducedMotion, Reveal, useInView } from './motion.jsx'
import { abrirAgenda, agendaLink, contactoLink } from '../links.js'
import { marcas } from '../marcas.js'
import { Boton } from './ui.jsx'

// Portada de WeballPro: el sistema de las grandes ligas, con la marca de cada liga.
// La notebook muestra el panel (partidos de la fecha → finalizados → tabla) y el celular, la app de la liga.
// En cada vuelta cambia la marca (nombre y color): es el mismo sistema con la marca de cada uno.
const INICIO = -1200
const FIN = CAMBIOS.resultadosTabla + 3200

export default function Hero() {
  const [ref, inView] = useInView({ threshold: 0.2 })
  const quieto = prefersReducedMotion()
  const [m, setM] = useState(0)
  const [d, setD] = useState(quieto ? FIN : INICIO)

  useEffect(() => {
    if (!inView || quieto) return
    const t0 = performance.now()
    const id = setInterval(() => {
      const now = INICIO + performance.now() - t0
      if (now >= FIN) {
        clearInterval(id)
        setM((x) => (x + 1) % marcas.length)
        setD(INICIO)
      } else setD(now)
    }, 50)
    return () => clearInterval(id)
  }, [inView, quieto, m])

  const elegir = (i) => {
    setM(i)
    setD(INICIO)
  }
  const marca = marcas[m]

  return (
    <section id="inicio" className="overflow-hidden bg-white pt-12">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-20 text-center sm:px-6 sm:pt-24 sm:pb-28">
        <Reveal as="p" className="texto-ia text-[1.05rem] font-semibold sm:text-xl">
          WeballPro · Para federaciones
        </Reveal>

        <h1 className="mx-auto mt-3 max-w-5xl text-[2.6rem] leading-[1.03] font-bold tracking-[-0.035em] text-balance sm:text-7xl lg:text-[5.2rem]">
          <Reveal as="span" delay={100} className="block">
            El sistema de las grandes ligas.
          </Reveal>
          <Reveal as="span" delay={200} className="block pb-[0.08em]">
            <span className="texto-ia">Con tu marca.</span>
          </Reveal>
        </h1>

        <Reveal as="p" delay={320} className="mx-auto mt-6 max-w-2xl text-[1.2rem] leading-relaxed font-medium text-pretty text-gris sm:text-[1.4rem]">
          Tu sistema, tu app y tu web, con el nombre y los colores de tu liga. Fichajes a medida, torneos con cualquier formato, resultados desde la cancha y Tribunal IA.
        </Reveal>

        <Reveal delay={440} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Boton href={agendaLink} onClick={abrirAgenda} target="_blank" rel="noopener noreferrer">Quiero ver mi liga funcionando</Boton>
          <Boton href={contactoLink} target="_blank" rel="noopener noreferrer" claro>Contactar</Boton>
        </Reveal>

        {/* La notebook con el panel y el celular con la app, los dos con la marca de la liga */}
        <Reveal delay={560} className="relative mx-auto mt-16 max-w-5xl sm:mt-20">
          <div ref={ref} className="relative">
            <Notebook className="mx-[4%] sm:mr-[21%] sm:ml-0">
              <PanelVivo slug="resultados" d={d} marca={marca} />
            </Notebook>
            <Celular className="absolute right-0 bottom-[-6%] hidden w-[25%] sm:block">
              <AppLiga marca={marca} />
            </Celular>
          </div>

          {/* Las marcas de ejemplo: se puede tocar una para verla */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:mt-16">
            {marcas.map((x, i) => (
              <button
                key={x.nombre}
                type="button"
                onClick={() => elegir(i)}
                className={`flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${i === m ? 'bg-marino text-blanco' : 'bg-fondo text-gris hover:text-tinta'}`}
              >
                <span className="h-3 w-3 rounded-full" style={{ background: x.color }} />
                {x.nombre}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-gris">El mismo sistema, con la marca de cada liga.</p>
        </Reveal>
      </div>
    </section>
  )
}
