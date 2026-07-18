export default function FormulaCard({ formula, highlighted = false }) {
  return (
    <div
      className={`flex h-full flex-col rounded-2xl border p-8 transition ${
        highlighted
          ? 'border-champagne bg-ivoire shadow-xl ring-2 ring-champagne'
          : 'border-anthracite/10 bg-ivoire/60'
      }`}
    >
      <h3 className="font-serif-display text-2xl text-anthracite">{formula.name}</h3>
      <p className="mt-1 font-sans-body text-sm text-anthracite/70">{formula.tagline}</p>
      <p className="mt-4 font-serif-display text-lg text-terracotta">{formula.price}</p>
      <ul className="mt-6 flex-1 space-y-3 font-sans-body text-sm text-anthracite/80">
        {formula.features.map((feature) => (
          <li key={feature} className="flex gap-2">
            <span aria-hidden="true" className="text-champagne">✓</span>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  )
}
