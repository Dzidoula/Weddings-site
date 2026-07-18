import { useState } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import { MotionConfig, useReducedMotion } from 'motion/react'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'

function AppContent() {
  const [prefillFormula, setPrefillFormula] = useState(null)
  const lenis = useLenis()

  function handleRequestQuote(formulaKey) {
    setPrefillFormula(formulaKey)
    lenis?.scrollTo('#contact', { offset: -80 })
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services onRequestQuote={handleRequestQuote} />
        <Gallery />
        <Testimonials />
        <Contact prefillFormula={prefillFormula} />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: prefersReducedMotion ? 1 : 0.1, smoothWheel: !prefersReducedMotion }}>
        <AppContent />
      </ReactLenis>
    </MotionConfig>
  )
}
