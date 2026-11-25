// "Contratá sólo lo que te falta" (de la V2 de Gui): la liga toca los procesos que ya resuelve con otro sistema
// y ve cómo queda: WeballPro en los que faltan, conectado con lo que ya usa. Todo lo de las listas existe hoy.
import { useState } from 'react'
import { whatsappLink } from '../links.js'
import { Reveal } from './motion.jsx'
import { Lead, Section, Title } from './ui.jsx'

const procesos = [
  { nombre: 'Fichajes', d: 'M3 6h18v12H3zM7 10h5M7 14h8' },
  { nombre: 'Fixture', d: 'M7 4h10v4a5 5 0 0 1-10 0zM5 5H3v2a3 3 0 0 0 3 3M19 5h2v2a3 3 0 0 1-3 3M12 13v4M8 21h8M9 17h6' },
  { nombre: 'Programación', d: 'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4' },
  { nombre: 'Planillas', d: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7' },
  { nombre: 'Árbitros', d: 'M5 21V4M5 4h11l-2 4 2 4H5' },
  { nombre: 'Resultados', d: 'M5 12a7 7 0 1 0 14 0 7 7 0 0 0-14 0zM12 8v4l3 2' },
  { nombre: 'Tribunal', d: 'M4 20l6-6M14 4l6 6-8 8-6-6z' },
  { nombre: 'Comunicación', d: 'M4 5h16v11H8l-4 4z' },
]

const formasDeConectar = [
  { titulo: 'Cargamos tus datos', texto: 'Clubes, jugadores, fixture e historial desde tu plataforma o tus planillas. Nuestro equipo los ordena y los deja listos.' },
  { titulo: 'Nos integramos con tu sistema', texto: 'Si tu liga tiene su propio sistema, lo conectamos. Con FUTSALA, Weball le envía las inscripciones de clubes y los usuarios al suyo.' },
  { titulo: 'Tus planillas de Google, al día', texto: 'La programación, las designaciones de árbitros y el reporte de fichajes se copian solos a tus planillas.' },
  { titulo: 'Todo sale en Excel', texto: 'Fichajes, fixture, sanciones y boletines se exportan en Excel; el boletín, también en PDF y Word.' },
  { titulo: 'Tu web lee nuestros datos', texto: 'Una API pública entrega fixture, tablas, resultados, clubes y planteles a tu web o tu sistema.' },
  { titulo: 'Árbitros de otra organización', texto: 'Un colegio de árbitros externo trabaja en tus partidos con su propio acceso.' },
]

const lista = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} y ${xs.at(-1)}`)

export default function Modular() {
  const [suyos, setSuyos] = useState(() => new Set()) // procesos que la liga ya resuelve con otro sistema
  const tocar = (n) =>
    setSuyos((prev) => {
      const next = new Set(prev)
      next.has(n) ? next.delete(n) : next.add(n)
      return next
    })

  const nuestros = procesos.filter((p) => !suyos.has(p.nombre)).map((p) => p.nombre)
  const deEllos = procesos.filter((p) => suyos.has(p.nombre)).map((p) => p.nombre.toLowerCase())
  const mensaje =
    deEllos.length === 0
      ? 'Hola Weball, quiero WeballPro completo para mi liga.'
      : `Hola Weball, ya resuelvo ${lista(deEllos)} con otro sistema. Quiero WeballPro para ${nuestros.length ? lista(nuestros.map((n) => n.toLowerCase())) : 'conectarlo todo'}.`

  return (
    <Section id="modular" tone="fondo">
      <Reveal as="p" className="texto-ia mx-auto w-fit text-sm font-bold tracking-[0.2em] uppercase">
        Contratá sólo lo que te falta
      </Reveal>
      <Title className="mt-3">WeballPro se adapta a tu liga.</Title>
      <Lead>Cada proceso se contrata por separado. Si ya resolvés alguno con otro sistema, nos conectamos con él y nos encargamos del resto.</Lead>

      <div className="mx-auto mt-14 grid max-w-5xl items-start gap-10 lg:grid-cols-2">
        {/* El armador: tocás lo que ya tenés */}
        <Reveal delay={150} className="rounded-[1.6rem] bg-white p-6 shadow-[0_30px_60px_-30px_rgba(3,38,57,0.3)] ring-1 ring-marino/5 sm:p-7">
          <p className="font-semibold">Probalo con tu liga</p>
          <p className="mt-1 text-[15px] text-gris">Tocá los procesos que ya resolvés con otro sistema.</p>

          <div className="mt-5 grid grid-cols-2 gap-2">
            {procesos.map((p) => {
              const suyo = suyos.has(p.nombre)
              return (
                <button
                  key={p.nombre}
                  type="button"
                  onClick={() => tocar(p.nombre)}
                  aria-pressed={suyo}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-3 text-left text-[15px] font-semibold transition ${
                    suyo ? 'text-gris ring-1 ring-borde ring-inset [background:repeating-linear-gradient(135deg,#fff_0_6px,#f1f4f6_6px_12px)]' : 'bg-celeste text-marino hover:bg-celeste-claro'
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={p.d} /></svg>
                  <span className="flex-1">{p.nombre}</span>
                  <span className="text-[11px] font-bold tracking-wide uppercase opacity-70">{suyo ? 'Tuyo' : 'Pro'}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-5 border-t border-borde pt-5" aria-live="polite">
            <p className="text-xl leading-snug font-semibold tracking-tight">
              {deEllos.length === 0
                ? 'WeballPro completo: los 8 procesos en un solo sistema.'
                : nuestros.length === 0
                  ? 'Ya tenés todo: te conectamos las piezas y te damos la app de tu liga.'
                  : `WeballPro se encarga de ${nuestros.length} ${nuestros.length === 1 ? 'proceso' : 'procesos'} y se conecta con tu sistema en ${deEllos.length}.`}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <a
                href={whatsappLink(mensaje)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-celeste px-6 py-3 font-semibold text-marino transition hover:bg-celeste-claro"
              >
                Consultar por esta combinación
              </a>
              {deEllos.length > 0 && (
                <button type="button" onClick={() => setSuyos(new Set())} className="cursor-pointer text-sm font-medium text-gris hover:text-tinta">
                  Empezar de nuevo
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Cómo nos conectamos con lo que ya usás */}
        <div>
          <Reveal as="p" className="font-semibold">Cómo nos conectamos con lo que ya usás</Reveal>
          <ul className="mt-2">
            {formasDeConectar.map((f, i) => (
              <Reveal as="li" key={f.titulo} delay={i * 60} className="border-b border-borde py-4">
                <h3 className="font-semibold tracking-tight">{f.titulo}</h3>
                <p className="mt-1 leading-relaxed text-gris">{f.texto}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
