import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import MarcaBlanca from './components/MarcaBlanca.jsx'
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

// WeballPro: el sistema de las grandes ligas, con la marca de cada liga (para federaciones). Se publica en /pro/.
// Portada (panel + app con la marca que va cambiando) → marca blanca → fichajes a medida → torneos →
// resultados vía app → Tribunal IA (la IA prepara, el tribunal decide) → contratá sólo lo que te falta → precios → cómo lo implementamos → ligas → preguntas → contacto.
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MarcaBlanca />
        <Fichajes />
        <Torneos />
        <Resultados />
        <Tribunal />
        <Modular />
        <Precios />
        <Implementacion />
        <Ligas />
        <Faq />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppButton />
      <AgendaModal />
    </>
  )
}
