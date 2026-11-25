// Plantilla de las páginas de proceso (fichajes.html, fixture.html, …). Los textos de cada una están en
// src/procesos/<slug>.js (de la V2 de Gui, verificados en noviembre de 2026); la lista y los nombres, en src/procesos.js.
import { procesos, procesoHref } from '../procesos.js'
import { abrirAgenda, agendaLink, contactoLink } from '../links.js'
import { Reveal } from './motion.jsx'
import { Boton, Lead, Section, Title } from './ui.jsx'

const nombreDe = (slug) => procesos.find((p) => p.slug === slug)?.short

function Quien({ who = [] }) {
  return (
    <span className="flex flex-wrap gap-1.5">
      {who.map((w) => (
        <span key={w} className="rounded-full bg-fondo px-2.5 py-0.5 text-[12px] font-semibold text-gris">{w}</span>
      ))}
    </span>
  )
}

function Conexiones({ titulo, items }) {
  if (!items?.length) return null
  return (
    <div>
      <p className="text-[13px] font-semibold text-gris">{titulo}</p>
      <ul className="mt-2 flex flex-col gap-2">
        {items.map((x) => (
          <li key={x.slug + x.text}>
            <a href={procesoHref(x.slug)} className="group block rounded-xl bg-white p-4 ring-1 ring-marino/5 transition hover:ring-celeste">
              <span className="font-semibold text-accion">{nombreDe(x.slug)} ›</span>
              <span className="mt-1 block leading-relaxed text-gris">{x.text}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function ProcesoPage({ slug, t }) {
  const p = procesos.find((x) => x.slug === slug)
  const i = procesos.indexOf(p)
  const siguiente = procesos[(i + 1) % procesos.length]

  return (
    <>
      {/* Portada del proceso */}
      <section className="bg-white pt-12">
        <div className="mx-auto max-w-6xl px-5 pt-14 pb-16 text-center sm:px-6 sm:pt-20 sm:pb-20">
          <Reveal as="p" className="text-[14px] text-gris">
            <a href="./" className="hover:text-tinta">WeballPro</a> › <span className="texto-ia font-semibold">{t.kicker}</span>
          </Reveal>
          <Reveal as="h1" delay={100} className="mx-auto mt-3 max-w-4xl text-[2.6rem] leading-[1.03] font-bold tracking-[-0.035em] text-balance sm:text-7xl">
            {p.name}.
          </Reveal>
          <Reveal as="p" delay={200} className="mx-auto mt-6 max-w-2xl text-[1.2rem] leading-relaxed font-medium text-pretty text-gris sm:text-[1.35rem]">
            {t.promise}
          </Reveal>
          <Reveal delay={300} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Boton href={agendaLink} onClick={abrirAgenda} target="_blank" rel="noopener noreferrer">Quiero ver mi liga funcionando</Boton>
            <Boton href={contactoLink} target="_blank" rel="noopener noreferrer" claro>Contactar</Boton>
          </Reveal>
          <Reveal delay={400} className="mx-auto mt-14 grid max-w-2xl grid-cols-2 gap-6">
            {t.stats.map((s) => (
              <div key={s.label}>
                <p className="text-5xl font-bold tracking-tight tabular-nums sm:text-6xl">{s.value}</p>
                <p className="mt-1 text-gris">{s.label}</p>
              </div>
            ))}
          </Reveal>
          {t.statsNote && <p className="mt-4 text-[13px] text-gris">{t.statsNote}</p>}
        </div>
      </section>

      {/* El problema */}
      <Section tone="fondo">
        <Title>{t.painsTitle}.</Title>
        <Lead>{t.painsLead}</Lead>
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
          {t.pains.map((x, k) => (
            <Reveal key={x.title} delay={k * 80} className="rounded-[1.6rem] bg-white p-7">
              <h3 className="text-xl font-semibold tracking-tight">{x.title}</h3>
              <p className="mt-2 leading-relaxed text-gris">{x.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Cómo lo resuelve WeballPro */}
      <Section>
        <Title>{t.featuresTitle}.</Title>
        <Lead>{t.featuresLead}</Lead>
        <div className="mx-auto mt-12 grid max-w-5xl gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.map((x, k) => (
            <Reveal key={x.title} delay={(k % 3) * 70} className="flex flex-col border-t border-borde pt-5">
              <h3 className="text-lg font-semibold tracking-tight">{x.title}</h3>
              <p className="mt-1.5 flex-1 leading-relaxed text-gris">{x.text}</p>
              {x.points && (
                <ul className="mt-3 flex flex-col gap-1 text-[14px]">
                  {x.points.map((pt) => (
                    <li key={pt} className="flex gap-2"><span className="text-accion">✓</span>{pt}</li>
                  ))}
                </ul>
              )}
              <div className="mt-3"><Quien who={x.who} /></div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* El caso real */}
      {t.caso && (
        <Section tone="negro">
          <Reveal as="p" className="texto-ia mx-auto w-fit text-sm font-bold tracking-[0.2em] uppercase">{t.caso.kicker}</Reveal>
          <Title className="mt-3">{t.caso.title}.</Title>
          <Lead tone="negro">{t.caso.text}</Lead>
          <div className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
            {t.caso.points.map((x, k) => (
              <Reveal key={x.title} delay={k * 80} className="rounded-[1.6rem] bg-white/5 p-7 ring-1 ring-white/10">
                <h3 className="text-xl font-semibold tracking-tight">{x.title}</h3>
                <p className="mt-2 leading-relaxed text-bruma">{x.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Cómo se conecta con el resto */}
      {t.connections && (
        <Section tone="fondo">
          <Title>Conectado con todo lo demás.</Title>
          <Lead>{t.connections.lead}</Lead>
          <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-3">
            <Conexiones titulo="Recibe de" items={t.connections.from} />
            <Conexiones titulo="Le pasa a" items={t.connections.to} />
            {t.connections.external?.length > 0 && (
              <div>
                <p className="text-[13px] font-semibold text-gris">Con lo que ya usás</p>
                <ul className="mt-2 flex flex-col gap-2">
                  {t.connections.external.map((x) => (
                    <li key={x} className="rounded-xl bg-white p-4 leading-relaxed text-gris ring-1 ring-marino/5">{x}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Section>
      )}

      {/* Los otros procesos */}
      <Section>
        <Title>Los 8 procesos de tu liga.</Title>
        <Lead>Contratá WeballPro completo o sólo lo que te falta.</Lead>
        <Reveal delay={100} className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2">
          {procesos.map((x) => (
            <a
              key={x.slug}
              href={procesoHref(x.slug)}
              className={`rounded-full px-4 py-2 text-[15px] font-semibold transition ${x.slug === slug ? 'bg-marino text-blanco' : 'bg-fondo hover:bg-celeste-claro'}`}
            >
              {x.short}
            </a>
          ))}
        </Reveal>
        <Reveal delay={200} className="mt-8 text-center">
          <a href={procesoHref(siguiente.slug)} className="text-[1.05rem] font-medium text-accion hover:underline">
            Siguiente: {siguiente.name} ›
          </a>
        </Reveal>
      </Section>
    </>
  )
}
