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
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-3xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="font-serif-display text-3xl md:text-4xl"
        >
          Ce qu&apos;ils ont ressenti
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
              <span className="sr-only">{testimonial.rating} étoiles sur 5</span>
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
