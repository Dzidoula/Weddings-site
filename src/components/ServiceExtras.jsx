import { motion } from 'motion/react'
import { SERVICE_EXTRAS } from '../data/serviceExtras'
import { unsplashUrl } from '../lib/unsplash'

function FeaturedScene({ service, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: 'easeOut' }}
      className="group relative min-h-[380px] overflow-hidden rounded-3xl md:min-h-[440px]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.img
          src={unsplashUrl(service.imageId, 1200)}
          srcSet={`${unsplashUrl(service.imageId, 800)} 800w, ${unsplashUrl(service.imageId, 1200)} 1200w`}
          sizes="(min-width: 1024px) 33vw, 100vw"
          alt={service.title}
          loading="lazy"
          initial={{ scale: 1.12 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
          className="h-full w-full object-cover transition duration-[1.6s] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1220]/92 via-[#0a1220]/35 to-transparent" />
      </div>

      <div className="relative z-10 flex h-full min-h-[380px] flex-col justify-end p-7 md:min-h-[440px] md:p-8">
        <h4 className="font-serif-display text-3xl text-[#F2EFE8]">{service.title}</h4>
        <p className="mt-2 max-w-md font-sans-body text-sm leading-relaxed text-[#F2EFE8]/75">
          {service.description}
        </p>
      </div>
    </motion.article>
  )
}

export default function ServiceExtras() {
  const featured = SERVICE_EXTRAS.filter((item) => item.featured)
  const others = SERVICE_EXTRAS.filter((item) => !item.featured)

  return (
    <div className="mt-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mx-auto max-w-2xl text-center"
      >
        <h3 className="font-serif-display text-2xl text-anthracite md:text-3xl">
          Prestations pour le grand jour
        </h3>
        <p className="mt-3 font-sans-body text-anthracite/70">
          Tenues, table, cortège, beauté, musique — tout ce qui fait battre le cœur le jour J.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {featured.map((service, index) => (
          <FeaturedScene key={service.key} service={service} index={index} />
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-5">
        {others.map((service, index) => (
          <motion.article
            key={service.key}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (index % 5) * 0.05, ease: 'easeOut' }}
            className="group relative aspect-[3/4] overflow-hidden rounded-2xl"
          >
            <img
              src={unsplashUrl(service.imageId, 700)}
              alt={service.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-anthracite/85 via-anthracite/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <p className="font-serif-display text-lg text-ivoire md:text-xl">{service.title}</p>
              <p className="mt-1 hidden font-sans-body text-xs leading-relaxed text-ivoire/70 sm:block">
                {service.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )
}
