import { useState } from 'react'
import CosmosBackground from './components/CosmosBackground.jsx'
import GrainOverlay from './components/GrainOverlay.jsx'
import AuroraLayer from './components/AuroraLayer.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import ScrollIndicator from './components/ScrollIndicator.jsx'
import CountdownBar from './components/CountdownBar.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Espejo from './components/Espejo.jsx'
import Ciencia from './components/Ciencia.jsx'
import Timeline from './components/Timeline.jsx'
import Ecosistema from './components/Ecosistema.jsx'
import Trailer from './components/Trailer.jsx'
import Testimonios from './components/Testimonios.jsx'
import VideoCorto from './components/VideoCorto.jsx'
import Los13 from './components/Los13.jsx'
import CtaFinal from './components/CtaFinal.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'
import ModalFormulario from './components/ModalFormulario.jsx'

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)
  return (
    <>
      {/* Decorative layers (stacked behind everything) */}
      <CosmosBackground />
      <AuroraLayer />

      {/* Top-of-stack chrome */}
      <ScrollProgress />
      <GrainOverlay />
      <CustomCursor />
      <ScrollIndicator />
      <CountdownBar />
      <Nav />

      <main className="app-content">
        <Hero />
        <Espejo />
        <Ciencia />
        <Timeline />
        <Ecosistema />
        <Trailer />
        <Testimonios />
        <VideoCorto />
        <Los13 />
        <CtaFinal onOpen={() => setModalOpen(true)} />
        <Faq />
        <Footer />
      </main>

      <ModalFormulario open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
