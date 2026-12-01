import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import MarcaBlanca from './components/MarcaBlanca.jsx'
import Problema from './components/Problema.jsx'
import MasProcesos from './components/MasProcesos.jsx'
import LigasDetalle from './components/LigasDetalle.jsx'
import Fichajes from './components/Fichajes.jsx'
import Torneos from './components/Torneos.jsx'
import Resultados from './components/Resultados.jsx'
import Tribunal from './components/Tribunal.jsx'
import Modular from './components/Modular.jsx'
import Precios from './components/Precios.jsx'
import Implementacion from './components/Implementacion.jsx'
import Ligas from './components/Ligas.jsx'
import Faq from './components/Faq.jsx'
import Contacto from './components/Contacto.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import AgendaModal from './components/AgendaModal.jsx'

// WeballPro: el sistema para las grandes ligas, con la marca de cada liga (para federaciones). Se publica en /pro/.
// Portada (panel + app con la marca que va cambiando) → marca blanca → el problema a escala → fichajes → torneos → resultados →
// Tribunal IA → los otros 4 procesos → contratá sólo lo que te falta → precios → cómo lo implementamos → ligas → FUTSALA y las otras ligas →
// preguntas → contacto. Cada proceso tiene además su página (<slug>.html, plantilla ProcesoPage.jsx).
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MarcaBlanca />
        <Problema />
        <Fichajes />
        <Torneos />
        <Resultados />
        <Tribunal />
        <MasProcesos />
        <Modular />
        <Precios />
        <Implementacion />
        <Ligas />
        <LigasDetalle />
        <Faq />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppButton />
      <AgendaModal />
    </>
  )
}
