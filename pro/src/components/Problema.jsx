// El problema a escala (de la V2 de Gui): lo que deja de funcionar cuando una liga pasa los 1.000 jugadores
// y cómo lo resuelve cada proceso. Cada fila lleva a la página de su proceso.
import { procesoHref } from '../procesos.js'
import { Reveal } from './motion.jsx'
import { Lead, Section, Title } from './ui.jsx'

const filas = [
  { antes: 'Miles de fichajes en dos semanas, con fotocopias y fila en la sede', despues: 'Cada jugador se ficha desde el celular con DNI y selfie', slug: 'fichajes' },
  { antes: 'Un Excel de fixture por categoría que sólo una persona entiende', despues: 'Todas las divisiones y categorías en un lugar, con la tabla calculada sola', slug: 'fixture' },
  { antes: 'Cientos de partidos por fin de semana coordinados por WhatsApp', despues: 'Los clubes proponen, la liga aprueba y todos reciben día, hora y cancha', slug: 'programacion' },
  { antes: 'Designaciones que cambian el sábado a la mañana', despues: 'Cada árbitro recibe su partido en el celular, sin pisarse con otro', slug: 'arbitros' },
  { antes: 'Decenas de informes arbitrales por fecha leídos a mano', despues: 'Tribunal IA propone cada sanción con su artículo y arma el boletín', slug: 'tribunal' },
  { antes: 'Un sistema para cada cosa, y ninguno habla con el otro', despues: 'Los 8 procesos conectados, o sólo los que te faltan', slug: null },
]

export default function Problema() {
  return (
    <Section id="escala">
      <Reveal as="p" className="texto-ia mx-auto w-fit text-sm font-bold tracking-[0.2em] uppercase">
        El problema a escala
      </Reveal>
      <Title className="mt-3">Con más de 1.000 jugadores, el WhatsApp no alcanza.</Title>
      <Lead>Lo que en una liga chica se resuelve a mano, en una grande se vuelve un trabajo de tiempo completo.</Lead>

      <div className="mx-auto mt-14 max-w-5xl">
        <div className="hidden grid-cols-2 gap-10 pb-3 text-[13px] font-semibold lg:grid">
          <p className="text-gris">Así se organiza hoy</p>
          <p className="text-accion">Así, con WeballPro</p>
        </div>
        {filas.map((f, i) => (
          <Reveal key={f.antes} delay={i * 80} className="grid gap-x-10 border-t border-borde py-4 lg:grid-cols-2 lg:items-center">
            <p className="flex items-start gap-3 text-[1.05rem] text-gris">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-fondo text-[12px] font-bold" aria-hidden="true">×</span>
              <span className="line-through decoration-gris/50">{f.antes}</span>
            </p>
            <a
              href={f.slug ? procesoHref(f.slug) : '#modular'}
              className="group mt-2 flex items-start gap-3 text-[1.05rem] font-semibold lg:mt-0"
            >
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-celeste text-[11px] font-bold text-marino" aria-hidden="true">✓</span>
              <span className="flex-1 group-hover:text-accion">{f.despues}</span>
              <span className="text-accion transition group-hover:translate-x-1" aria-hidden="true">›</span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
