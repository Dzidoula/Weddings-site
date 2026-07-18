import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { DEMO_VIDEO } from '../data/media'

export default function ExperienceCinema() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  useEffect(() => {
    const video = videoRef.current
    if (!video || prefersReducedMotion) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && isPlaying) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [isPlaying, prefersReducedMotion])

  function togglePlayback() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play().catch(() => {})
      setIsPlaying(true)
    } else {
      video.pause()
      setIsPlaying(false)
    }
  }

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative isolate min-h-[85vh] overflow-hidden bg-[#0a1220]"
      aria-label="Expérience jour J"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        {prefersReducedMotion ? (
          <img src={DEMO_VIDEO.poster} alt="" className="h-full w-full object-cover opacity-80" />
        ) : (
          <video
            ref={videoRef}
            className="h-full w-full scale-105 object-cover"
            poster={DEMO_VIDEO.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          >
            <source src={DEMO_VIDEO.src} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1220]/85 via-[#0a1220]/25 to-transparent" />
      </motion.div>

      <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-6xl flex-col justify-end px-6 py-16 md:px-16 md:py-24">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="max-w-xl font-serif-display text-4xl leading-tight text-[#F2EFE8] md:text-6xl"
        >
          Le jour J, en émotions
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mt-4 max-w-md font-sans-body text-[#F2EFE8]/75"
        >
          Cortège, tenues, réception — chaque séquence pensée pour que vous n&apos;ayez qu&apos;à
          vous aimer.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <a
            href="#contact"
            className="rounded-full bg-[#D4A84B] px-7 py-3 font-sans-body text-sm font-medium text-[#152238] transition hover:bg-[#D4A84B]/90"
          >
            Dire oui avec nous
          </a>
          {!prefersReducedMotion && (
            <button
              type="button"
              onClick={togglePlayback}
              className="rounded-full border border-[#F2EFE8]/35 px-5 py-3 font-sans-body text-sm text-[#F2EFE8] transition hover:border-[#D4A84B]"
              aria-label={isPlaying ? 'Mettre la vidéo en pause' : 'Lire la vidéo'}
              aria-pressed={!isPlaying}
            >
              {isPlaying ? 'Pause' : 'Lecture'}
            </button>
          )}
        </motion.div>
      </div>
    </section>
  )
}
