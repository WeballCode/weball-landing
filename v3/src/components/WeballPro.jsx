// Sección que lleva a WeballPro (/pro/): la versión con marca blanca para federaciones y ligas grandes.
import { proLink } from '../links.js'
import { Reveal } from './motion.jsx'
import { Boton } from './ui.jsx'

export default function WeballPro() {
  return (
    <section id="weballpro" className="scroll-mt-12 bg-white text-tinta">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
        <Reveal className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-fondo p-7 sm:p-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="text-center lg:text-left">
            <p className="flex items-center justify-center gap-2 lg:justify-start">
              <span className="text-sm font-bold tracking-[0.2em] text-gris uppercase">Para federaciones</span>
              <span className="rounded-md bg-marino px-1.5 py-0.5 text-[11px] font-bold tracking-wide text-blanco">PRO</span>
            </p>
            <h2 className="mt-4 text-[2.2rem] leading-[1.05] font-bold tracking-[-0.03em] text-balance sm:text-5xl">
              ¿Tu liga es grande? <span className="texto-ia">WeballPro.</span>
            </h2>
            <p className="mt-5 text-[1.15rem] leading-relaxed font-medium text-pretty text-gris sm:text-[1.25rem]">
              El sistema para las grandes ligas, con tu marca: tu app y tu web con el nombre y los colores de tu liga,
              fichajes a medida, todos los formatos de torneo, resultados desde la app y Tribunal IA.
            </p>
            <div className="mt-8">
              <Boton href={proLink}>Conocer WeballPro</Boton>
            </div>
          </div>
          <a href={proLink} aria-label="Conocer WeballPro" className="block">
            <img
              src="./weballpro.png"
              alt="WeballPro: la app de la liga con su propia marca"
              className="w-full rounded-2xl shadow-[0_20px_50px_-20px_rgba(3,37,54,0.35)]"
              loading="lazy"
            />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
