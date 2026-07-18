# Ever After Events — Site vitrine Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a one-page, animated, high-performance showcase site for the fictional wedding-planning agency "Ever After Events," covering the 6 mandatory sections plus a signature 3-step wedding configurator that recommends a pricing formula and pre-fills the contact form.

**Architecture:** A single-page React SPA (Vite) with one component per section, all mounted from `App.jsx` inside a global smooth-scroll wrapper (Lenis) and a reduced-motion-aware Motion config. State is minimal and local: `App.jsx` owns only the one cross-section value (`prefillFormula`) that the Configurator's result needs to reach the Contact form; every other component is self-contained. No backend — the contact form posts to an external form service (Formspree) configured via an environment variable.

**Tech Stack:** React 19 + Vite 8, Tailwind CSS v4 (CSS-first config via `@theme`), `motion` (the current name for Framer Motion, package `motion`, imported from `motion/react`) for animation, `lenis` (`lenis/react`) for smooth scroll, Vitest for the one piece of real logic (the configurator's recommendation function). Images are served directly from Unsplash's CDN with responsive `srcset` + `auto=format` (content-negotiated WebP/AVIF) — no binary assets committed to the repo.

## Global Constraints

- Palette (exact hex, from the approved spec): sauge `#7A8B6F`, ivoire `#FAF6EF`, terracotta `#C98A72`, champagne `#C9A66B`, anthracite `#2A2E23`. Never use pure black (`#000`) or pure white (`#fff`) for text/background — use anthracite/ivoire instead.
- Typography: `Playfair Display` (serif, titles) + `Inter` (sans, body).
- Animations: only animate `transform`/`opacity` — never `width`/`height`/`top`/`left`. All motion must respect `prefers-reduced-motion` (via `MotionConfig reducedMotion="user"`).
- Mobile-first responsive (Tailwind default breakpoints `sm/md/lg/xl`).
- No backend/persistence. Contact form submits to an external service via `VITE_FORMSPREE_ENDPOINT`.
- One-page site (`/`), 6 mandatory sections (Hero, À propos, Nos services, Galerie, Avis clients, Contact) + the configurator bonus feature integrated into "Nos services." No blog, no separate pages (explicitly out of scope per the spec).
- Images: sourced from Unsplash under the standard Unsplash License (free for commercial use, no attribution required) — the exact photo IDs used are listed in Task 3 and were verified live (HTTP 200, non-`plus.unsplash.com`/non-premium) during planning.
- No automated UI test suite (per spec) — only the pure `recommendFormula` function gets unit tests. Everything else is validated by manual QA in Task 11.

---

## File Structure

```
ever-after-events/
  index.html
  package.json
  vite.config.js
  .gitignore
  .env.example
  README.md
  public/
    favicon.svg
  src/
    main.jsx
    App.jsx
    index.css
    lib/
      unsplash.js
      recommendFormula.js
      recommendFormula.test.js
    data/
      formulas.js
      testimonials.js
      gallery.js
    components/
      Header.jsx
      Footer.jsx
      SectionDivider.jsx
      Hero.jsx
      About.jsx
      Services.jsx
      Configurator.jsx
      FormulaCard.jsx
      Gallery.jsx
      Testimonials.jsx
      Contact.jsx
  docs/superpowers/specs/2026-07-18-ever-after-events-design.md   (already committed)
  docs/superpowers/plans/2026-07-18-ever-after-events-site.md     (this file)
```

---

### Task 1: Scaffold project & tooling

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `index.html`
- Create: `.gitignore`
- Create: `src/main.jsx`
- Create: `src/App.jsx`
- Create: `src/index.css`

**Interfaces:**
- Produces: a working `npm run dev` / `npm run build` / `npm run test` toolchain that every later task builds on.

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "ever-after-events",
  "private": true,
  "version": "0.0.1",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest run"
  },
  "dependencies": {
    "react": "^19.2.7",
    "react-dom": "^19.2.7",
    "motion": "^12.42.2",
    "lenis": "^1.3.25"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^6.0.3",
    "@tailwindcss/vite": "^4.3.3",
    "tailwindcss": "^4.3.3",
    "vite": "^8.1.5",
    "vitest": "^4.1.10"
  }
}
```

- [ ] **Step 2: Create `vite.config.js`**

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'node',
  },
})
```

- [ ] **Step 3: Create `index.html`**

```html
<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Ever After Events — Wedding Planner</title>
    <meta
      name="description"
      content="Ever After Events, agence de wedding planning : conception sur-mesure de mariages inoubliables, du premier rendez-vous jusqu'au jour J."
    />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 4: Create `.gitignore`**

```
node_modules
dist
.env
*.local
```

- [ ] **Step 5: Create `src/index.css`** (minimal for now — expanded in Task 2)

```css
@import "tailwindcss";
```

- [ ] **Step 6: Create `src/main.jsx`**

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- [ ] **Step 7: Create `src/App.jsx`** (smoke-test placeholder — fully replaced in Task 4)

```jsx
export default function App() {
  return <div>Ever After Events</div>
}
```

- [ ] **Step 8: Install dependencies and verify the dev server starts**

Run: `npm install`
Expected: install completes with no errors.

Run: `npm run build`
Expected: `vite build` completes and prints `✓ built in ...` with a `dist/` folder produced containing `index.html` and hashed assets.

- [ ] **Step 9: Commit**

```bash
git add package.json vite.config.js index.html .gitignore src/index.css src/main.jsx src/App.jsx package-lock.json
git commit -m "chore: scaffold Vite + React + Tailwind v4 project"
```

---

### Task 2: Design tokens & global styles

**Files:**
- Modify: `src/index.css`

**Interfaces:**
- Produces: Tailwind utility classes for the 5 brand colors (`bg-sauge`, `text-anthracite`, `border-champagne`, etc., including `/opacity` modifiers) and the 2 font families (`font-serif-display`, `font-sans-body`), available to every component from Task 4 onward.

- [ ] **Step 1: Replace `src/index.css` with the full theme**

```css
@import "tailwindcss";
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');

