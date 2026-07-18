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
          Ever After Events imagine et orchestre des mariages sur-mesure au Bénin, du premier
          rendez-vous jusqu&apos;à la dernière danse.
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
