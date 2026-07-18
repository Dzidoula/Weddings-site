import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FORMULAS } from '../data/formulas'
import { recommendFormula } from '../lib/recommendFormula'

const WEDDING_TYPES = [
  { value: 'intime', label: 'Intime' },
  { value: 'classique', label: 'Classique' },
  { value: 'prestige', label: 'Grand Prestige' },
]

const STEP_COUNT = 3

export default function Configurator({ onRecommend }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({
    weddingType: 'classique',
    guestCount: 150,
    budget: 5_000_000,
  })
  const [resultKey, setResultKey] = useState(null)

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
    setStep((current) => Math.max(0, current - 1))
  }

  function restart() {
    setResultKey(null)
    setStep(0)
  }

  const recommendedFormula = resultKey ? FORMULAS.find((formula) => formula.key === resultKey) : null

  return (
    <div className="mx-auto max-w-2xl rounded-2xl bg-anthracite px-6 py-10 text-ivoire md:px-12">
      <AnimatePresence mode="wait">
        {recommendedFormula ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -32 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="text-center"
          >
            <p className="font-sans-body text-sm uppercase tracking-wide text-champagne">
              Formule recommandée
            </p>
            <p className="mt-2 font-serif-display text-3xl">{recommendedFormula.name}</p>
            <p className="mt-2 font-sans-body text-ivoire/70">{recommendedFormula.tagline}</p>
            <p className="mt-4 font-sans-body text-ivoire/80">
              Retrouvez le détail de cette formule ci-dessous, ou demandez directement votre devis.
            </p>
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
            <p className="font-sans-body text-sm text-ivoire/60">
              Étape {step + 1} sur {STEP_COUNT}
            </p>

            {step === 0 && (
              <fieldset>
                <legend className="mt-2 font-serif-display text-2xl">
                  Quel type de mariage imaginez-vous ?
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
                  Combien d'invités environ ?
                </label>
                <input
                  id="guestCount"
                  type="range"
                  min="30"
                  max="500"
                  step="10"
                  value={answers.guestCount}
                  onChange={(event) => setAnswers({ ...answers, guestCount: Number(event.target.value) })}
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
                  min="1000000"
                  max="20000000"
                  step="250000"
                  value={answers.budget}
                  onChange={(event) => setAnswers({ ...answers, budget: Number(event.target.value) })}
                  className="mt-6 w-full accent-champagne"
                />
                <p className="mt-2 font-sans-body text-champagne">
                  {answers.budget.toLocaleString('fr-FR')} FCFA
                </p>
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
