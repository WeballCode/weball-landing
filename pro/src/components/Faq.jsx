import { useEffect, useState } from 'react'
import { Reveal } from './motion.jsx'
import { Section, Title } from './ui.jsx'

const faqs = [
  {
    q: '¿Qué es WeballPro?',
    a: 'Es Weball para federaciones y ligas grandes, con tu marca: el sistema de gestión, la app y la web de tu liga, con tu nombre y tus colores. Weball trabaja por detrás.',
  },
  {
    q: '¿Mis jugadores van a ver la marca Weball?',
    a: 'No. La app, la web, la credencial digital y los documentos salen con la marca de tu liga.',
  },
  {
    q: '¿Puedo pedir los datos que yo quiera en el fichaje?',
    a: 'Sí. Además del DNI y la selfie, sumás los datos que pida tu liga: talles, obra social, apto médico o lo que necesites.',
  },
  {
    q: '¿Sirve para el formato de mi liga?',
    a: 'Weball arma ligas a una rueda o ida y vuelta, grupos, copas, playoffs y fases encadenadas, con divisiones y categorías. Lo usan ligas de futsal y de handball.',
  },
  {
    q: '¿La IA decide las sanciones?',
    a: 'No. Tribunal IA prepara cada caso y propone la sanción con el artículo de tu reglamento, pero el que decide es tu tribunal. Vos elegís cuánto se automatiza.',
  },
  {
    q: '¿Qué pasa con los datos que ya tengo?',
    a: 'Si tus clubes, jugadores o torneos están en otro sistema o en planillas, nuestro equipo los trae a Weball.',
  },
  {
    q: '¿Tengo varias filiales o ligas. Sirve?',
    a: 'Sí. Cada filial tiene su propio sistema, con su país y su zona horaria, todas bajo la misma organización. Así trabaja FUTSALA.',
  },
  {
    q: '¿Cómo arrancamos?',
    a: 'Agendá una llamada. Te mostramos tu liga funcionando con tu marca y tu formato, y armamos juntos el plan para la temporada.',
  },
]

// Datos para buscadores: las mismas preguntas, en el formato que entiende Google (FAQPage)
function useFaqParaBuscadores() {
  useEffect(() => {
    const s = document.createElement('script')
    s.type = 'application/ld+json'
    s.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
    document.head.appendChild(s)
    return () => s.remove()
  }, [])
}

export default function Faq() {
  useFaqParaBuscadores()
  const [open, setOpen] = useState(-1)
  return (
    <Section id="preguntas" tone="fondo">
      <Title>Preguntas frecuentes.</Title>
      <ul className="mx-auto mt-14 max-w-3xl">
        {faqs.map((f, i) => (
          <Reveal as="li" key={f.q} delay={i * 50} className="border-b border-borde">
            <button
              type="button"
              onClick={() => setOpen(open === i ? -1 : i)}
              aria-expanded={open === i}
              className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left text-xl font-semibold tracking-tight sm:text-2xl"
            >
              {f.q}
              <span className={`text-3xl font-light text-gris transition duration-300 ${open === i ? 'rotate-45' : ''}`} aria-hidden="true">
                +
              </span>
            </button>
            {open === i && <p className="msg-in pb-7 text-[1.1rem] leading-relaxed text-gris">{f.a}</p>}
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
