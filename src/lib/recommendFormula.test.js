import { describe, it, expect } from 'vitest'
import { recommendFormula } from './recommendFormula'

describe('recommendFormula', () => {
  it('recommande Essentiel pour un petit mariage intime à petit budget', () => {
    expect(recommendFormula({ weddingType: 'intime', guestCount: 50, budget: 2_500_000 })).toBe(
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

  it("le type de mariage seul ne suffit pas à recommander une formule plus chère si le budget et le nombre d'invités restent faibles", () => {
    expect(recommendFormula({ weddingType: 'prestige', guestCount: 60, budget: 3_000_000 })).toBe(
      'essentiel',
    )
  })

  it('est déterministe : mêmes entrées, même résultat', () => {
    const input = { weddingType: 'classique', guestCount: 150, budget: 6_500_000 }
    expect(recommendFormula(input)).toBe(recommendFormula(input))
  })
})
