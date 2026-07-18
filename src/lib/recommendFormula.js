export function recommendFormula({ weddingType, guestCount, budget }) {
  let score = 0

  if (guestCount > 100) score += 1
  if (guestCount > 250) score += 1

  if (budget > 5_000_000) score += 1
  if (budget > 12_000_000) score += 1

  if (weddingType === 'prestige') score += 1
  if (weddingType === 'intime') score -= 1

  if (score <= 1) return 'essentiel'
  if (score <= 3) return 'signature'
  return 'prestige'
}
