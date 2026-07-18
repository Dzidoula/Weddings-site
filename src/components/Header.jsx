import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'motion/react'

const NAV_LINKS = [
  { href: '#about', label: 'À propos' },
  { href: '#process', label: 'Parcours' },
  { href: '#experience', label: 'Expérience' },
  { href: '#services', label: 'Nos services' },
  { href: '#gallery', label: 'Galerie' },
  { href: '#testimonials', label: 'Avis' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
]

export default function Header({ themeSoir, onToggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 80)
  })

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isScrolled || menuOpen
          ? 'bg-ivoire/95 text-anthracite shadow-sm backdrop-blur'
          : 'bg-transparent text-ivoire'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className="font-serif-display text-xl tracking-tight" onClick={closeMenu}>
          Ever After Events
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans-body text-sm font-medium transition hover:text-champagne"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={themeSoir}
            aria-label={themeSoir ? 'Activer le thème jour' : 'Activer le thème soirée'}
            className={`hidden rounded-full border px-3 py-1.5 font-sans-body text-xs font-medium transition sm:inline-flex ${
              isScrolled || menuOpen
                ? 'border-anthracite/20 hover:border-champagne'
                : 'border-ivoire/40 hover:border-champagne'
            }`}
          >
            {themeSoir ? 'Jour' : 'Soirée'}
          </button>
          <a
            href="#contact"
            className="hidden rounded-full bg-champagne px-5 py-2 font-sans-body text-sm font-medium text-anthracite transition hover:bg-champagne/90 md:inline-flex"
          >
            Réserver mon oui
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-current/30 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">{menuOpen ? 'Fermer' : 'Menu'}</span>
            <span aria-hidden="true" className="font-sans-body text-lg leading-none">
              {menuOpen ? '×' : '☰'}
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="overflow-hidden border-t border-anthracite/10 bg-ivoire text-anthracite lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-3 font-sans-body text-base font-medium transition hover:bg-anthracite/5"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={onToggleTheme}
                className="mt-2 rounded-lg px-3 py-3 text-left font-sans-body text-sm text-anthracite/70"
              >
                Thème {themeSoir ? 'jour' : 'soirée'}
              </button>
              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-2 rounded-full bg-champagne px-5 py-3 text-center font-sans-body text-sm font-medium text-anthracite"
              >
                Réserver mon oui
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
