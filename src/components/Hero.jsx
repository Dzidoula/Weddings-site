import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { unsplashUrl } from '../lib/unsplash'
import { IMAGES } from '../data/images'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])

  return (
    <section id="hero" ref={ref} className="relative flex h-screen items-end overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0" aria-hidden="true">
        <img
          src={unsplashUrl(IMAGES.hero, 1920)}
          srcSet={`${unsplashUrl(IMAGES.hero, 960)} 960w, ${unsplashUrl(IMAGES.hero, 1920)} 1920w`}
          sizes="100vw"
          alt=""
          loading="eager"
          fetchPriority="high"
          className="h-full w-full scale-110 object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1220] via-[#152238]/55 to-[#152238]/25" />
      </motion.div>

      <div className="relative z-10 max-w-3xl px-6 pb-24 md:px-16 md:pb-32">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="font-serif-display text-3xl text-[#D4A84B] md:text-5xl"
        >
          Ever After Events
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
          className="mt-3 font-serif-display text-3xl leading-tight text-[#F2EFE8] md:text-5xl"
        >
          Oui. Pour toujours.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22, ease: 'easeOut' }}
          className="mt-4 max-w-xl font-sans-body text-lg text-[#F2EFE8]/85"
        >
          Tenues d&apos;éclat, cortège, saveurs et dernière danse — nous orchestrons le jour où
          votre histoire devient éternelle.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <a
            href="#experience"
            className="rounded-full bg-[#D4A84B] px-6 py-3 font-sans-body font-medium text-[#152238] transition hover:bg-[#D4A84B]/90"
          >
            Découvrir l&apos;émotion
          </a>
          <a
            href="#gallery"
            className="rounded-full border border-[#F2EFE8]/60 px-6 py-3 font-sans-body font-medium text-[#F2EFE8] transition hover:bg-[#F2EFE8]/10"
          >
            Voir des souvenirs
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 font-sans-body text-sm text-[#F2EFE8]/75"
      >
        <span className="inline-block animate-bounce">Défiler ↓</span>
      </motion.div>
    </section>
  )
}
