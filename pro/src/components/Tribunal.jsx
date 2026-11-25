import { useEffect, useState } from 'react'
import { prefersReducedMotion, Reveal, useInView } from './motion.jsx'
import { Lead, Section, Title } from './ui.jsx'

// Tribunal IA: la IA prepara, el tribunal decide. Pasos: llega el informe → la IA propone con el artículo → el tribunal aprueba.
const PASOS = [0, 1800, 4200, 7400] // informe, analizando, propuesta, aprobada
const FIN = 10500

const niveles = [
  { titulo: 'Sólo sugerir', texto: 'La IA arma el caso y el tribunal escribe el fallo.' },
  { titulo: 'Proponer y aprobar', texto: 'La IA propone la sanción y el tribunal aprueba, corrige o rechaza.' },
  { titulo: 'Aplicar las simples', texto: 'Sólo las sanciones simples, con los topes que fije la liga.' },
]

const puntos = [
  { titulo: 'Tu reglamento, artículo por artículo', texto: 'Cada propuesta cita el artículo exacto de tu reglamento y respeta su rango de pena.' },
  { titulo: 'Si falta información, la pide', texto: 'Le pide una ampliación al árbitro, que contesta desde el celular.' },
  { titulo: 'Escribe como tu tribunal', texto: 'Aprende de cada corrección y usa las fórmulas que tu liga ya usa.' },
  { titulo: 'El boletín, listo', texto: 'Con tu diseño y las sanciones numeradas, en PDF, Word y Excel.' },
]

function Caso() {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const quieto = prefersReducedMotion()
  const [vuelta, setVuelta] = useState(0)
  const [t, setT] = useState(quieto ? PASOS[3] : 0)

  useEffect(() => {
    if (!inView || quieto) return
    const t0 = performance.now()
    const id = setInterval(() => {
      const now = performance.now() - t0
      if (now >= FIN) {
        clearInterval(id)
        setT(0)
        setVuelta((v) => v + 1)
      } else setT(now)
    }, 100)
    return () => clearInterval(id)
  }, [inView, quieto, vuelta])

  const paso = PASOS.filter((p) => t >= p).length - 1

  return (
    <div ref={ref} key={vuelta} className="rounded-[1.6rem] bg-marino-claro p-5 text-left ring-1 ring-white/10 sm:p-7">
      {/* Informe del árbitro */}
      <div className="rounded-2xl bg-white/5 p-4">
        <p className="text-[12px] font-semibold tracking-wide text-bruma uppercase">Informe arbitral · Fecha 6 · Primera</p>
        <p className="mt-2 text-[15px] leading-relaxed text-blanco">
          “Al minuto 38, el jugador N° 7 de River insulta al árbitro tras una falta y es expulsado con tarjeta roja directa.”
        </p>
      </div>

      {paso === 1 && (
        <p className="msg-in mt-4 flex items-center gap-2 text-[14px] text-bruma">
          <span className="spin inline-block h-4 w-4 rounded-full border-2 border-celeste border-t-transparent" />
          Leyendo el informe, el reglamento y los antecedentes…
        </p>
      )}

      {paso >= 2 && (
        <div className="msg-in mt-4 rounded-2xl bg-white p-4 text-tinta">
          <p className="flex items-center gap-2 text-[12px] font-bold tracking-wide text-accion uppercase">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor"><path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4z" /></svg>
            Propuesta de Tribunal IA
          </p>
          <p className="mt-2 text-[15px] leading-relaxed">
            Se suspende a <b>L. Fernández</b>, jugador del club River Plate, con <b>4 (cuatro) fechas</b>. Insultos al árbitro <span className="text-gris">(Art. 32)</span>.
          </p>
          <p className="mt-2 text-[13px] text-gris">Sin antecedentes en la temporada · 2 casos parecidos: 4 fechas</p>
          <div className="mt-4 flex gap-2 text-[14px] font-semibold">
            {paso >= 3 ? (
              <span className="msg-in rounded-full bg-[#e7f7ec] px-4 py-2 text-[#1e7b34]">✓ Aprobada por el tribunal</span>
            ) : (
              <>
                <span className="rounded-full bg-celeste px-4 py-2 text-marino">Aprobar</span>
                <span className="rounded-full px-4 py-2 ring-1 ring-borde">Editar</span>
                <span className="rounded-full px-4 py-2 text-gris">Rechazar</span>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default function Tribunal() {
  return (
    <Section id="tribunal" tone="negro">
      <Reveal as="p" className="texto-ia mx-auto w-fit text-sm font-bold tracking-[0.2em] uppercase">
        Tribunal IA
      </Reveal>
      <Title className="mt-3">La IA prepara. Tu tribunal decide.</Title>
      <Lead tone="negro">
        Lee cada informe arbitral y propone la sanción con el artículo de tu reglamento. Nada se publica sin el ok de tu tribunal.
      </Lead>

      <div className="mx-auto mt-14 grid max-w-5xl items-start gap-10 lg:grid-cols-2">
        <Reveal delay={150}>
          <Caso />
        </Reveal>
        <div>
          <Reveal as="p" className="text-[13px] font-bold tracking-[0.15em] text-celeste uppercase">Vos elegís cuánto se automatiza</Reveal>
          <ul className="mt-4 flex flex-col gap-3">
            {niveles.map((n, i) => (
              <Reveal as="li" key={n.titulo} delay={i * 80} className={`rounded-2xl p-4 ring-1 ${i === 1 ? 'bg-white/10 ring-celeste/60' : 'ring-white/10'}`}>
                <p className="font-semibold text-blanco">{n.titulo}</p>
                <p className="mt-1 text-[15px] text-bruma">{n.texto}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-5xl gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {puntos.map((p, i) => (
          <Reveal key={p.titulo} delay={i * 70} className="border-t border-linea pt-5">
            <h3 className="text-lg font-semibold tracking-tight">{p.titulo}</h3>
            <p className="mt-1.5 leading-relaxed text-bruma">{p.texto}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12 text-center">
        <a href="./tribunal.html" className="group inline-flex items-center gap-1 text-[1.05rem] font-medium hover:underline text-celeste">
          Ver cómo funciona <span aria-hidden="true" className="transition group-hover:translate-x-0.5">›</span>
        </a>
      </Reveal>
    </Section>
  )
}
