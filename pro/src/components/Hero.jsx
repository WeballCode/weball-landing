import PanelInicio from './PanelInicio.jsx'
import { IconoApp, SelectorMarcas, useMarcaQueCambia } from './Marca.jsx'
import AppLiga from './AppLiga.jsx'
import { Celular, Notebook } from './Dispositivos.jsx'
import { Reveal, useInView } from './motion.jsx'
import { abrirAgenda, agendaLink, contactoLink } from '../links.js'
import { marcas } from '../marcas.js'
import { Boton } from './ui.jsx'

// Portada de WeballPro: el sistema para las grandes ligas, con la marca de cada liga.
// La notebook muestra el inicio del sistema, el celular el ingreso a la app y al lado está el ícono de la app.
// Cada unos segundos cambia la marca (nombre y color): es el mismo sistema con la marca de cada uno.

export default function Hero() {
  const [ref, inView] = useInView({ threshold: 0.2 })
  const [m, setM] = useMarcaQueCambia(inView)

  const marca = marcas[m]

  return (
    <section id="inicio" className="overflow-hidden bg-white pt-12">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-20 text-center sm:px-6 sm:pt-24 sm:pb-28">
        <Reveal as="p" className="texto-ia text-[1.05rem] font-semibold sm:text-xl">
          WeballPro
        </Reveal>

        <h1 className="mx-auto mt-3 max-w-5xl text-[2.6rem] leading-[1.03] font-bold tracking-[-0.035em] text-balance sm:text-7xl lg:text-[5.2rem]">
          <Reveal as="span" delay={100} className="block">
            El sistema para las grandes ligas,
          </Reveal>
          <Reveal as="span" delay={200} className="block pb-[0.08em]">
            <span className="texto-ia">con tu marca</span>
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
            <Notebook className="mr-[24%] ml-[2%] sm:mr-[24%] sm:ml-[3%]">
              <PanelInicio marca={marca} />
            </Notebook>
            <Celular className="absolute right-[12%] bottom-[-10%] w-[26%] sm:right-[9%] sm:bottom-[-7%] sm:w-[22%]">
              <AppLiga marca={marca} vista="ingreso" />
            </Celular>
            {/* Ícono de la app, como en la pantalla del celular */}
            <IconoApp marca={marca} className="absolute right-0 bottom-[-14%] w-[11%] sm:bottom-[-8%] sm:w-[8%]" />
          </div>
          {/* Las marcas de ejemplo: se puede tocar una para verla */}
          <SelectorMarcas actual={m} elegir={setM} className="mt-12 sm:mt-16" />
          <p className="mt-3 text-sm text-gris">El mismo sistema, con la marca de cada liga.</p>
        </Reveal>
      </div>
    </section>
  )
}
