import { useEffect, useState } from 'react'
import { prefersReducedMotion } from './motion.jsx'
import { marcas } from '../marcas.js'

// El logo de la liga y el ícono de su app, con el color de cada marca (src/marcas.js).
// Si la marca tiene logo, va entero (sobre una placa blanca cuando el fondo es de color); si no, un escudo con su sigla.

export function EscudoLiga({ marca, className = '', blanco = false }) {
  // Sobre el color de la liga, si hay versión blanca del logo, va sola (sin placa)
  if (blanco && marca.logoBlanco)
    return <img src={marca.logoBlanco} alt="" aria-hidden="true" className={`shrink-0 object-contain ${className}`} />
  if (marca.logo)
    return blanco ? (
      // Sobre el color de la liga: el logo entero sobre una placa blanca
      <span className={`flex aspect-square shrink-0 items-center justify-center rounded-[24%] bg-white shadow-sm ${className}`} aria-hidden="true">
        <img src={marca.logo} alt="" className="h-[76%] w-[76%] object-contain" />
      </span>
    ) : (
      <img src={marca.logo} alt="" aria-hidden="true" className={`aspect-square shrink-0 object-contain ${className}`} />
    )
  return (
    <svg viewBox="0 0 40 44" className={className} aria-hidden="true">
      <path d="M20 2l16 5v12c0 11-7.2 18.6-16 23C11.2 37.6 4 30 4 19V7z" fill={blanco ? '#fff' : marca.color} className="transition-[fill] duration-700" />
      <text x="20" y="25" textAnchor="middle" fontSize="12" fontWeight="900" fontFamily="Inter, Arial, sans-serif" fill={blanco ? marca.color : '#fff'} className="transition-[fill] duration-700">
        {marca.sigla}
      </text>
    </svg>
  )
}

// Ícono de la app, como se ve en la pantalla del celular
export function IconoApp({ marca, className = '' }) {
  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      {marca.logoBlanco ? (
        // Con logo blanco: el color de la liga de fondo y el logo encima
        <div
          className="grid aspect-square w-full place-items-center rounded-[24%] shadow-[0_18px_36px_-14px_rgba(3,38,57,0.55)] ring-1 ring-black/5"
          style={{ background: `linear-gradient(160deg, color-mix(in srgb, ${marca.color} 80%, #fff), ${marca.color} 55%, color-mix(in srgb, ${marca.color} 70%, #021a28))` }}
        >
          <img src={marca.logoBlanco} alt="" className="h-[62%] w-[70%] object-contain" />
        </div>
      ) : marca.logo ? (
        // Con logo: ícono blanco con el logo entero, como las apps reales
        <div className="grid aspect-square w-full place-items-center rounded-[24%] bg-white shadow-[0_18px_36px_-14px_rgba(3,38,57,0.55)] ring-1 ring-black/5">
          <img src={marca.logo} alt="" className="h-[72%] w-[72%] object-contain" />
        </div>
      ) : (
        <div
          className="grid aspect-square w-full place-items-center rounded-[24%] shadow-[0_18px_36px_-14px_rgba(3,38,57,0.55)] ring-1 ring-black/5 transition-colors duration-700"
          style={{ background: `linear-gradient(160deg, ${marca.color}, color-mix(in srgb, ${marca.color} 55%, #021a28))` }}
        >
          <EscudoLiga marca={marca} blanco className="w-[58%]" />
        </div>
      )}
      <span className="max-w-full truncate text-[12px] font-semibold text-tinta sm:text-[13px]">{marca.nombre}</span>
    </div>
  )
}

// La marca que se muestra va cambiando sola cada unos segundos mientras se ve (y se puede elegir tocando).
export function useMarcaQueCambia(enPantalla, cada = 4500) {
  const [m, setM] = useState(0)
  useEffect(() => {
    if (!enPantalla || prefersReducedMotion()) return
    const id = setTimeout(() => setM((x) => (x + 1) % marcas.length), cada)
    return () => clearTimeout(id)
  }, [enPantalla, m, cada])
  return [m, setM]
}

// Botones con el logo de cada marca para elegir cuál ver
export function SelectorMarcas({ actual, elegir, className = '' }) {
  return (
    <div className={`flex flex-wrap items-center justify-center gap-2 ${className}`}>
      {marcas.map((x, i) => (
        <button
          key={x.nombre}
          type="button"
          onClick={() => elegir(i)}
          className={`flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${i === actual ? 'bg-marino text-blanco' : 'bg-white text-gris ring-1 ring-marino/10 hover:text-tinta'}`}
        >
          <img src={x.logo} alt="" className="h-5 w-5 object-contain" />
          {x.nombre}
        </button>
      ))}
    </div>
  )
}
