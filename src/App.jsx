import { useState } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import { MotionConfig } from 'motion/react'
import Header from './components/Header'
import Footer from './components/Footer'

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
      <main>{/* sections are added here in Tasks 5–10 */}</main>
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
