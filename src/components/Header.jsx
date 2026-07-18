import { useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'motion/react'

const NAV_LINKS = [
  { href: '#about', label: 'À propos' },
  { href: '#services', label: 'Nos services' },
  { href: '#gallery', label: 'Galerie' },
  { href: '#testimonials', label: 'Avis clients' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 80)
  })

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isScrolled ? 'bg-ivoire/95 text-anthracite shadow-sm backdrop-blur' : 'bg-transparent text-ivoire'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className="font-serif-display text-xl">
          Ever After Events
        </a>
        <nav className="hidden gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans-body text-sm font-medium transition hover:text-terracotta"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="rounded-full bg-champagne px-5 py-2 font-sans-body text-sm font-medium text-anthracite transition hover:bg-champagne/90"
        >
          Réserver un appel
        </a>
      </div>
    </motion.header>
  )
}
