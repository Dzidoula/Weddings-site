import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

export default function BrandLoader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-anthracite"
          aria-hidden={!visible}
        >
          <p className="animate-brand-pulse font-serif-display text-3xl text-champagne md:text-4xl">
            Ever After Events
          </p>
          <p className="mt-3 font-sans-body text-xs uppercase tracking-[0.25em] text-ivoire/50">
            Pour toujours
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
