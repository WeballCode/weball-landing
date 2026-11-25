import AppLiga from './AppLiga.jsx'
import { Celular } from './Dispositivos.jsx'
import { Reveal } from './motion.jsx'
import { marcas } from '../marcas.js'
import { Lead, Section, Title } from './ui.jsx'

// Marca blanca: la liga se ve con su nombre, su logo y sus colores en todos lados. Weball trabaja detrás.
// Todo lo de la lista existe hoy (es lo que tienen FUTSALA y Superliga Handball).
const puntos = [
  { titulo: 'Tu app', texto: 'Con el nombre, el logo y los colores de tu liga. Tus jugadores ven tu marca, no la nuestra.' },
  { titulo: 'Tu web', texto: 'Con tu dominio, fixture, tablas y resultados al día. Como futsala.ar y futsala.co.' },
  { titulo: 'Tu credencial', texto: 'La credencial digital de cada jugador, con el diseño de tu liga, para mostrar en la puerta.' },
  { titulo: 'Tus documentos', texto: 'Boletines, planillas y reportes con tu encabezado y tus logos.' },
  { titulo: 'Tus reglas', texto: 'Tus estados de partido, tus categorías y tu reglamento. El sistema se adapta a tu liga, no al revés.' },
  { titulo: 'Tus filiales', texto: 'Un sistema por filial, con su país y su zona horaria, todas bajo la misma organización.' },
]

export default function MarcaBlanca() {
  return (
    <Section id="marca-blanca" tone="fondo">
      <Reveal as="p" className="texto-ia mx-auto w-fit text-sm font-bold tracking-[0.2em] uppercase">
        Marca blanca
      </Reveal>
      <Title className="mt-3">Tu liga, con tu marca.</Title>
      <Lead>Jugadores, clubes y árbitros usan el sistema de tu liga. Weball trabaja por detrás.</Lead>

      {/* La misma app con tres marcas distintas */}
      <Reveal delay={150} className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-3 sm:gap-8">
        {marcas.slice(0, 3).map((m, i) => (
          <div key={m.nombre} className={i === 1 ? '' : 'translate-y-6 sm:translate-y-10'}>
            <Celular>
              <AppLiga marca={m} vista={['ingreso', 'credencial', 'inicio'][i]} />
            </Celular>
          </div>
        ))}
      </Reveal>

      <div className="mx-auto mt-20 grid max-w-5xl gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {puntos.map((p, i) => (
          <Reveal key={p.titulo} delay={i * 70} className="border-t border-borde pt-5">
            <h3 className="text-xl font-semibold tracking-tight">{p.titulo}</h3>
            <p className="mt-2 text-[1.05rem] leading-relaxed text-gris">{p.texto}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
