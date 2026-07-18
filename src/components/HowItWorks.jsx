import { motion } from 'motion/react'
import { PROCESS_STEPS, PARTNERS } from '../data/process'
import { unsplashUrl } from '../lib/unsplash'

export default function HowItWorks() {
  return (
    <section id="process" className="px-6 py-24 md:px-16">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <h2 className="font-serif-display text-3xl text-anthracite md:text-4xl">
            Notre parcours vers le oui
          </h2>
          <p className="mt-3 font-sans-body text-anthracite/70">
            Trois temps pour transformer une promesse en journée inoubliable — avec vous, à chaque
            étape.
          </p>
        </motion.div>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((step, index) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.1, ease: 'easeOut' }}
              className="group overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={unsplashUrl(step.imageId, 700)}
                  srcSet={`${unsplashUrl(step.imageId, 400)} 400w, ${unsplashUrl(step.imageId, 700)} 700w`}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-anthracite/90 via-anthracite/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-sans-body text-xs tracking-[0.2em] text-champagne">
                    {step.number}
                  </p>
                  <h3 className="mt-1 font-serif-display text-2xl text-ivoire">{step.title}</h3>
                  <p className="mt-2 font-sans-body text-sm leading-relaxed text-ivoire/75">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mt-14"
        >
          <p className="font-sans-body text-xs uppercase tracking-[0.2em] text-anthracite/45">
            Lieux d&apos;émotion
          </p>
          <p className="mt-2 max-w-xl font-sans-body text-sm text-anthracite/65">
            Des cadres qui inspirent déjà le « oui » — du bord de mer aux villas de réception.
          </p>
          <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            {PARTNERS.map((place, index) => (
              <motion.li
                key={place.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="group relative aspect-[5/4] overflow-hidden rounded-xl"
              >
                <img
                  src={unsplashUrl(place.imageId, 500)}
                  alt={place.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-600 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-anthracite/40" />
                <span className="absolute inset-x-0 bottom-3 px-3 font-serif-display text-lg text-ivoire">
                  {place.name}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