@theme {
  --color-sauge: #7A8B6F;
  --color-ivoire: #FAF6EF;
  --color-terracotta: #C98A72;
  --color-champagne: #C9A66B;
  --color-anthracite: #2A2E23;

  --font-serif-display: "Playfair Display", Georgia, serif;
  --font-sans-body: "Inter", ui-sans-serif, system-ui, sans-serif;
}

body {
  background-color: var(--color-ivoire);
  color: var(--color-anthracite);
  font-family: var(--font-sans-body);
}
```

- [ ] **Step 2: Verify the tokens compile into real utilities**

Temporarily replace `src/App.jsx` content with:

```jsx
export default function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-sauge/20">
      <h1 className="font-serif-display text-4xl text-anthracite">Ever After Events</h1>
    </div>
  )
}
```

Run: `npm run dev`, open the printed local URL.
Expected: page shows "Ever After Events" in the Playfair Display serif font, dark green-ish anthracite text, on a very light sauge-tinted background — confirming both custom colors (with opacity modifier) and the custom font utility work.

- [ ] **Step 3: Commit**

```bash
git add src/index.css src/App.jsx
git commit -m "feat: add brand design tokens (colors, fonts) via Tailwind v4 theme"
```

---

### Task 3: Data layer & configurator recommendation logic (TDD)

**Files:**
- Create: `src/lib/recommendFormula.js`
- Create: `src/lib/recommendFormula.test.js`
- Create: `src/lib/unsplash.js`
- Create: `src/data/formulas.js`
- Create: `src/data/testimonials.js`
- Create: `src/data/gallery.js`

**Interfaces:**
- Produces: `recommendFormula({ weddingType, guestCount, budget }) -> 'essentiel' | 'signature' | 'prestige'` (pure function, used by `Configurator.jsx` in Task 7).
- Produces: `unsplashUrl(photoId, width) -> string` (used by `Hero.jsx`, `About.jsx`, `Gallery.jsx`).
- Produces: `FORMULAS` array of `{ key, name, tagline, price, features: string[] }` (used by `FormulaCard.jsx`, `Services.jsx`, `Configurator.jsx`, `Contact.jsx`).
- Produces: `TESTIMONIALS` array of `{ name, context, quote, rating }` (used by `Testimonials.jsx`).
- Produces: `GALLERY_IMAGES` array of `{ id, alt, caption }` (used by `Gallery.jsx`).

- [ ] **Step 1: Write the failing test for `recommendFormula`**

Create `src/lib/recommendFormula.test.js`:

```js
import { describe, it, expect } from 'vitest'
import { recommendFormula } from './recommendFormula'

