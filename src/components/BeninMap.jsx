import { useState } from 'react'
import { motion } from 'motion/react'
import { BENIN_CITIES, BENIN_MAP_VIEWBOX, BENIN_OUTLINE } from '../data/beninMap'

export default function BeninMap() {
  const [activeId, setActiveId] = useState('cotonou')
  const activeCity = BENIN_CITIES.find((city) => city.id === activeId) ?? BENIN_CITIES[0]

  return (
    <figure className="mt-10 overflow-hidden rounded-2xl border border-anthracite/10 bg-gradient-to-br from-[#dfe8e4] via-ivoire to-[#e8dfd2] p-5 shadow-[0_18px_40px_rgb(21_34_56_/_0.06)]">
      <div className="flex items-end justify-between gap-4">
        <div>
          <figcaption className="font-sans-body text-xs font-medium uppercase tracking-[0.2em] text-anthracite/45">
            Zone d&apos;intervention
          </figcaption>
          <p className="mt-1 font-serif-display text-xl text-anthracite">Où le oui nous trouve</p>
        </div>
        <p className="max-w-[9rem] text-right font-sans-body text-[11px] leading-snug text-anthracite/50">
          Du nord au littoral
        </p>
      </div>

      <div className="relative mt-4 grid gap-5 sm:grid-cols-[1.15fr_0.85fr] sm:items-center">
        <div className="relative mx-auto w-full max-w-[240px]">
          <svg
            viewBox={BENIN_MAP_VIEWBOX}
            className="h-auto w-full drop-shadow-sm"
            role="img"
            aria-label="Carte des villes où nous organisons des mariages"
          >
            <defs>
              <linearGradient id="beninFill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3D6B63" stopOpacity="0.38" />
                <stop offset="55%" stopColor="#3D6B63" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#D4A84B" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="oceanFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#7BA7B5" stopOpacity="0" />
                <stop offset="100%" stopColor="#7BA7B5" stopOpacity="0.4" />
              </linearGradient>
              <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <ellipse cx="130" cy="402" rx="108" ry="16" fill="url(#oceanFill)" />
            <text
              x="130"
              y="412"
              textAnchor="middle"
              className="fill-anthracite/30"
              style={{ fontSize: 8, fontFamily: 'Outfit, sans-serif', letterSpacing: '0.14em' }}
            >
              GOLFE DE GUINÉE
            </text>

            <path d={BENIN_OUTLINE} transform="translate(3 3)" fill="rgb(21 34 56 / 0.08)" />
            <path
              d={BENIN_OUTLINE}
              fill="url(#beninFill)"
              stroke="#152238"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />

            {BENIN_CITIES.map((city) => {
              const isActive = city.id === activeId
              const labelX = city.labelSide === 'left' ? city.x - 8 : city.x + 8
              const anchor = city.labelSide === 'left' ? 'end' : 'start'
              return (
                <g key={city.id}>
                  <motion.circle
                    cx={city.x}
                    cy={city.y}
                    r={isActive ? 14 : 10}
                    fill="#D4A84B"
                    fillOpacity={isActive ? 0.22 : 0}
                    animate={{ r: isActive ? [11, 15, 11] : 10, opacity: isActive ? 1 : 0 }}
                    transition={
                      isActive
                        ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0.2 }
                    }
                  />
                  <circle
                    cx={city.x}
                    cy={city.y}
                    r={isActive ? 5 : 3.5}
                    fill={isActive ? '#D4A84B' : '#152238'}
                    stroke="#F2EFE8"
                    strokeWidth="1.5"
                    filter={isActive ? 'url(#softGlow)' : undefined}
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveId(city.id)}
                    onFocus={() => setActiveId(city.id)}
                    onClick={() => setActiveId(city.id)}
                    tabIndex={0}
                    role="button"
                    aria-label={`${city.name}, ${city.role}`}
                  />
                  <text
                    x={labelX}
                    y={city.y - 8}
                    textAnchor={anchor}
                    fill={isActive ? '#152238' : 'rgb(21 34 56 / 0.55)'}
                    style={{
                      fontSize: isActive ? 9.5 : 8.5,
                      fontFamily: 'Outfit, sans-serif',
                      fontWeight: isActive ? 600 : 500,
                    }}
                    className="pointer-events-none select-none"
                  >
                    {city.name}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl bg-ivoire/80 px-4 py-3 ring-1 ring-anthracite/10">
            <p className="font-sans-body text-[10px] uppercase tracking-[0.16em] text-champagne">
              {activeCity.role}
            </p>
            <p className="mt-1 font-serif-display text-2xl text-anthracite">{activeCity.name}</p>
            <p className="mt-1 font-sans-body text-xs leading-relaxed text-anthracite/60">
              Coordination sur place, prestataires locaux et suivi jusqu&apos;au jour J.
            </p>
          </div>

          <ul className="max-h-56 space-y-1.5 overflow-y-auto pr-1" role="list">
            {BENIN_CITIES.map((city) => {
              const isActive = city.id === activeId
              return (
                <li key={city.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(city.id)}
                    onMouseEnter={() => setActiveId(city.id)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left font-sans-body text-sm transition ${
                      isActive
                        ? 'bg-anthracite text-ivoire'
                        : 'text-anthracite/70 hover:bg-anthracite/5'
                    }`}
                  >
                    <span>{city.name}</span>
                    <span
                      className={`text-[10px] uppercase tracking-wider ${
                        isActive ? 'text-champagne' : 'text-anthracite/35'
                      }`}
                    >
                      {city.role}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </figure>
  )
}
