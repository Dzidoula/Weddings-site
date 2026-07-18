import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { FORMULAS } from '../data/formulas'

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT

const EMPTY_FORM = {
  name: '',
  email: '',
  eventDate: '',
  budget: '',
  formula: '',
  message: '',
}

function isFormComplete(form) {
  return Object.values(form).every((value) => String(value).trim().length > 0)
}

export default function Contact({ prefillFormula }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [status, setStatus] = useState('idle')
  const [validationError, setValidationError] = useState(false)

  useEffect(() => {
    if (prefillFormula) {
      setForm((current) => ({ ...current, formula: prefillFormula }))
    }
  }, [prefillFormula])

  function updateField(field, value) {
    setValidationError(false)
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!isFormComplete(form)) {
      setValidationError(true)
      setStatus('idle')
      return
    }

    if (!FORMSPREE_ENDPOINT) {
      console.warn(
        'VITE_FORMSPREE_ENDPOINT non configuré : le formulaire ne peut pas envoyer de message.',
      )
      setStatus('error')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      setStatus(response.ok ? 'success' : 'error')
      if (response.ok) setForm(EMPTY_FORM)
    } catch {
      setStatus('error')
    }
  }

  const fieldClass =
    'w-full rounded-lg border border-anthracite/15 bg-ivoire px-4 py-3 font-sans-body text-sm outline-none transition focus:border-terracotta/40'

  return (
    <section id="contact" className="bg-ivoire px-6 py-24 md:px-16">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <h2 className="font-serif-display text-3xl text-anthracite md:text-4xl">
            Parlons de votre mariage
          </h2>
          <p className="mt-4 font-sans-body text-anthracite/70">
            Racontez-nous votre projet, nous revenons vers vous sous 48h.
          </p>
          <dl className="mt-8 space-y-3 font-sans-body text-sm text-anthracite/70">
            <div>
              <dt className="font-medium text-anthracite">Zone d&apos;intervention</dt>
              <dd>Cotonou, Porto-Novo, Abomey-Calavi et tout le Bénin</dd>
            </div>
            <div>
              <dt className="font-medium text-anthracite">Email</dt>
              <dd>hello@everafterevents.bj</dd>
            </div>
            <div>
              <dt className="font-medium text-anthracite">Téléphone</dt>
              <dd>+229 01 40 12 34 56</dd>
            </div>
          </dl>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          onSubmit={handleSubmit}
          className="relative space-y-4"
          noValidate
        >
          {status === 'sending' && (
            <div
              className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-2xl bg-ivoire/95 backdrop-blur-sm"
              role="status"
              aria-live="polite"
            >
              <span
                className="h-10 w-10 animate-spin rounded-full border-2 border-anthracite/15 border-t-terracotta"
                aria-hidden="true"
              />
              <p className="mt-5 font-serif-display text-xl text-anthracite">
                Envoi en cours
              </p>
              <p className="mt-2 max-w-xs text-center font-sans-body text-sm text-anthracite/60">
                Nous transmettons votre demande à notre équipe. Merci de patienter quelques
                instants…
              </p>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block font-sans-body text-xs font-medium text-anthracite/70">
                Votre nom
              </span>
              <input
                required
                type="text"
                placeholder="Ex. : Adjoa & Kofi"
                value={form.name}
                onChange={(event) => updateField('name', event.target.value)}
                disabled={status === 'sending'}
                className={fieldClass}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block font-sans-body text-xs font-medium text-anthracite/70">
                Votre email
              </span>
              <input
                required
                type="email"
                placeholder="vous@exemple.bj"
                value={form.email}
                onChange={(event) => updateField('email', event.target.value)}
                disabled={status === 'sending'}
                className={fieldClass}
              />
            </label>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block font-sans-body text-xs font-medium text-anthracite/70">
                Date de l&apos;événement
              </span>
              <input
                required
                type="date"
                aria-label="Date de l'événement"
                value={form.eventDate}
                onChange={(event) => updateField('eventDate', event.target.value)}
                disabled={status === 'sending'}
                className={fieldClass}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block font-sans-body text-xs font-medium text-anthracite/70">
                Formule envisagée
              </span>
              <select
                required
                value={form.formula}
                onChange={(event) => updateField('formula', event.target.value)}
                disabled={status === 'sending'}
                className={fieldClass}
              >
                <option value="">Choisir une formule</option>
                {FORMULAS.map((formula) => (
                  <option key={formula.key} value={formula.key}>
                    {formula.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block font-sans-body text-xs font-medium text-anthracite/70">
              Budget approximatif (FCFA)
            </span>
            <input
              required
              type="text"
              placeholder="Ex. : 5 000 000 FCFA"
              value={form.budget}
              onChange={(event) => updateField('budget', event.target.value)}
              disabled={status === 'sending'}
              className={fieldClass}
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-sans-body text-xs font-medium text-anthracite/70">
              Votre message
            </span>
            <textarea
              required
              placeholder="Parlez-nous de votre mariage de rêve"
              rows="4"
              value={form.message}
              onChange={(event) => updateField('message', event.target.value)}
              disabled={status === 'sending'}
              className={fieldClass}
            />
          </label>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="rounded-full bg-anthracite px-8 py-3 font-sans-body font-medium text-ivoire transition hover:bg-anthracite/90 disabled:opacity-60"
          >
            Envoyer ma demande
          </button>
          {validationError && (
            <p className="font-sans-body text-sm text-terracotta">
              Merci de renseigner tous les champs avant d&apos;envoyer votre demande.
            </p>
          )}
          {status === 'success' && (
            <p className="font-sans-body text-sm text-sauge">
              Merci ! Votre demande a bien été envoyée. Nous vous recontactons sous 48h.
            </p>
          )}
          {status === 'error' && (
            <p className="font-sans-body text-sm text-terracotta">
              Une erreur est survenue. Vérifiez la configuration du formulaire
              (VITE_FORMSPREE_ENDPOINT).
            </p>
          )}
        </motion.form>
      </div>
    </section>
  )
}