describe('recommendFormula', () => {
  it('recommande Essentiel pour un petit mariage intime à petit budget', () => {
    expect(recommendFormula({ weddingType: 'intime', guestCount: 30, budget: 5000 })).toBe('essentiel')
  })

  it('recommande Signature pour un mariage classique de taille moyenne', () => {
    expect(recommendFormula({ weddingType: 'classique', guestCount: 100, budget: 15000 })).toBe('signature')
  })

  it('recommande Prestige pour un grand mariage haut de gamme', () => {
    expect(recommendFormula({ weddingType: 'prestige', guestCount: 200, budget: 25000 })).toBe('prestige')
  })

  it("le type de mariage seul ne suffit pas à recommander une formule plus chère si le budget et le nombre d'invités restent faibles", () => {
    expect(recommendFormula({ weddingType: 'prestige', guestCount: 40, budget: 6000 })).toBe('essentiel')
  })

  it('est déterministe : mêmes entrées, même résultat', () => {
    const input = { weddingType: 'classique', guestCount: 80, budget: 12000 }
    expect(recommendFormula(input)).toBe(recommendFormula(input))
  })
})
```

- [ ] **Step 2: Run the test suite and confirm it fails**

Run: `npm run test`
Expected: FAIL — `Error: Failed to resolve import "./recommendFormula"` (the module doesn't exist yet).

- [ ] **Step 3: Implement `recommendFormula`**

Create `src/lib/recommendFormula.js`:

```js
export function recommendFormula({ weddingType, guestCount, budget }) {
  let score = 0

  if (guestCount > 50) score += 1
  if (guestCount > 120) score += 1

  if (budget > 8000) score += 1
  if (budget > 18000) score += 1

  if (weddingType === 'prestige') score += 1
  if (weddingType === 'intime') score -= 1

  if (score <= 1) return 'essentiel'
  if (score <= 3) return 'signature'
  return 'prestige'
}
```

- [ ] **Step 4: Run the test suite and confirm it passes**

Run: `npm run test`
Expected: PASS — 5 tests passed.

- [ ] **Step 5: Create `src/lib/unsplash.js`**

```js
export function unsplashUrl(photoId, width) {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=80`
}
```

- [ ] **Step 6: Create `src/data/formulas.js`**

```js
export const FORMULAS = [
  {
    key: 'essentiel',
    name: 'Essentiel',
    tagline: "L'essentiel pour un jour parfait",
    price: 'À partir de 1 900 €',
    features: [
      'Coordination complète le jour J',
      '2 rendez-vous de conseil personnalisé',
      'Liste de prestataires recommandés',
      'Timeline détaillée de la journée',
    ],
  },
  {
    key: 'signature',
    name: 'Signature',
    tagline: 'Notre formule la plus demandée',
    price: 'À partir de 4 500 €',
    features: [
      'Tout ce qui est inclus dans Essentiel',
      'Recherche et négociation des prestataires',
      'Suivi de budget en temps réel',
      '6 rendez-vous de suivi',
      "Régie complète le jour J avec assistant(e)",
    ],
  },
  {
    key: 'prestige',
    name: 'Prestige',
    tagline: "L'expérience sur-mesure",
    price: 'À partir de 9 800 €',
    features: [
      'Tout ce qui est inclus dans Signature',
      'Conception artistique et scénographie complète',
      'Wedding designer dédié(e)',
      'Rendez-vous illimités',
      'Gestion des invités internationaux',
      'Essais et dégustations inclus',
    ],
  },
]
```

- [ ] **Step 7: Create `src/data/testimonials.js`**

```js
export const TESTIMONIALS = [
  {
    name: 'Camille & Antoine',
    context: 'Mariés en Provence, juin 2025',
    quote:
      'Ever After Events a transformé notre vision en une journée parfaite, sans le moindre stress. Chaque détail était pensé.',
    rating: 5,
  },
  {
    name: 'Lucie & Baptiste',
    context: 'Mariés à Annecy, septembre 2025',
    quote:
      "L'équipe a géré des invités venus de 6 pays différents avec un calme et une organisation impressionnants.",
    rating: 5,
  },
  {
    name: 'Sarah & Nicolas',
    context: 'Mariés à Bordeaux, mai 2026',
    quote:
      'Le configurateur en ligne nous a aidés à choisir la formule idéale dès le premier échange. Un vrai gain de temps.',
    rating: 5,
  },
  {
    name: 'Inès & Karim',
    context: 'Mariés à Paris, octobre 2025',
    quote: "Un accompagnement humain et professionnel du premier rendez-vous jusqu'au dernier slow.",
    rating: 4,
  },
]
```

- [ ] **Step 8: Create `src/data/gallery.js`**

All photo IDs below were verified during planning: each resolves with HTTP 200 from `images.unsplash.com` (standard Unsplash License, not a `plus.unsplash.com` premium asset).

```js
export const GALLERY_IMAGES = [
  {
    id: 'photo-1769812343890-4e406a33cfbe',
    alt: 'Arche de cérémonie extérieure décorée de fleurs pastel',
    caption: 'Cérémonie en extérieur',
  },
  {
    id: 'photo-1749491105524-1f38156c43e0',
    alt: 'Table de réception dressée avec flûtes de champagne et décoration florale',
    caption: 'Réception raffinée',
  },
  {
    id: 'photo-1733782072957-1dbf4619b7c7',
    alt: 'Alliances posées sur un livre ouvert',
    caption: 'Les petits détails comptent',
  },
  {
    id: 'photo-1720749406941-a899d2e38be3',
    alt: 'Longue table de réception fleurie de blanc et de bleu',
    caption: 'Tablées végétales',
  },
  {
    id: 'photo-1758810410416-0d4dd2a7a6cc',
    alt: 'Invités célébrant une cérémonie de mariage en bord de mer',
    caption: 'Cérémonies en bord de mer',
  },
  {
    id: 'photo-1757283583857-4bca16a7d075',
    alt: "Mariés agenouillés à l'autel pendant la cérémonie",
    caption: "L'instant du oui",
  },
]
```

- [ ] **Step 9: Commit**

```bash
git add src/lib src/data
git commit -m "feat: add configurator recommendation logic and site content data"
```

---

### Task 4: App shell — smooth scroll, reduced motion, Header, Footer, SectionDivider

**Files:**
- Create: `src/components/Header.jsx`
- Create: `src/components/Footer.jsx`
- Create: `src/components/SectionDivider.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- Produces: `<SectionDivider flip? className? />` — a reusable SVG wave divider (`text-<color>` className controls its fill via `currentColor`), used at section boundaries from Task 5 onward.
- Produces: `App.jsx` now owns the `prefillFormula` state and `handleRequestQuote(formulaKey)` handler that Task 7 (Services) and Task 10 (Contact) will consume.

- [ ] **Step 1: Create `src/components/Header.jsx`**

```jsx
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
```

- [ ] **Step 2: Create `src/components/Footer.jsx`**

```jsx
export default function Footer() {
  return (
    <footer className="bg-anthracite px-6 py-12 text-ivoire/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-serif-display text-lg text-ivoire">Ever After Events</p>
          <p className="mt-1 text-sm">Wedding planning sur-mesure, partout en France.</p>
        </div>
        <nav className="flex flex-wrap gap-6 text-sm">
          <a href="#about" className="hover:text-champagne">À propos</a>
          <a href="#services" className="hover:text-champagne">Nos services</a>
          <a href="#gallery" className="hover:text-champagne">Galerie</a>
          <a href="#contact" className="hover:text-champagne">Contact</a>
        </nav>
        <div className="flex gap-4 text-sm">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-champagne">
            Instagram
          </a>
          <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-champagne">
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
```

- [ ] **Step 3: Create `src/components/SectionDivider.jsx`**

```jsx
export default function SectionDivider({ flip = false, className = '' }) {
  return (
    <div className={`-mb-1 ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 120"
        className={`h-16 w-full md:h-24 ${flip ? 'rotate-180' : ''}`}
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,64 C240,120 480,0 720,32 C960,64 1200,120 1440,64 L1440,120 L0,120 Z"
        />
      </svg>
    </div>
  )
}
```

- [ ] **Step 4: Replace `src/App.jsx` with the shell**

```jsx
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
```

- [ ] **Step 5: Verify the shell renders**

Run: `npm run dev`, open the local URL.
Expected: a sticky transparent header with "Ever After Events" + nav links (all pointing to sections that don't exist yet — clicking does nothing visible, that's expected) and a dark footer at the bottom, with an empty page in between.

- [ ] **Step 6: Commit**

```bash
git add src/components/Header.jsx src/components/Footer.jsx src/components/SectionDivider.jsx src/App.jsx
git commit -m "feat: add app shell with smooth scroll, reduced-motion config, header and footer"
```

---

### Task 5: Hero section

**Files:**
- Create: `src/components/Hero.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: `unsplashUrl` from `src/lib/unsplash.js` (Task 3).
- Produces: `<Hero />`, no props.

- [ ] **Step 1: Create `src/components/Hero.jsx`**

```jsx
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { unsplashUrl } from '../lib/unsplash'

const HERO_IMAGE = 'photo-1571753217197-b28b8f889b7a'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section id="hero" ref={ref} className="relative flex h-screen items-end overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0" aria-hidden="true">
        <img
          src={unsplashUrl(HERO_IMAGE, 1920)}
          srcSet={`${unsplashUrl(HERO_IMAGE, 960)} 960w, ${unsplashUrl(HERO_IMAGE, 1920)} 1920w`}
          sizes="100vw"
          alt=""
          loading="eager"
          className="h-full w-full scale-110 object-cover"
        />
        <div className="absolute inset-0 bg-anthracite/50" />
      </motion.div>

      <div className="relative z-10 max-w-3xl px-6 pb-24 md:px-16 md:pb-32">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="font-serif-display text-4xl leading-tight text-ivoire md:text-6xl"
        >
          Votre plus belle histoire mérite un jour inoubliable
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="mt-4 font-sans-body text-lg text-ivoire/90"
        >
          Ever After Events imagine et orchestre des mariages sur-mesure, du premier rendez-vous
          jusqu'au dernier slow.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <a
            href="#services"
            className="rounded-full bg-champagne px-6 py-3 font-sans-body font-medium text-anthracite transition hover:bg-champagne/90"
          >
            Découvrir nos formules
          </a>
          <a
            href="#gallery"
            className="rounded-full border border-ivoire/60 px-6 py-3 font-sans-body font-medium text-ivoire transition hover:bg-ivoire/10"
          >
            Voir la galerie
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 font-sans-body text-sm text-ivoire/80"
      >
        Défiler ↓
      </motion.div>
    </section>
  )
}
```

- [ ] **Step 2: Wire `Hero` into `src/App.jsx`**

Replace the `<main>` line in `AppContent`:

```jsx
import Hero from './components/Hero'
```

```jsx
      <main>
        <Hero />
      </main>
```

- [ ] **Step 3: Verify**

Run: `npm run dev`.
Expected: full-screen hero with the couple photo, dark overlay, animated title/subtitle/CTAs fading in, and a subtle parallax on the background image when scrolling (scroll down slightly and back up to see the image shift).

- [ ] **Step 4: Commit**

```bash
git add src/components/Hero.jsx src/App.jsx
git commit -m "feat: add hero section with parallax background and staggered intro animation"
```

---

### Task 6: About section

**Files:**
- Create: `src/components/About.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: `unsplashUrl` (Task 3).
- Produces: `<About />`, no props.

- [ ] **Step 1: Create `src/components/About.jsx`**

```jsx
import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'motion/react'
import { unsplashUrl } from '../lib/unsplash'

const ABOUT_IMAGE = 'photo-1709294728779-6be509d45255'

const STATS = [
  { value: 120, suffix: '+', label: 'mariages organisés' },
  { value: 8, suffix: ' ans', label: "d'expérience" },
  { value: 98, suffix: '%', label: 'de clients comblés' },
]

function AnimatedCounter({ to, suffix }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.6 })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!isInView) return undefined
    const controls = animate(0, to, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (latest) => setValue(Math.round(latest)),
    })
    return () => controls.stop()
  }, [isInView, to])

  return (
    <span ref={ref} className="font-serif-display text-4xl text-terracotta md:text-5xl">
      {value}
      {suffix}
    </span>
  )
}

export default function About() {
  return (
    <section id="about" className="bg-ivoire px-6 py-24 md:px-16">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <img
            src={unsplashUrl(ABOUT_IMAGE, 900)}
            srcSet={`${unsplashUrl(ABOUT_IMAGE, 480)} 480w, ${unsplashUrl(ABOUT_IMAGE, 900)} 900w`}
            sizes="(min-width: 768px) 50vw, 100vw"
            alt="Fondatrice d'Ever After Events composant un bouquet de mariage"
            loading="lazy"
            className="aspect-[4/5] w-full rounded-2xl object-cover shadow-lg"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
        >
          <h2 className="font-serif-display text-3xl text-anthracite md:text-4xl">
            Une agence pensée pour vos plus beaux souvenirs
          </h2>
          <p className="mt-4 font-sans-body text-anthracite/80">
            Fondée par une wedding planner passionnée, Ever After Events accompagne les couples
            depuis 2018 dans la conception de mariages qui leur ressemblent — élégants, sincères
            et sans imprévu le jour J.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <AnimatedCounter to={stat.value} suffix={stat.suffix} />
                <p className="mt-1 font-sans-body text-sm text-anthracite/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Wire `About` into `src/App.jsx`**

```jsx
import About from './components/About'
```

```jsx
      <main>
        <Hero />
        <About />
      </main>
```

- [ ] **Step 3: Verify**

Run: `npm run dev`, scroll to the About section.
Expected: florist photo + text fade/slide in on scroll, and the 3 numbers (120+, 8 ans, 98%) count up from 0 once the section enters the viewport (only once, not on every scroll back).

- [ ] **Step 4: Commit**

```bash
git add src/components/About.jsx src/App.jsx
git commit -m "feat: add about section with animated stat counters"
```

---

### Task 7: Services, Configurator and FormulaCard

**Files:**
- Create: `src/components/FormulaCard.jsx`
- Create: `src/components/Configurator.jsx`
- Create: `src/components/Services.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: `FORMULAS` (Task 3), `recommendFormula` (Task 3), `handleRequestQuote` (Task 4, from `App.jsx`).
- Produces: `<FormulaCard formula={FormulaShape} highlighted?: boolean />`.
- Produces: `<Configurator onRecommend={(key: 'essentiel'|'signature'|'prestige') => void} />`.
- Produces: `<Services onRequestQuote={(key: string) => void} />` — this is the prop `App.jsx` wires to `handleRequestQuote`.

- [ ] **Step 1: Create `src/components/FormulaCard.jsx`**

```jsx
export default function FormulaCard({ formula, highlighted = false }) {
  return (
    <div
      className={`flex h-full flex-col rounded-2xl border p-8 transition ${
        highlighted
          ? 'border-champagne bg-ivoire shadow-xl ring-2 ring-champagne'
          : 'border-anthracite/10 bg-ivoire/60'
      }`}
    >
      <h3 className="font-serif-display text-2xl text-anthracite">{formula.name}</h3>
      <p className="mt-1 font-sans-body text-sm text-anthracite/70">{formula.tagline}</p>
      <p className="mt-4 font-serif-display text-lg text-terracotta">{formula.price}</p>
      <ul className="mt-6 flex-1 space-y-3 font-sans-body text-sm text-anthracite/80">
        {formula.features.map((feature) => (
          <li key={feature} className="flex gap-2">
            <span aria-hidden="true" className="text-champagne">✓</span>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  )
}
```

- [ ] **Step 2: Create `src/components/Configurator.jsx`**

```jsx
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FORMULAS } from '../data/formulas'
import { recommendFormula } from '../lib/recommendFormula'

const WEDDING_TYPES = [
  { value: 'intime', label: 'Intime' },
  { value: 'classique', label: 'Classique' },
  { value: 'prestige', label: 'Grand Prestige' },
]

const STEP_COUNT = 3

export default function Configurator({ onRecommend }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({ weddingType: 'classique', guestCount: 80, budget: 10000 })
  const [resultKey, setResultKey] = useState(null)

  function goNext() {
    if (step < STEP_COUNT - 1) {
      setStep(step + 1)
      return
    }
    const key = recommendFormula(answers)
    setResultKey(key)
    onRecommend(key)
  }

  function goBack() {
    setResultKey(null)
    setStep((current) => Math.max(0, current - 1))
  }

  function restart() {
    setResultKey(null)
    setStep(0)
  }

  const recommendedFormula = resultKey ? FORMULAS.find((formula) => formula.key === resultKey) : null

  return (
    <div className="mx-auto max-w-2xl rounded-2xl bg-anthracite px-6 py-10 text-ivoire md:px-12">
      <AnimatePresence mode="wait">
        {recommendedFormula ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -32 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="text-center"
          >
            <p className="font-sans-body text-sm uppercase tracking-wide text-champagne">
              Formule recommandée
            </p>
            <p className="mt-2 font-serif-display text-3xl">{recommendedFormula.name}</p>
            <p className="mt-2 font-sans-body text-ivoire/70">{recommendedFormula.tagline}</p>
            <p className="mt-4 font-sans-body text-ivoire/80">
              Retrouvez le détail de cette formule ci-dessous, ou demandez directement votre devis.
            </p>
            <button
              type="button"
              onClick={restart}
              className="mt-6 font-sans-body text-sm text-ivoire/70 underline underline-offset-4 hover:text-champagne"
            >
              Recommencer le configurateur
            </button>
          </motion.div>
        ) : (
          <motion.div
            key={`step-${step}`}
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -32 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <p className="font-sans-body text-sm text-ivoire/60">
              Étape {step + 1} sur {STEP_COUNT}
            </p>

            {step === 0 && (
              <fieldset>
                <legend className="mt-2 font-serif-display text-2xl">
                  Quel type de mariage imaginez-vous ?
                </legend>
                <div className="mt-6 flex flex-wrap gap-3">
                  {WEDDING_TYPES.map((type) => (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => setAnswers({ ...answers, weddingType: type.value })}
                      className={`rounded-full border px-5 py-2 font-sans-body text-sm transition ${
                        answers.weddingType === type.value
                          ? 'border-champagne bg-champagne text-anthracite'
                          : 'border-ivoire/30 text-ivoire hover:border-champagne'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 1 && (
              <div>
                <label htmlFor="guestCount" className="mt-2 block font-serif-display text-2xl">
                  Combien d'invités environ ?
                </label>
                <input
                  id="guestCount"
                  type="range"
                  min="10"
                  max="300"
                  step="10"
                  value={answers.guestCount}
                  onChange={(event) => setAnswers({ ...answers, guestCount: Number(event.target.value) })}
                  className="mt-6 w-full accent-champagne"
                />
                <p className="mt-2 font-sans-body text-champagne">{answers.guestCount} invités</p>
              </div>
            )}

            {step === 2 && (
              <div>
                <label htmlFor="budget" className="mt-2 block font-serif-display text-2xl">
                  Quel budget envisagez-vous ?
                </label>
                <input
                  id="budget"
                  type="range"
                  min="1500"
                  max="30000"
                  step="500"
                  value={answers.budget}
                  onChange={(event) => setAnswers({ ...answers, budget: Number(event.target.value) })}
                  className="mt-6 w-full accent-champagne"
                />
                <p className="mt-2 font-sans-body text-champagne">
                  {answers.budget.toLocaleString('fr-FR')} €
                </p>
              </div>
            )}

            <div className="mt-8 flex justify-between">
              <button
                type="button"
                onClick={goBack}
                disabled={step === 0}
                className="font-sans-body text-sm text-ivoire/60 disabled:opacity-0"
              >
                Précédent
              </button>
              <button
                type="button"
                onClick={goNext}
                className="rounded-full bg-champagne px-6 py-2 font-sans-body text-sm font-medium text-anthracite hover:bg-champagne/90"
              >
                {step === STEP_COUNT - 1 ? 'Voir ma recommandation' : 'Suivant'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
```

- [ ] **Step 3: Create `src/components/Services.jsx`**

```jsx
import { useState } from 'react'
import { motion } from 'motion/react'
import { FORMULAS } from '../data/formulas'
import Configurator from './Configurator'
import FormulaCard from './FormulaCard'

export default function Services({ onRequestQuote }) {
  const [recommendedKey, setRecommendedKey] = useState(null)

  return (
    <section id="services" className="bg-sauge/10 px-6 py-24 md:px-16">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center"
        >
          <h2 className="font-serif-display text-3xl text-anthracite md:text-4xl">Nos formules</h2>
          <p className="mx-auto mt-4 max-w-2xl font-sans-body text-anthracite/70">
            Trois façons de vous accompagner, du conseil ponctuel à la conception intégrale de
            votre mariage. Pas sûr(e) de votre formule ? Répondez à 3 questions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="mt-12"
        >
          <Configurator onRecommend={setRecommendedKey} />
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {FORMULAS.map((formula, index) => (
            <motion.div
              key={formula.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
            >
              <FormulaCard formula={formula} highlighted={formula.key === recommendedKey} />
            </motion.div>
          ))}
        </div>

        {recommendedKey && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="mt-10 text-center"
          >
            <button
              type="button"
              onClick={() => onRequestQuote(recommendedKey)}
              className="rounded-full bg-terracotta px-8 py-3 font-sans-body font-medium text-ivoire transition hover:bg-terracotta/90"
            >
              Recevoir un devis pour cette formule
            </button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Wire `Services` into `src/App.jsx`**

```jsx
import Services from './components/Services'
```

```jsx
      <main>
        <Hero />
        <About />
        <Services onRequestQuote={handleRequestQuote} />
      </main>
```

- [ ] **Step 5: Verify**

Run: `npm run dev`, scroll to "Nos formules."
Expected: the configurator runs through its 3 steps, ends by highlighting one of the 3 formula cards below it (matching ring/border), and a "Recevoir un devis pour cette formule" button appears. Clicking it should attempt a smooth-scroll to `#contact` (no visible target yet until Task 10 — that's expected, the click still shouldn't throw a console error since `lenis?.scrollTo` is optional-chained and the element not existing yet just results in Lenis's internal no-op/warning, not a crash).

- [ ] **Step 6: Commit**

```bash
git add src/components/FormulaCard.jsx src/components/Configurator.jsx src/components/Services.jsx src/App.jsx
git commit -m "feat: add services section with 3-step wedding configurator"
```

---

### Task 8: Gallery section with lightbox

**Files:**
- Create: `src/components/Gallery.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: `GALLERY_IMAGES` (Task 3), `unsplashUrl` (Task 3).
- Produces: `<Gallery />`, no props.

- [ ] **Step 1: Create `src/components/Gallery.jsx`**

```jsx
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { GALLERY_IMAGES } from '../data/gallery'
import { unsplashUrl } from '../lib/unsplash'

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)
  const activeImage = activeIndex === null ? null : GALLERY_IMAGES[activeIndex]

  return (
    <section id="gallery" className="bg-ivoire px-6 py-24 md:px-16">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center font-serif-display text-3xl text-anthracite md:text-4xl"
        >
          Galerie
        </motion.h2>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {GALLERY_IMAGES.map((image, index) => (
            <motion.button
              key={image.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1, ease: 'easeOut' }}
              className="group overflow-hidden rounded-xl"
            >
              <img
                src={unsplashUrl(image.id, 600)}
                srcSet={`${unsplashUrl(image.id, 400)} 400w, ${unsplashUrl(image.id, 600)} 600w`}
                sizes="(min-width: 768px) 33vw, 50vw"
                alt={image.alt}
                loading="lazy"
                className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-anthracite/90 p-6"
            onClick={() => setActiveIndex(null)}
          >
            <motion.img
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              src={unsplashUrl(activeImage.id, 1400)}
              alt={activeImage.alt}
              className="max-h-[85vh] max-w-full rounded-lg object-contain"
            />
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute right-6 top-6 font-sans-body text-3xl text-ivoire"
              aria-label="Fermer la galerie"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
```

- [ ] **Step 2: Wire `Gallery` into `src/App.jsx`**

```jsx
import Gallery from './components/Gallery'
```

```jsx
      <main>
        <Hero />
        <About />
        <Services onRequestQuote={handleRequestQuote} />
        <Gallery />
      </main>
```

- [ ] **Step 3: Verify**

Run: `npm run dev`, scroll to "Galerie."
Expected: a responsive grid of 6 photos, each zooming slightly on hover; clicking one opens a full-screen lightbox with the larger image, closable via the × button or by clicking the dark backdrop.

- [ ] **Step 4: Commit**

```bash
git add src/components/Gallery.jsx src/App.jsx
git commit -m "feat: add gallery section with lightbox"
```

---

### Task 9: Testimonials carousel

**Files:**
- Create: `src/components/Testimonials.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: `TESTIMONIALS` (Task 3).
- Produces: `<Testimonials />`, no props.

- [ ] **Step 1: Create `src/components/Testimonials.jsx`**

```jsx
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { TESTIMONIALS } from '../data/testimonials'

const AUTO_ADVANCE_MS = 6000

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return undefined
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % TESTIMONIALS.length)
    }, AUTO_ADVANCE_MS)
    return () => clearInterval(timer)
  }, [isPaused])

  const testimonial = TESTIMONIALS[index]

  return (
    <section
      id="testimonials"
      className="bg-anthracite px-6 py-24 text-ivoire md:px-16"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-3xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="font-serif-display text-3xl md:text-4xl"
        >
          Ce qu'ils en disent
        </motion.h2>

        <div className="relative mt-12 min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={testimonial.name}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <div aria-hidden="true" className="text-champagne">
                {'★'.repeat(testimonial.rating)}
                {'☆'.repeat(5 - testimonial.rating)}
              </div>
              <blockquote className="mt-4 font-serif-display text-xl italic text-ivoire/90">
                "{testimonial.quote}"
              </blockquote>
              <figcaption className="mt-6 font-sans-body text-sm text-ivoire/60">
                {testimonial.name} — {testimonial.context}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {TESTIMONIALS.map((item, dotIndex) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setIndex(dotIndex)}
              aria-label={`Voir le témoignage de ${item.name}`}
              className={`h-2 w-2 rounded-full transition ${
                dotIndex === index ? 'bg-champagne' : 'bg-ivoire/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Wire `Testimonials` into `src/App.jsx`**

```jsx
import Testimonials from './components/Testimonials'
```

```jsx
      <main>
        <Hero />
        <About />
        <Services onRequestQuote={handleRequestQuote} />
        <Gallery />
        <Testimonials />
      </main>
```

- [ ] **Step 3: Verify**

Run: `npm run dev`, scroll to "Ce qu'ils en disent."
Expected: one testimonial shown at a time, auto-advancing every 6 seconds, pausing while the mouse is over the section, with clickable dots to jump directly to a given testimonial.

- [ ] **Step 4: Commit**

```bash
git add src/components/Testimonials.jsx src/App.jsx
git commit -m "feat: add auto-advancing testimonials carousel"
```

---

### Task 10: Contact section (form, Formspree submission, configurator prefill)

**Files:**
- Create: `src/components/Contact.jsx`
- Create: `.env.example`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: `FORMULAS` (Task 3), `prefillFormula` prop (from `App.jsx`, Task 4).
- Produces: `<Contact prefillFormula={string|null} />`. This is the last section — after this task, `src/App.jsx` renders the full site.

- [ ] **Step 1: Create `.env.example`**

```
# Sign up for free at https://formspree.io, create a form, and paste its endpoint below.
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

- [ ] **Step 2: Create `src/components/Contact.jsx`**

```jsx
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { FORMULAS } from '../data/formulas'

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT

const EMPTY_FORM = {
  name: '',
  email: '',
  eventDate: '',
  budget: '',
  formula: '',
  message: '',
}

export default function Contact({ prefillFormula }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (prefillFormula) {
      setForm((current) => ({ ...current, formula: prefillFormula }))
    }
  }, [prefillFormula])

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!FORMSPREE_ENDPOINT) {
      console.warn(
        'VITE_FORMSPREE_ENDPOINT non configuré : le formulaire ne peut pas envoyer de message.',
      )
      setStatus('error')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      setStatus(response.ok ? 'success' : 'error')
      if (response.ok) setForm(EMPTY_FORM)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="bg-ivoire px-6 py-24 md:px-16">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <h2 className="font-serif-display text-3xl text-anthracite md:text-4xl">
            Parlons de votre mariage
          </h2>
          <p className="mt-4 font-sans-body text-anthracite/70">
            Racontez-nous votre projet, nous revenons vers vous sous 48h.
          </p>
          <dl className="mt-8 space-y-3 font-sans-body text-sm text-anthracite/70">
            <div>
              <dt className="font-medium text-anthracite">Zone d'intervention</dt>
              <dd>France entière et destinations à l'étranger</dd>
            </div>
            <div>
              <dt className="font-medium text-anthracite">Email</dt>
              <dd>hello@everafterevents.fr</dd>
            </div>
            <div>
              <dt className="font-medium text-anthracite">Téléphone</dt>
              <dd>+33 1 23 45 67 89</dd>
            </div>
          </dl>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <input
              required
              type="text"
              placeholder="Votre nom"
              value={form.name}
              onChange={(event) => updateField('name', event.target.value)}
              className="rounded-lg border border-anthracite/15 bg-white px-4 py-3 font-sans-body text-sm"
            />
            <input
              required
              type="email"
              placeholder="Votre email"
              value={form.email}
              onChange={(event) => updateField('email', event.target.value)}
              className="rounded-lg border border-anthracite/15 bg-white px-4 py-3 font-sans-body text-sm"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <input
              type="date"
              value={form.eventDate}
              onChange={(event) => updateField('eventDate', event.target.value)}
              className="rounded-lg border border-anthracite/15 bg-white px-4 py-3 font-sans-body text-sm"
            />
            <select
              value={form.formula}
              onChange={(event) => updateField('formula', event.target.value)}
              className="rounded-lg border border-anthracite/15 bg-white px-4 py-3 font-sans-body text-sm"
            >
              <option value="">Formule envisagée</option>
              {FORMULAS.map((formula) => (
                <option key={formula.key} value={formula.key}>
                  {formula.name}
                </option>
              ))}
            </select>
          </div>
          <input
            type="text"
            placeholder="Budget approximatif"
            value={form.budget}
            onChange={(event) => updateField('budget', event.target.value)}
            className="w-full rounded-lg border border-anthracite/15 bg-white px-4 py-3 font-sans-body text-sm"
          />
          <textarea
            placeholder="Parlez-nous de votre mariage de rêve"
            rows="4"
            value={form.message}
            onChange={(event) => updateField('message', event.target.value)}
            className="w-full rounded-lg border border-anthracite/15 bg-white px-4 py-3 font-sans-body text-sm"
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            className="rounded-full bg-anthracite px-8 py-3 font-sans-body font-medium text-ivoire transition hover:bg-anthracite/90 disabled:opacity-60"
          >
            {status === 'sending' ? 'Envoi…' : 'Envoyer ma demande'}
          </button>
          {status === 'success' && (
            <p className="font-sans-body text-sm text-sauge">Merci ! Votre demande a bien été envoyée.</p>
          )}
          {status === 'error' && (
            <p className="font-sans-body text-sm text-terracotta">
              Une erreur est survenue. Vérifiez la configuration du formulaire
              (VITE_FORMSPREE_ENDPOINT).
            </p>
          )}
        </motion.form>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Wire `Contact` into `src/App.jsx`** (final version of the file)

```jsx
import { useState } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import { MotionConfig } from 'motion/react'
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
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
        <AppContent />
      </ReactLenis>
    </MotionConfig>
  )
}
```

- [ ] **Step 4: Configure a real Formspree endpoint**

Sign up for a free account at formspree.io, create a form, copy its endpoint, then create a local `.env` (not committed — already in `.gitignore`):

```
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/<your-real-form-id>
```

Run: `npm run dev` (restart it after adding `.env`, Vite only reads env files on startup).

- [ ] **Step 5: Verify the full flow end-to-end**

1. Go through the configurator with each of the 3 wedding types (varying guest count/budget) and confirm the recommended formula matches what `recommendFormula` would return for those inputs.
2. Click "Recevoir un devis pour cette formule" — confirm the page smooth-scrolls to Contact and the "Formule envisagée" select is pre-set to the recommended formula.
3. Fill out the form and submit — with a real Formspree endpoint configured, confirm the success message appears and the submission shows up in the Formspree dashboard.

- [ ] **Step 6: Commit**

```bash
git add src/components/Contact.jsx src/App.jsx .env.example
git commit -m "feat: add contact section with configurator prefill and Formspree submission"
```

---

### Task 11: Final polish — favicon, meta, README, manual QA pass

**Files:**
- Create: `public/favicon.svg`
- Modify: `README.md`

**Interfaces:**
- None — this task only affects presentation, documentation, and manual verification of everything built in Tasks 1–10.

- [ ] **Step 1: Create `public/favicon.svg`**

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="8" fill="#2A2E23"/>
  <path d="M16 24s-8-5.2-8-11.2C8 9 10.5 7 13.2 7c1.6 0 3 0.8 3.8 2 0.8-1.2 2.2-2 3.8-2C23.5 7 26 9 26 12.8 26 19 18 24 16 24z" fill="#C9A66B"/>
</svg>
```

- [ ] **Step 2: Create `README.md`**

```markdown
# Ever After Events

Site vitrine one-page pour l'agence fictive de wedding planning "Ever After
Events" (Build Together Challenge). Voir `docs/superpowers/specs/2026-07-18-ever-after-events-design.md`
pour le détail du design et `docs/superpowers/plans/2026-07-18-ever-after-events-site.md`
pour le plan d'implémentation.

## Stack

React 19 + Vite 8, Tailwind CSS v4, `motion` (Framer Motion), `lenis` (smooth
scroll), Vitest.

## Setup

```bash
npm install
cp .env.example .env   # puis remplacez VITE_FORMSPREE_ENDPOINT par votre propre endpoint Formspree
npm run dev
```

## Scripts

- `npm run dev` — serveur de développement
- `npm run build` — build de production dans `dist/`
- `npm run preview` — sert le build de production localement
- `npm run test` — exécute les tests Vitest (logique du configurateur)

## Déploiement

Build statique, déployable tel quel sur Netlify ou Vercel (build command
`npm run build`, publish directory `dist`). Pensez à configurer
`VITE_FORMSPREE_ENDPOINT` dans les variables d'environnement de la plateforme.
```

- [ ] **Step 3: Manual QA pass**

Run: `npm run build && npm run preview`, then open the preview URL and check:

- [ ] Responsive: resize/inspect at mobile (375px), tablet (768px), and desktop (1440px) widths — no horizontal scroll, configurator stacks vertically on mobile, nav collapses gracefully (links hidden below `md`, only logo + CTA remain — acceptable for this scope; no hamburger menu was in the approved spec).
- [ ] `prefers-reduced-motion`: enable it in your OS/browser dev tools, reload — page content still appears (no animation gets stuck at `opacity: 0`), and scrolling feels immediate rather than smoothed.
- [ ] Keyboard navigation: Tab through the header nav, the configurator buttons/sliders, the gallery thumbnails, and the contact form — every interactive element is reachable and shows a visible focus state.
- [ ] Run Lighthouse (Chrome DevTools → Lighthouse → Desktop + Mobile). Target 90+ on Performance, Accessibility, Best Practices, SEO. If any score falls short, the most likely fixes are: adding explicit `width`/`height` (or `aspect-ratio`) to any image missing one, or reducing the hero image's requested width for small viewports.

- [ ] **Step 4: Commit**

```bash
git add public/favicon.svg README.md
git commit -m "chore: add favicon, README, and finish manual QA pass"
```

---

## Self-Review Notes

- **Spec coverage:** all 6 mandatory sections (Hero → Task 5, À propos → Task 6, Nos services → Task 7, Galerie → Task 8, Avis clients → Task 9, Contact → Task 10) and the configurator bonus feature (Task 7) are covered. Palette, fonts, animation constraints, reduced-motion, Lenis smooth-scroll, and responsive/QA requirements from the spec are each implemented in a specific task (2, 4, 5–10, 11 respectively).
- **Type consistency:** the formula key type `'essentiel' | 'signature' | 'prestige'` is produced by `recommendFormula` (Task 3), consumed identically by `Configurator` (Task 7, via `formula.key`/`onRecommend`), `Services` (`recommendedKey`/`onRequestQuote`), `App.jsx` (`prefillFormula`/`handleRequestQuote`), and `Contact` (`prefillFormula` prop, `form.formula` field) — same string values throughout, no renaming drift.
- **No placeholders:** all data (formulas, testimonials, gallery captions) and all image URLs are fully written out and were verified live during planning (HTTP 200, non-premium). The only external dependency left to the implementer is creating a personal Formspree account (Task 10, Step 4) — this is an inherent real-world requirement (a form-submission service needs its own account), not a stand-in for missing design work.
