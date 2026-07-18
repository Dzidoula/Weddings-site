import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { GALLERY_IMAGES } from '../data/gallery'
import { unsplashUrl } from '../lib/unsplash'

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)
  const touchStartX = useRef(null)
  const activeImage = activeIndex === null ? null : GALLERY_IMAGES[activeIndex]

  useEffect(() => {
    if (activeIndex === null) return undefined

    function handleKey(event) {
      if (event.key === 'Escape') setActiveIndex(null)
      if (event.key === 'ArrowRight') {
        setActiveIndex((current) => (current + 1) % GALLERY_IMAGES.length)
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((current) => (current - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [activeIndex])

  function onTouchStart(event) {
    touchStartX.current = event.changedTouches[0].clientX
  }

  function onTouchEnd(event) {
    if (touchStartX.current === null || activeIndex === null) return
    const delta = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 50) return
    if (delta < 0) {
      setActiveIndex((current) => (current + 1) % GALLERY_IMAGES.length)
    } else {
      setActiveIndex((current) => (current - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)
    }
  }

  return (
    <section id="gallery" className="px-6 py-24 md:px-16">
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
        <p className="mx-auto mt-3 max-w-lg text-center font-sans-body text-sm text-anthracite/65">
          Tenues, regards, cérémonies — des images qui donnent envie de dire oui.
        </p>

        <div className="-mx-6 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
          {GALLERY_IMAGES.map((image, index) => (
            <motion.button
              key={image.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: 'easeOut' }}
              className="group relative w-[78vw] shrink-0 snap-center overflow-hidden rounded-xl md:w-auto"
            >
              <img
                src={unsplashUrl(image.id, 600)}
                srcSet={`${unsplashUrl(image.id, 400)} 400w, ${unsplashUrl(image.id, 600)} 600w`}
                sizes="(min-width: 768px) 33vw, 78vw"
                alt={image.alt}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105 md:aspect-square"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-anthracite/80 to-transparent px-4 pb-4 pt-10 text-left font-sans-body text-sm text-ivoire opacity-100 transition md:opacity-0 md:group-hover:opacity-100">
                {image.caption}
              </span>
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-anthracite/92 p-6"
            onClick={() => setActiveIndex(null)}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <motion.figure
              key={activeImage.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-w-5xl"
            >
              <img
                src={unsplashUrl(activeImage.id, 1400)}
                alt={activeImage.alt}
                className="max-h-[78vh] max-w-full rounded-lg object-contain"
              />
              <figcaption className="mt-4 text-center font-sans-body text-sm text-ivoire/75">
                {activeImage.caption} · glissez ou utilisez ← →
              </figcaption>
            </motion.figure>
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
