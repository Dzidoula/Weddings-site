import { useState } from 'react'
import { motion } from 'motion/react'
import { FORMULAS } from '../data/formulas'
import Configurator from './Configurator'
import FormulaCard from './FormulaCard'
import ServiceExtras from './ServiceExtras'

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
          <p className="mx-auto mt-3 max-w-xl font-sans-body text-anthracite/70">
            Quatre façons d&apos;accompagner votre oui — de 600 000 FCFA à Prestige. Pas sûr(e) ?
            Le configurateur vous guide en 3 questions.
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

        <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {FORMULAS.map((formula, index) => (
            <motion.div
              key={formula.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: 'easeOut' }}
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

        <ServiceExtras />
      </div>
    </section>
  )
}
