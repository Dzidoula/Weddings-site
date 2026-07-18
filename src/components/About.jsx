import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'motion/react'
import { unsplashUrl } from '../lib/unsplash'
import { IMAGES } from '../data/images'

const STATS = [
  { value: 120, suffix: '+', label: 'mariages' },
  { value: 8, suffix: ' ans', label: "d'expérience" },
  { value: 98, suffix: '%', label: 'cœurs comblés' },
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
    <section id="about" className="px-6 py-24 md:px-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="grid grid-cols-2 gap-3"
        >
          <img
            src={unsplashUrl(IMAGES.aboutMain, 900)}
            alt="Couple en tenues traditionnelles"
            loading="lazy"
            className="col-span-2 aspect-[16/10] w-full rounded-2xl object-cover"
          />
          <img
            src={unsplashUrl(IMAGES.aboutSide1, 500)}
            alt="Tenue de mariée éclatante"
            loading="lazy"
            className="aspect-square w-full rounded-2xl object-cover"
          />
          <img
            src={unsplashUrl(IMAGES.aboutSide2, 500)}
            alt="Mariés en habits traditionnels"
            loading="lazy"
            className="aspect-square w-full rounded-2xl object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
        >
          <h2 className="font-serif-display text-3xl text-anthracite md:text-4xl">
            Écrire votre histoire à deux
          </h2>
          <p className="mt-4 font-sans-body leading-relaxed text-anthracite/80">
            Depuis Cotonou, nous façonnons des jours où les tissus parlent, où les familles se
            retrouvent, et où chaque regard compte. Cérémonie coutumière ou réception contemporaine
            — l&apos;essentiel, c&apos;est l&apos;émotion que vous emportez.
          </p>
          <p className="mt-3 font-sans-body leading-relaxed text-anthracite/70">
            Notre rôle : enlever le stress, garder la magie, et faire de votre oui un souvenir
            vivant.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <AnimatedCounter to={stat.value} suffix={stat.suffix} />
                <p className="mt-1 font-sans-body text-xs text-anthracite/65">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
