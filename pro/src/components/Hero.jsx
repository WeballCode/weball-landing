import { useEffect, useState } from 'react'
import PanelInicio from './PanelInicio.jsx'
import { IconoApp } from './Marca.jsx'
import AppLiga from './AppLiga.jsx'
import { Celular, Notebook } from './Dispositivos.jsx'
import { prefersReducedMotion, Reveal, useInView } from './motion.jsx'
import { abrirAgenda, agendaLink, contactoLink } from '../links.js'
import { marcas } from '../marcas.js'
import { Boton } from './ui.jsx'

// Portada de WeballPro: el sistema de las grandes ligas, con la marca de cada liga.
// La notebook muestra el inicio del sistema, el celular el ingreso a la app y al lado está el ícono de la app.
// Cada unos segundos cambia la marca (nombre y color): es el mismo sistema con la marca de cada uno.
const CADA = 4500

export default function Hero() {
  const [ref, inView] = useInView({ threshold: 0.2 })
  const quieto = prefersReducedMotion()
  const [m, setM] = useState(0)
  useEffect(() => {
    if (!inView || quieto) return
    const id = setTimeout(() => setM((x) => (x + 1) % marcas.length), CADA)
    return () => clearTimeout(id)
  }, [inView, quieto, m])

  const marca = marcas[m]

  return (
    <section id="inicio" className="overflow-hidden bg-white pt-12">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-20 text-center sm:px-6 sm:pt-24 sm:pb-28">
        <Reveal as="p" className="texto-ia text-[1.05rem] font-semibold sm:text-xl">
          WeballPro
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
          Tu sistema y tu app, con el nombre y los colores de tu liga.
        </Reveal>

        <Reveal delay={440} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Boton href={agendaLink} onClick={abrirAgenda} target="_blank" rel="noopener noreferrer">Quiero ver mi liga funcionando</Boton>
          <Boton href={contactoLink} target="_blank" rel="noopener noreferrer" claro>Contactar</Boton>
        </Reveal>

        {/* La notebook con el panel y el celular con la app, los dos con la marca de la liga */}
        <Reveal delay={560} className="relative mx-auto mt-14 max-w-[52rem] sm:mt-16">
          <div ref={ref} className="relative">
            <Notebook className="mr-[14%] ml-[5%] sm:mr-[17%] sm:ml-[6%]">
              <PanelInicio marca={marca} />
            </Notebook>
            <Celular className="absolute right-0 bottom-[-10%] w-[26%] sm:bottom-[-7%] sm:w-[22%]">
              <AppLiga marca={marca} vista="ingreso" />
            </Celular>
            {/* Ícono de la app, como en la pantalla del celular */}
            <IconoApp marca={marca} className="absolute bottom-[-14%] left-[2%] w-[15%] sm:bottom-[-7%] sm:left-[-3%] sm:w-[9%]" />
          </div>

          {/* Las marcas de ejemplo: se puede tocar una para verla */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:mt-16">
            {marcas.map((x, i) => (
              <button
                key={x.nombre}
                type="button"
                onClick={() => setM(i)}
                className={`flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${i === m ? 'bg-marino text-blanco' : 'bg-fondo text-gris hover:text-tinta'}`}
              >
                <img src={x.logo} alt="" className="h-5 w-5 object-contain" />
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
