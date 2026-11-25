import { useEffect, useState } from 'react'
import { prefersReducedMotion, Reveal, useInView } from './motion.jsx'
import { Lead, Section, Title } from './ui.jsx'

// Fichajes a medida: la liga elige qué datos pide en el fichaje. El campo se tipea solo y cada dato se suma.
const campos = ['Talle de remera', 'Obra social', 'Apto médico', 'Contacto de emergencia']
const fijos = ['DNI de frente y dorso', 'Selfie', 'Email o teléfono']

function CamposAMedida() {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const quieto = prefersReducedMotion()
  const [sumados, setSumados] = useState(quieto ? campos.length : 0)
  const [letras, setLetras] = useState(0)
  const listo = sumados >= campos.length
  const actual = campos[sumados] || ''

  useEffect(() => {
    if (!inView || quieto) return
    let t
    if (listo) t = setTimeout(() => { setSumados(0); setLetras(0) }, 3200)
    else if (letras < actual.length) t = setTimeout(() => setLetras((n) => n + 1), 55)
    else t = setTimeout(() => { setSumados((n) => n + 1); setLetras(0) }, 500)
    return () => clearTimeout(t)
  }, [inView, quieto, listo, letras, actual.length])

  return (
    <div ref={ref} className="w-full rounded-[1.6rem] bg-white p-6 text-left shadow-[0_30px_60px_-30px_rgba(3,38,57,0.3)] ring-1 ring-marino/5 sm:p-7">
      <p className="text-[13px] font-semibold text-gris">Formulario de fichaje · Temporada 2027</p>

      <ul className="mt-4 flex flex-col gap-2">
        {fijos.map((f) => (
          <li key={f} className="flex items-center gap-3 rounded-xl bg-fondo px-4 py-2.5 text-[15px] font-medium">
            <span className="text-accion" aria-hidden="true">✓</span> {f}
          </li>
        ))}
        {campos.slice(0, sumados).map((f) => (
          <li key={f} className="msg-in flex items-center gap-3 rounded-xl bg-celeste-claro/60 px-4 py-2.5 text-[15px] font-semibold">
            <span className="text-accion" aria-hidden="true">+</span> {f}
          </li>
        ))}
      </ul>

      {/* Campo donde la liga escribe el dato nuevo */}
      <div className="mt-4 flex gap-2" aria-hidden="true">
        <div className="flex min-w-0 flex-1 items-center rounded-xl px-4 py-2.5 text-[15px] ring-1 ring-borde">
          <span className="truncate">{listo ? <span className="text-gris">Lo que tu liga necesite…</span> : actual.slice(0, letras)}</span>
          {!listo && !quieto && <span className="caret ml-0.5 inline-block h-5 w-0.5 bg-tinta" />}
        </div>
        <span className="flex items-center rounded-xl bg-celeste px-4 text-[14px] font-semibold text-marino">Agregar</span>
      </div>
    </div>
  )
}

const puntos = [
  { titulo: 'Los datos que quieras', texto: 'Talles, obra social, apto médico o lo que pida tu reglamento. Cada liga arma su formulario.' },
  { titulo: 'Desde el celular', texto: 'El club comparte un link o un QR. El jugador carga su DNI, se saca una selfie y listo. Si es menor, suma a su tutor.' },
  { titulo: 'Identidad validada', texto: 'El sistema lee el DNI y compara la cara con la selfie. La liga revisa sólo los casos dudosos.' },
  { titulo: 'Las reglas de tu liga', texto: 'Límites de edad y género, contratos por temporada, liberaciones y recategorizaciones.' },
  { titulo: 'El club, primer filtro', texto: 'El delegado aprueba a sus jugadores antes de que lleguen a la liga.' },
  { titulo: 'Credencial que se controla sola', texto: 'Se desactiva si el jugador tiene una roja pendiente o no pagó.' },
]

export default function Fichajes() {
  return (
    <Section id="fichajes">
      <Reveal as="p" className="texto-ia mx-auto w-fit text-sm font-bold tracking-[0.2em] uppercase">
        Fichajes
      </Reveal>
      <Title className="mt-3">Fichajes a medida.</Title>
      <Lead>Pedí la información que tu liga necesite. Cada jugador se ficha desde el celular y la liga revisa sólo lo dudoso.</Lead>

      <div className="mx-auto mt-14 grid max-w-5xl items-center gap-12 lg:grid-cols-2">
        <Reveal delay={150} className="mx-auto w-full max-w-md">
          <CamposAMedida />
        </Reveal>
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {puntos.map((p, i) => (
            <Reveal key={p.titulo} delay={i * 70}>
              <h3 className="text-lg font-semibold tracking-tight">{p.titulo}</h3>
              <p className="mt-1.5 leading-relaxed text-gris">{p.texto}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <Reveal className="mt-12 text-center">
        <a href="./fichajes.html" className="group inline-flex items-center gap-1 text-[1.05rem] font-medium hover:underline text-accion">
          Ver cómo funciona <span aria-hidden="true" className="transition group-hover:translate-x-0.5">›</span>
        </a>
      </Reveal>
    </Section>
  )
}
