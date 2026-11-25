import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbar from './components/Navbar.jsx'
import ProcesoPage from './components/ProcesoPage.jsx'
import Contacto from './components/Contacto.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import AgendaModal from './components/AgendaModal.jsx'
import fichajes from './procesos/fichajes.js'
import fixture from './procesos/fixture.js'
import programacion from './procesos/programacion.js'
import planillas from './procesos/planillas.js'
import arbitros from './procesos/arbitros.js'
import resultados from './procesos/resultados.js'
import tribunal from './procesos/tribunal.js'
import comunicacion from './procesos/comunicacion.js'

// Entrada de las 8 páginas de proceso (<slug>.html). Cada .html dice su proceso en data-slug.
const textos = { fichajes, fixture, programacion, planillas, arbitros, resultados, tribunal, comunicacion }
const root = document.getElementById('root')
const slug = root.dataset.slug

createRoot(root).render(
  <StrictMode>
    <Navbar />
    <main>
      <ProcesoPage slug={slug} t={textos[slug]} />
      <Contacto />
    </main>
    <Footer />
    <WhatsAppButton />
    <AgendaModal />
  </StrictMode>,
)
