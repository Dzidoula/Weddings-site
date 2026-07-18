import { unsplashUrl } from '../lib/unsplash'

export default function FormulaCard({ formula, highlighted = false }) {
  const previewFeatures = formula.features.slice(0, 3)

  return (
    <div
      className={`flex h-full flex-col overflow-hidden rounded-2xl border transition duration-500 ${
        highlighted
          ? 'scale-[1.02] border-champagne bg-ivoire shadow-[0_0_0_1px_rgb(212_168_75_/_0.4),0_20px_50px_rgb(21_34_56_/_0.12)] ring-2 ring-champagne/60'
          : 'border-anthracite/10 bg-ivoire/50 hover:border-anthracite/20'
      }`}
    >
      {formula.imageId && (
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={unsplashUrl(formula.imageId, 700)}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif-display text-2xl text-anthracite">{formula.name}</h3>
        <p className="mt-3 font-serif-display text-lg text-terracotta">{formula.price}</p>
        <ul className="mt-5 flex-1 space-y-2 font-sans-body text-sm text-anthracite/75">
          {previewFeatures.map((feature) => (
            <li key={feature} className="flex gap-2">
              <span aria-hidden="true" className="text-champagne">
                ✓
              </span>
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

