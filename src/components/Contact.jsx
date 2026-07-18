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

export default function Contact({ prefillFormula }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (prefillFormula) {
      setForm((current) => ({ ...current, formula: prefillFormula }))
    }
  }, [prefillFormula])

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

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
              <dt className="font-medium text-anthracite">Zone d'intervention</dt>
              <dd>France entière et destinations à l'étranger</dd>
            </div>
            <div>
              <dt className="font-medium text-anthracite">Email</dt>
              <dd>hello@everafterevents.fr</dd>
            </div>
            <div>
              <dt className="font-medium text-anthracite">Téléphone</dt>
              <dd>+33 1 23 45 67 89</dd>
            </div>
          </dl>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <input
              required
              type="text"
              placeholder="Votre nom"
              value={form.name}
              onChange={(event) => updateField('name', event.target.value)}
              className="rounded-lg border border-anthracite/15 bg-ivoire px-4 py-3 font-sans-body text-sm"
            />
            <input
              required
              type="email"
              placeholder="Votre email"
              value={form.email}
              onChange={(event) => updateField('email', event.target.value)}
              className="rounded-lg border border-anthracite/15 bg-ivoire px-4 py-3 font-sans-body text-sm"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <input
              type="date"
              aria-label="Date envisagée"
              value={form.eventDate}
              onChange={(event) => updateField('eventDate', event.target.value)}
              className="rounded-lg border border-anthracite/15 bg-ivoire px-4 py-3 font-sans-body text-sm"
            />
            <select
              value={form.formula}
              onChange={(event) => updateField('formula', event.target.value)}
              className="rounded-lg border border-anthracite/15 bg-ivoire px-4 py-3 font-sans-body text-sm"
            >
              <option value="">Formule envisagée</option>
              {FORMULAS.map((formula) => (
                <option key={formula.key} value={formula.key}>
                  {formula.name}
                </option>
              ))}
            </select>
          </div>
          <input
            type="text"
            placeholder="Budget approximatif"
            value={form.budget}
            onChange={(event) => updateField('budget', event.target.value)}
            className="w-full rounded-lg border border-anthracite/15 bg-ivoire px-4 py-3 font-sans-body text-sm"
          />
          <textarea
            placeholder="Parlez-nous de votre mariage de rêve"
            rows="4"
            value={form.message}
            onChange={(event) => updateField('message', event.target.value)}
            className="w-full rounded-lg border border-anthracite/15 bg-ivoire px-4 py-3 font-sans-body text-sm"
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            className="rounded-full bg-anthracite px-8 py-3 font-sans-body font-medium text-ivoire transition hover:bg-anthracite/90 disabled:opacity-60"
          >
            {status === 'sending' ? 'Envoi…' : 'Envoyer ma demande'}
          </button>
          {status === 'success' && (
            <p className="font-sans-body text-sm text-sauge">Merci ! Votre demande a bien été envoyée.</p>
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
