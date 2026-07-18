export function recommendFormula({ weddingType, guestCount, budget }) {
  let score = 0

  if (guestCount > 50) score += 1
  if (guestCount > 120) score += 1

  if (budget > 8000) score += 1
  if (budget > 18000) score += 1

  if (weddingType === 'prestige') score += 1
  if (weddingType === 'intime') score -= 1

  if (score <= 1) return 'essentiel'
  if (score <= 3) return 'signature'
  return 'prestige'
}
