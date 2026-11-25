// Los otros 4 procesos de una liga (programación, planillas, árbitros y comunicación), en corto.
// Textos de src/procesos/<slug>.js (de la V2 de Gui); cada tarjeta lleva a la página de su proceso.
import { procesoHref } from '../procesos.js'
import { Reveal } from './motion.jsx'
import { Lead, Section, Title } from './ui.jsx'
import programacion from '../procesos/programacion.js'
import planillas from '../procesos/planillas.js'
import arbitros from '../procesos/arbitros.js'
import comunicacion from '../procesos/comunicacion.js'

const tarjetas = [
  { slug: 'programacion', nombre: 'Programación', d: 'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4', t: programacion },
  { slug: 'planillas', nombre: 'Planillas', d: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7', t: planillas },
  { slug: 'arbitros', nombre: 'Árbitros', d: 'M5 21V4M5 4h11l-2 4 2 4H5', t: arbitros },
  { slug: 'comunicacion', nombre: 'Comunicación', d: 'M4 5h16v11H8l-4 4z', t: comunicacion },
]

export default function MasProcesos() {
  return (
    <Section id="procesos">
      <Reveal as="p" className="texto-ia mx-auto w-fit text-sm font-bold tracking-[0.2em] uppercase">
        Y toda la temporada
      </Reveal>
      <Title className="mt-3">Todo lo que pasa entre fecha y fecha.</Title>
      <Lead>Los 8 procesos de una liga, conectados. Cada uno se contrata por separado.</Lead>

      <div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2">
        {tarjetas.map((x, i) => (
          <Reveal key={x.slug} delay={i * 80}>
            <a href={procesoHref(x.slug)} className="group flex h-full flex-col rounded-[1.6rem] bg-fondo p-7 transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgba(3,38,57,0.35)]">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-celeste text-marino">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={x.d} /></svg>
              </span>
              <p className="mt-5 text-[13px] font-semibold text-accion">{x.t.kicker}</p>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight">{x.nombre}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-gris">{x.t.promise}</p>
              <span className="mt-5 text-[15px] font-medium text-accion">
                Ver cómo funciona <span className="inline-block transition group-hover:translate-x-0.5">›</span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
