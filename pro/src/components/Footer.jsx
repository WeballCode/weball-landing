export default function Footer() {
  return (
    <footer className="bg-fondo">
      <div className="mx-auto max-w-6xl px-5 py-8 text-xs leading-relaxed text-gris sm:px-6">
        <p className="border-b border-borde pb-4">
          FIFA, CONMEBOL y UEFA son marcas de sus respectivos dueños y se muestran sólo como ejemplo de cómo se ve el sistema con otra marca; no son clientes de Weball. Los clubes del ejemplo juegan en ligas que usan Weball; los resultados y
          horarios que se muestran son ilustrativos.
        </p>
        <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <a href="../" className="logo-marino block h-5 w-[43px]" aria-label="Weball, página principal" />
          <p>
            © {new Date().getFullYear()} Weball Inc. WeballPro, el sistema para las grandes ligas, con tu marca. ·{' '}
            <a href="../" className="font-semibold text-accion hover:underline">Ir a Weball</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
