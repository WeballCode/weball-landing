import { Reveal } from './motion.jsx'
import { Lead, Section, Title } from './ui.jsx'

// Cómo trabajamos con una federación: lo armamos juntos, no es un sistema que se deja solo.
const pasos = [
  { titulo: 'Conocemos tu liga', texto: 'Tu reglamento, tus formatos de torneo, tus categorías y los datos que pedís en el fichaje.' },
  { titulo: 'Lo armamos con tu marca', texto: 'Configuramos el sistema, la app y la web con tu nombre y tus colores. Si tus datos están en otro lado, nuestro equipo los trae.' },
  { titulo: 'Arrancamos juntos', texto: 'Acompañamos a la liga, a los clubes y a los árbitros en el arranque de la temporada.' },
]

export default function Implementacion() {
  return (
    <Section id="como-trabajamos">
      <Title>Lo implementamos con vos.</Title>
      <Lead>No es un sistema que te dejamos solo. Lo adaptamos a tu liga y lo ponemos en marcha juntos.</Lead>

      <ol className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-3">
        {pasos.map((p, i) => (
          <Reveal as="li" key={p.titulo} delay={i * 100} className="rounded-[1.6rem] bg-fondo p-7">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-celeste text-lg font-bold text-marino">{i + 1}</span>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight">{p.titulo}</h3>
            <p className="mt-2 text-[1.05rem] leading-relaxed text-gris">{p.texto}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
