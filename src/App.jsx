import { useState } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import { MotionConfig } from 'motion/react'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './components/Hero'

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
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
        <AppContent />
      </ReactLenis>
    </MotionConfig>
  )
}
