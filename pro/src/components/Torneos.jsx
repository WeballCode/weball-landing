import { useEffect, useState } from 'react'
import PanelVivo, { CAMBIOS } from './PanelVivo.jsx'
import { Notebook } from './Dispositivos.jsx'
import { prefersReducedMotion, Reveal, useInView } from './motion.jsx'
import { Lead, Section, Title } from './ui.jsx'

// Armado de torneos: el panel muestra un torneo sin fases → sus fases (2 grupos + playoffs) → la tabla → el cuadro.
const INICIO = -1500
const FIN = CAMBIOS.torneoPlayoffs + 4000

const formatos = ['Liga a una rueda', 'Ida y vuelta', 'Grupos', 'Copa', 'Playoffs', 'Fases encadenadas']

const puntos = [
  { titulo: 'Un cruce, todas sus categorías', texto: 'El fixture se arma una vez y se crea el partido de cada categoría. Un cambio se aplica a todas.' },
  { titulo: 'La vuelta se arma sola', texto: 'Con la localía invertida. Y mover un partido de fecha no rompe el resto.' },
  { titulo: 'Tablas que se calculan solas', texto: 'Por categoría y generales, con penales, bonificaciones y quitas de puntos.' },
  { titulo: 'Futsal y handball', texto: 'Cada torneo con su deporte, su planilla y sus reglas de tarjetas.' },
]

export default function Torneos() {
  const [ref, inView] = useInView({ threshold: 0.25 })
  const quieto = prefersReducedMotion()
  const [vuelta, setVuelta] = useState(0)
  const [d, setD] = useState(quieto ? CAMBIOS.torneoPlayoffs : INICIO)

  useEffect(() => {
    if (!inView || quieto) return
    const t0 = performance.now()
    const id = setInterval(() => {
      const now = INICIO + performance.now() - t0
      if (now >= FIN) {
        clearInterval(id)
        setD(INICIO)
        setVuelta((v) => v + 1)
      } else setD(now)
    }, 50)
    return () => clearInterval(id)
  }, [inView, quieto, vuelta])

  return (
    <Section id="torneos" tone="fondo">
      <Reveal as="p" className="texto-ia mx-auto w-fit text-sm font-bold tracking-[0.2em] uppercase">
        Torneos
      </Reveal>
      <Title className="mt-3">Todos los formatos de torneo.</Title>
      <Lead>Divisiones, zonas, copas y categorías. Armás la estructura una vez y Weball la multiplica.</Lead>

      <Reveal delay={120} className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2">
        {formatos.map((f) => (
          <span key={f} className="rounded-full bg-white px-4 py-1.5 text-[14px] font-semibold ring-1 ring-marino/10">
            {f}
          </span>
        ))}
      </Reveal>

      <Reveal delay={200} className="mx-auto mt-14 max-w-4xl">
        <div ref={ref}>
          <Notebook className="mx-[4%]">
            <PanelVivo key={vuelta} slug="torneo" d={d} />
          </Notebook>
        </div>
      </Reveal>

      <div className="mx-auto mt-16 grid max-w-5xl gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {puntos.map((p, i) => (
          <Reveal key={p.titulo} delay={i * 70} className="border-t border-borde pt-5">
            <h3 className="text-lg font-semibold tracking-tight">{p.titulo}</h3>
            <p className="mt-1.5 leading-relaxed text-gris">{p.texto}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12 text-center">
        <a href="./fixture.html" className="group inline-flex items-center gap-1 text-[1.05rem] font-medium hover:underline text-accion">
          Ver cómo funciona <span aria-hidden="true" className="transition group-hover:translate-x-0.5">›</span>
        </a>
      </Reveal>
    </Section>
  )
}
