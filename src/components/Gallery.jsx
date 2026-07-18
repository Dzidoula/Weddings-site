import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { GALLERY_IMAGES } from '../data/gallery'
import { unsplashUrl } from '../lib/unsplash'

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)
  const activeImage = activeIndex === null ? null : GALLERY_IMAGES[activeIndex]

  useEffect(() => {
    if (activeIndex === null) return
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setActiveIndex(null)
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [activeIndex])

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
              onClick={(event) => event.stopPropagation()}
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
