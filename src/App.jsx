import { useEffect, useState } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import { MotionConfig, useReducedMotion } from 'motion/react'
import BrandLoader from './components/BrandLoader'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './components/Hero'
import About from './components/About'
import HowItWorks from './components/HowItWorks'
import ExperienceCinema from './components/ExperienceCinema'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Faq from './components/Faq'
import Contact from './components/Contact'
import WhatsAppButton from './components/WhatsAppButton'

function AppContent({ themeSoir, onToggleTheme }) {
  const [prefillFormula, setPrefillFormula] = useState(null)
  const lenis = useLenis()

  function handleRequestQuote(formulaKey) {
    setPrefillFormula(formulaKey)
    lenis?.scrollTo('#contact', { offset: -80 })
  }

  return (
    <>
      <BrandLoader />
      <Header themeSoir={themeSoir} onToggleTheme={onToggleTheme} />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <ExperienceCinema />
        <Services onRequestQuote={handleRequestQuote} />
        <Gallery />
        <Testimonials />
        <Faq />
        <Contact prefillFormula={prefillFormula} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default function App() {
  const prefersReducedMotion = useReducedMotion()
  const [themeSoir, setThemeSoir] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('theme-soir', themeSoir)
  }, [themeSoir])

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        options={{ lerp: prefersReducedMotion ? 1 : 0.1, smoothWheel: !prefersReducedMotion }}
      >
        <AppContent
          themeSoir={themeSoir}
          onToggleTheme={() => setThemeSoir((current) => !current)}
        />
      </ReactLenis>
    </MotionConfig>
  )
}
