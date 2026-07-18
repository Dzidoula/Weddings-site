import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FORMULAS } from '../data/formulas'
import { recommendFormula } from '../lib/recommendFormula'
import { formatFcfa } from '../lib/unsplash'

const WEDDING_TYPES = [
  { value: 'intime', label: 'Intime & tendre' },
  { value: 'classique', label: 'Élégant' },
  { value: 'prestige', label: 'Grand rêve' },
]

const STEP_COUNT = 3

function budgetBarPercent(budget) {
  const min = 600_000
  const max = 20_000_000
  return Math.min(100, Math.max(0, ((budget - min) / (max - min)) * 100))
}

function downloadDevis(formula, answers) {
  const lines = [
    'Ever After Events — Estimation de devis',
    '----------------------------------------',
    `Formule recommandée : ${formula.name}`,
    `Tarif indicatif : ${formula.price}`,
    `Type de mariage : ${answers.weddingType}`,
    `Invités estimés : ${answers.guestCount}`,
    `Budget indiqué : ${formatFcfa(answers.budget)}`,
    '',
    'Ce document est une estimation indicative.',
    'Contact : hello@everafterevents.bj · +229 01 40 12 34 56',
  ]
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `devis-ever-after-${formula.key}.txt`
  link.click()
  URL.revokeObjectURL(url)
}

async function shareResult(formula) {
  const text = `Ever After Events me recommande la formule ${formula.name} (${formula.price}).`
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Ever After Events', text, url: window.location.href })
      return
    } catch {
      /* fall through */
    }
  }
  await navigator.clipboard?.writeText(`${text} ${window.location.href}`)
}

export default function Configurator({ onRecommend }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({
    weddingType: 'classique',
    guestCount: 150,
    budget: 2_000_000,
  })
  const [resultKey, setResultKey] = useState(null)
  const [shareNote, setShareNote] = useState('')

  function goNext() {
    if (step < STEP_COUNT - 1) {
      setStep(step + 1)
      return
    }
    const key = recommendFormula(answers)
    setResultKey(key)
    onRecommend(key)
  }

  function goBack() {
    setResultKey(null)
    setShareNote('')
    setStep((current) => Math.max(0, current - 1))
  }

  function restart() {
    setResultKey(null)
    setShareNote('')
    setStep(0)
  }

  const recommendedFormula = resultKey ? FORMULAS.find((formula) => formula.key === resultKey) : null

  return (
    <div className="mx-auto max-w-2xl rounded-2xl bg-anthracite px-6 py-10 text-ivoire md:px-12">
      <AnimatePresence mode="wait">
        {recommendedFormula ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, x: -32 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-center"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="font-sans-body text-sm uppercase tracking-[0.2em] text-champagne"
            >
              Formule recommandée
            </motion.p>
            <p className="mt-3 font-serif-display text-4xl">{recommendedFormula.name}</p>
            <p className="mt-2 font-sans-body text-ivoire/70">{recommendedFormula.tagline}</p>
            <p className="mt-4 font-serif-display text-xl text-champagne">{recommendedFormula.price}</p>

            <div className="mx-auto mt-8 max-w-sm text-left">
              <div className="flex justify-between font-sans-body text-xs text-ivoire/55">
                <span>Votre budget</span>
                <span>{formatFcfa(answers.budget)}</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-ivoire/15">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${budgetBarPercent(answers.budget)}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full rounded-full bg-champagne"
                />
              </div>
              <p className="mt-3 font-sans-body text-sm text-ivoire/70">
                {answers.guestCount} invités · ambiance {answers.weddingType}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => downloadDevis(recommendedFormula, answers)}
                className="rounded-full border border-ivoire/30 px-5 py-2 font-sans-body text-sm transition hover:border-champagne hover:text-champagne"
              >
                Télécharger l&apos;estimation
              </button>
              <button
                type="button"
                onClick={async () => {
                  await shareResult(recommendedFormula)
                  setShareNote('Lien prêt à partager')
                }}
                className="rounded-full border border-ivoire/30 px-5 py-2 font-sans-body text-sm transition hover:border-champagne hover:text-champagne"
              >
                Partager
              </button>
            </div>
            {shareNote && (
              <p className="mt-3 font-sans-body text-xs text-sauge">{shareNote}</p>
            )}

            <button
              type="button"
              onClick={restart}
              className="mt-6 font-sans-body text-sm text-ivoire/70 underline underline-offset-4 hover:text-champagne"
            >
              Recommencer le configurateur
            </button>
          </motion.div>
        ) : (
          <motion.div
            key={`step-${step}`}
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -32 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <div className="mb-4 flex gap-2">
              {Array.from({ length: STEP_COUNT }).map((_, index) => (
                <span
                  key={index}
                  className={`h-1 flex-1 rounded-full transition ${
                    index <= step ? 'bg-champagne' : 'bg-ivoire/20'
                  }`}
                />
              ))}
            </div>
            <p className="font-sans-body text-sm text-ivoire/60">
              Étape {step + 1} sur {STEP_COUNT}
            </p>

            {step === 0 && (
              <fieldset>
                <legend className="mt-2 font-serif-display text-2xl">
                  Quelle émotion imaginez-vous ?
                </legend>
                <div className="mt-6 flex flex-wrap gap-3">
                  {WEDDING_TYPES.map((type) => (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => setAnswers({ ...answers, weddingType: type.value })}
                      className={`rounded-full border px-5 py-2 font-sans-body text-sm transition ${
                        answers.weddingType === type.value
                          ? 'border-champagne bg-champagne text-anthracite'
                          : 'border-ivoire/30 text-ivoire hover:border-champagne'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 1 && (
              <div>
                <label htmlFor="guestCount" className="mt-2 block font-serif-display text-2xl">
                  Combien d&apos;invités environ ?
                </label>
                <input
                  id="guestCount"
                  type="range"
                  min="30"
                  max="500"
                  step="10"
                  value={answers.guestCount}
                  onChange={(event) =>
                    setAnswers({ ...answers, guestCount: Number(event.target.value) })
                  }
                  className="mt-6 w-full accent-champagne"
                />
                <p className="mt-2 font-sans-body text-champagne">{answers.guestCount} invités</p>
              </div>
            )}

            {step === 2 && (
              <div>
                <label htmlFor="budget" className="mt-2 block font-serif-display text-2xl">
                  Quel budget envisagez-vous ?
                </label>
                <input
                  id="budget"
                  type="range"
                  min="600000"
                  max="20000000"
                  step="100000"
                  value={answers.budget}
                  onChange={(event) =>
                    setAnswers({ ...answers, budget: Number(event.target.value) })
                  }
                  className="mt-6 w-full accent-champagne"
                />
                <p className="mt-2 font-sans-body text-champagne">{formatFcfa(answers.budget)}</p>
              </div>
            )}

            <div className="mt-8 flex justify-between">
              <button
                type="button"
                onClick={goBack}
                disabled={step === 0}
                className="font-sans-body text-sm text-ivoire/60 disabled:opacity-0"
              >
                Précédent
              </button>
              <button
                type="button"
                onClick={goNext}
                className="rounded-full bg-champagne px-6 py-2 font-sans-body text-sm font-medium text-anthracite hover:bg-champagne/90"
              >
                {step === STEP_COUNT - 1 ? 'Voir ma recommandation' : 'Suivant'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
