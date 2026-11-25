// Las ligas con más detalle (de la V2 de Gui): FUTSALA y sus filiales, cómo se adaptó Weball a ella
// y las otras ligas. Textos y cifras en src/ligas.js.
import { futsala, otras } from '../ligas.js'
import { Reveal } from './motion.jsx'
import { Lead, Section, Title } from './ui.jsx'

const banderas = { AR: '🇦🇷', CO: '🇨🇴', UY: '🇺🇾', CL: '🇨🇱', CA: '🇨🇦' }

export default function LigasDetalle() {
  return (
    <Section id="futsala" tone="fondo">
      <Reveal as="p" className="texto-ia mx-auto w-fit text-sm font-bold tracking-[0.2em] uppercase">
        Marca blanca en serio
      </Reveal>
      <Title className="mt-3">De Buenos Aires a Bogotá.</Title>
      <Lead>FUTSALA usa Weball con su propia marca, en cuatro países. Así se adaptó el sistema a su organización.</Lead>

      {/* FUTSALA y sus filiales */}
      <div className="mx-auto mt-14 grid max-w-5xl gap-4 lg:grid-cols-[1.1fr_1fr]">
        <Reveal className="rounded-[1.6rem] bg-marino p-7 text-blanco sm:p-9">
          <img src="./ligas/futsala-blanco.png" alt="FUTSALA" className="h-8 w-auto" />
          <p className="mt-5 leading-relaxed text-bruma">{futsala.text}</p>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
            {futsala.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="text-[13px] text-bruma">{s.label}</dt>
                <dd className="text-3xl font-bold tracking-tight tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={100} className="rounded-[1.6rem] bg-white p-7 sm:p-9">
          <p className="font-semibold">Filiales</p>
          <ul className="mt-3">
            {futsala.filiales.map((f) => (
              <li key={f.name} className="flex items-center gap-3 border-b border-borde py-2.5 text-[15px] last:border-0">
                <span aria-hidden="true">{banderas[f.country]}</span>
                <span className="flex-1">
                  <span className="font-semibold">{f.name}</span>
                  {f.web && <span className="ml-2 text-[13px] text-accion">{f.web}</span>}
                </span>
                <span className="text-[13px] text-gris tabular-nums">{f.players} jugadores</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Cómo se adaptó Weball a FUTSALA */}
      <div className="mx-auto mt-14 max-w-5xl">
        <Reveal as="p" className="font-semibold">Cómo se adaptó Weball a FUTSALA</Reveal>
        <div className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {futsala.adaptaciones.map((a, i) => (
            <Reveal key={a.title} delay={i * 50} className="border-t border-borde pt-4">
              <h3 className="font-semibold tracking-tight">{a.title}</h3>
              <p className="mt-1 leading-relaxed text-gris">{a.text}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Las otras ligas */}
      <div className="mx-auto mt-14 grid max-w-5xl gap-4 lg:grid-cols-3">
        {otras.map((l, i) => (
          <Reveal key={l.id} delay={i * 80} className="flex flex-col rounded-[1.6rem] bg-white p-7">
            <p className="text-[13px] font-semibold text-accion">{l.sport}</p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight">{l.name}</h3>
            <p className="mt-2 leading-relaxed text-gris">{l.text}</p>
            <p className="mt-4 text-[14px] font-semibold">{l.stats.map((s) => `${s.value} ${s.label.toLowerCase()}`).join(' · ')}</p>
            <ul className="mt-4 flex flex-col gap-2 border-t border-borde pt-4">
              {l.points.map((p) => (
                <li key={p.title} className="text-[14px] leading-relaxed">
                  <b>{p.title}.</b> <span className="text-gris">{p.text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
