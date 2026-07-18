import { describe, it, expect } from 'vitest'
import { recommendFormula } from './recommendFormula'

describe('recommendFormula', () => {
  it('recommande Découverte pour un tout petit budget', () => {
    expect(recommendFormula({ weddingType: 'intime', guestCount: 40, budget: 600_000 })).toBe(
      'decouverte',
    )
  })

  it('recommande Essentiel pour un mariage classique à budget modéré', () => {
    expect(recommendFormula({ weddingType: 'classique', guestCount: 90, budget: 2_000_000 })).toBe(
      'essentiel',
    )
  })

  it('recommande Signature pour un mariage classique de taille moyenne', () => {
    expect(recommendFormula({ weddingType: 'classique', guestCount: 180, budget: 8_000_000 })).toBe(
      'signature',
    )
  })

  it('recommande Prestige pour un grand mariage haut de gamme', () => {
    expect(
      recommendFormula({ weddingType: 'prestige', guestCount: 350, budget: 15_000_000 }),
    ).toBe('prestige')
  })

  it('est déterministe : mêmes entrées, même résultat', () => {
    const input = { weddingType: 'classique', guestCount: 150, budget: 6_500_000 }
    expect(recommendFormula(input)).toBe(recommendFormula(input))
  })
})
