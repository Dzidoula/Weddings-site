import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { TESTIMONIALS } from '../data/testimonials'

const AUTO_ADVANCE_MS = 5500

function initials(name) {
  return name
    .split(/[&·,]/)
    .map((part) => part.trim()[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export default function Testimonials() {
  const prefersReducedMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [hoverPaused, setHoverPaused] = useState(false)
  const [tabHidden, setTabHidden] = useState(false)
  const touchStartX = useRef(null)
  const total = TESTIMONIALS.length
  const isPaused = hoverPaused || tabHidden
  const autoplayActive = !prefersReducedMotion && !isPaused

  function goTo(nextIndex, dir = 1) {
    setDirection(dir)
    setIndex(((nextIndex % total) + total) % total)
  }

  function goNext() {
    goTo(index + 1, 1)
  }

  function goPrev() {
    goTo(index - 1, -1)
  }

  useEffect(() => {
    if (!autoplayActive) return undefined

    const timer = setInterval(() => {
      setDirection(1)
      setIndex((current) => (current + 1) % total)
    }, AUTO_ADVANCE_MS)

    return () => clearInterval(timer)
  }, [autoplayActive, total, index])

  useEffect(() => {
    function onVisibility() {
      setTabHidden(document.hidden)
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  function onTouchStart(event) {
    touchStartX.current = event.changedTouches[0].clientX
  }

  function onTouchEnd(event) {
    if (touchStartX.current === null) return
    const delta = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 48) return
    if (delta < 0) goNext()
    else goPrev()
  }

  const testimonial = TESTIMONIALS[index]

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-anthracite px-6 py-24 text-ivoire md:px-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-champagne/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-sauge/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center"
        >
          <p className="font-sans-body text-xs tracking-[0.28em] text-champagne uppercase">
            Avis de couples
          </p>
          <h2 className="mt-3 font-serif-display text-3xl md:text-4xl">
            Ce qu&apos;ils ont ressenti
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-sans-body text-sm text-ivoire/65 md:text-base">
            Des histoires vraies, racontées après le jour J — la plus belle preuve de confiance.
          </p>
        </motion.div>

        <div
          className="mt-12"
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          onFocusCapture={() => setHoverPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setHoverPaused(false)
            }
          }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="relative">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Témoignage précédent"
              className="absolute top-1/2 left-0 z-10 hidden -translate-x-2 -translate-y-1/2 items-center justify-center rounded-full border border-ivoire/20 bg-anthracite/80 p-3 text-ivoire transition hover:border-champagne/60 hover:text-champagne focus-visible:ring-2 focus-visible:ring-champagne focus-visible:outline-none md:flex lg:-translate-x-14"
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Témoignage suivant"
              className="absolute top-1/2 right-0 z-10 hidden translate-x-2 -translate-y-1/2 items-center justify-center rounded-full border border-ivoire/20 bg-anthracite/80 p-3 text-ivoire transition hover:border-champagne/60 hover:text-champagne focus-visible:ring-2 focus-visible:ring-champagne focus-visible:outline-none md:flex lg:translate-x-14"
            >
              <ChevronRight />
            </button>

            <div
              className="relative min-h-[280px] overflow-hidden rounded-2xl border border-ivoire/10 bg-ivoire/[0.04] px-6 py-10 backdrop-blur-sm md:min-h-[300px] md:px-14 md:py-12"
              aria-live="polite"
              aria-atomic="true"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-6 font-serif-display text-7xl leading-none text-champagne/25 md:left-10"
              >
                “
              </span>

              <AnimatePresence mode="wait" custom={direction}>
                <motion.figure
                  key={testimonial.name}
                  custom={direction}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction > 0 ? 48 : -48 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction > 0 ? -48 : 48 }
                  }
                  transition={{ duration: prefersReducedMotion ? 0.2 : 0.45, ease: 'easeOut' }}
                  className="relative text-center"
                >
                  <div className="flex justify-center gap-1" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, star) => (
                      <span
                        key={star}
                        className={
                          star < testimonial.rating ? 'text-champagne' : 'text-ivoire/25'
                        }
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="sr-only">{testimonial.rating} étoiles sur 5</span>

                  <blockquote className="mt-6 font-serif-display text-xl leading-relaxed text-ivoire/95 italic md:text-2xl md:leading-relaxed">
                    {testimonial.quote}
                  </blockquote>

                  <figcaption className="mt-8 flex flex-col items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-champagne/40 bg-champagne/15 font-sans-body text-sm font-medium tracking-wide text-champagne">
                      {initials(testimonial.name)}
                    </span>
                    <div>
                      <p className="font-sans-body text-sm font-medium tracking-wide text-ivoire">
                        {testimonial.name}
                      </p>
                      <p className="mt-1 font-sans-body text-xs text-ivoire/55">
                        {testimonial.context}
                      </p>
                    </div>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-5">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Témoignage précédent"
                className="flex items-center justify-center rounded-full border border-ivoire/20 p-2.5 text-ivoire transition hover:border-champagne/60 hover:text-champagne focus-visible:ring-2 focus-visible:ring-champagne focus-visible:outline-none md:hidden"
              >
                <ChevronLeft />
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Choisir un avis">
                {TESTIMONIALS.map((item, dotIndex) => {
                  const active = dotIndex === index
                  return (
                    <button
                      key={item.name}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => goTo(dotIndex, dotIndex > index ? 1 : -1)}
                      aria-label={`Voir le témoignage de ${item.name}`}
                      className={`h-2 rounded-full transition-all duration-300 focus-visible:ring-2 focus-visible:ring-champagne focus-visible:outline-none ${
                        active
                          ? 'w-8 bg-champagne'
                          : 'w-2 bg-ivoire/30 hover:bg-ivoire/50'
                      }`}
                    />
                  )
                })}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Témoignage suivant"
                className="flex items-center justify-center rounded-full border border-ivoire/20 p-2.5 text-ivoire transition hover:border-champagne/60 hover:text-champagne focus-visible:ring-2 focus-visible:ring-champagne focus-visible:outline-none md:hidden"
              >
                <ChevronRight />
              </button>
            </div>

            <div className="flex w-full max-w-xs flex-col items-center gap-2">
              <div
                className="h-[2px] w-full overflow-hidden rounded-full bg-ivoire/15"
                aria-hidden="true"
              >
                <div
                  key={`${index}-${autoplayActive}`}
                  className={`h-full origin-left bg-champagne ${
                    autoplayActive ? 'animate-testimonial-progress' : 'w-0'
                  }`}
                  style={
                    autoplayActive
                      ? { animationDuration: `${AUTO_ADVANCE_MS}ms` }
                      : undefined
                  }
                />
              </div>
              <p className="font-sans-body text-[11px] tracking-wide text-ivoire/40">
                {index + 1} / {total}
                {autoplayActive ? ' · défilement automatique' : ' · en pause'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ChevronLeft() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 6L9 12L15 18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChevronRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 6L15 12L9 18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
