import { describe, it, expect } from 'vitest'
import { recommendFormula } from './recommendFormula'

describe('recommendFormula', () => {
  it('recommande Essentiel pour un petit mariage intime à petit budget', () => {
    expect(recommendFormula({ weddingType: 'intime', guestCount: 30, budget: 5000 })).toBe('essentiel')
  })

  it('recommande Signature pour un mariage classique de taille moyenne', () => {
    expect(recommendFormula({ weddingType: 'classique', guestCount: 100, budget: 15000 })).toBe('signature')
  })

  it('recommande Prestige pour un grand mariage haut de gamme', () => {
    expect(recommendFormula({ weddingType: 'prestige', guestCount: 200, budget: 25000 })).toBe('prestige')
  })

  it("le type de mariage seul ne suffit pas à recommander une formule plus chère si le budget et le nombre d'invités restent faibles", () => {
    expect(recommendFormula({ weddingType: 'prestige', guestCount: 40, budget: 6000 })).toBe('essentiel')
  })

  it('est déterministe : mêmes entrées, même résultat', () => {
    const input = { weddingType: 'classique', guestCount: 80, budget: 12000 }
    expect(recommendFormula(input)).toBe(recommendFormula(input))
  })
})
