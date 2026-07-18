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
            Fondée à Cotonou par une organisatrice de mariages passionnée, Ever After Events
            accompagne les couples béninois depuis 2018 dans la conception de cérémonies qui leur
            ressemblent — élégantes, sincères et sans imprévu le jour J.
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
