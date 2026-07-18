import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FAQ_ITEMS } from '../data/faq'
import { unsplashUrl } from '../lib/unsplash'
import { IMAGES } from '../data/images'

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="bg-anthracite px-6 py-24 text-ivoire md:px-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="space-y-6"
        >
          <h2 className="font-serif-display text-3xl md:text-4xl">FAQ</h2>
          <p className="font-sans-body text-sm text-ivoire/65">
            Les questions que les amoureux nous posent avant de dire oui.
          </p>
          <img
            src={unsplashUrl(IMAGES.faq, 800)}
            alt=""
            loading="lazy"
            className="hidden aspect-[4/5] w-full rounded-2xl object-cover md:block"
          />
        </motion.div>

        <div className="space-y-1">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.04, ease: 'easeOut' }}
                className="border-b border-ivoire/15"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left font-sans-body text-base font-medium text-ivoire transition hover:text-champagne"
                >
                  {item.question}
                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-champagne transition ${isOpen ? 'rotate-45' : ''}`}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 font-sans-body text-sm leading-relaxed text-ivoire/65">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
