import AppLiga from './AppLiga.jsx'
import { Celular } from './Dispositivos.jsx'
import { Reveal, useInView } from './motion.jsx'
import { SelectorMarcas, useMarcaQueCambia } from './Marca.jsx'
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
  const [ref, inView] = useInView({ threshold: 0.3 })
  const [m, setM] = useMarcaQueCambia(inView)
  return (
    <Section id="marca-blanca" tone="fondo">
      <Reveal as="p" className="texto-ia mx-auto w-fit text-sm font-bold tracking-[0.2em] uppercase">
        Marca blanca
      </Reveal>
      <Title className="mt-3">Tu liga, con tu marca.</Title>
      <Lead>Jugadores, clubes y árbitros usan el sistema de tu liga. Weball trabaja por detrás.</Lead>

      {/* Tres pantallas de la app (ingreso, inicio y menú) con la marca elegida */}
      <Reveal delay={150} className="mx-auto mt-14 max-w-3xl">
        <div ref={ref} className="grid grid-cols-3 gap-3 sm:gap-8">
          {['ingreso', 'inicio', 'menu'].map((vista, i) => (
            <div key={vista} className={i === 1 ? '' : 'translate-y-6 sm:translate-y-10'}>
              <Celular>
                <AppLiga marca={marcas[m]} vista={vista} />
              </Celular>
            </div>
          ))}
        </div>
        <SelectorMarcas actual={m} elegir={setM} className="mt-14 sm:mt-16" />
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
