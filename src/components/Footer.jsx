import { WHATSAPP_URL } from '../lib/whatsapp'

export default function Footer() {
  return (
    <footer className="bg-anthracite px-6 py-12 text-ivoire/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-serif-display text-lg text-ivoire">Ever After Events</p>
          <p className="mt-1 text-sm">De Fidjrossè à Parakou — chaque oui compte.</p>
        </div>
        <nav className="flex flex-wrap gap-6 text-sm">
          <a href="#about" className="hover:text-champagne">
            À propos
          </a>
          <a href="#process" className="hover:text-champagne">
            Parcours
          </a>
          <a href="#experience" className="hover:text-champagne">
            Expérience
          </a>
          <a href="#services" className="hover:text-champagne">
            Nos services
          </a>
          <a href="#gallery" className="hover:text-champagne">
            Galerie
          </a>
          <a href="#faq" className="hover:text-champagne">
            FAQ
          </a>
          <a href="#contact" className="hover:text-champagne">
            Contact
          </a>
        </nav>
        <div className="flex flex-wrap gap-4 text-sm">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-champagne"
          >
            WhatsApp
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-champagne"
          >
            Instagram
          </a>
          <a
            href="https://pinterest.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-champagne"
          >
            Pinterest
          </a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl text-xs text-ivoire/50">
        © 2026 Ever After Events — agence fictive créée dans le cadre du Build Together Challenge.
      </p>
    </footer>
  )
}
