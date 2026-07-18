export function recommendFormula({ weddingType, guestCount, budget }) {
  let score = 0

  if (guestCount > 80) score += 1
  if (guestCount > 200) score += 1

  if (budget > 1_200_000) score += 1
  if (budget > 5_000_000) score += 1
  if (budget > 12_000_000) score += 1

  if (weddingType === 'prestige') score += 1
  if (weddingType === 'intime') score -= 1

  if (budget <= 900_000 || score <= 0) return 'decouverte'
  if (score <= 2) return 'essentiel'
  if (score <= 4) return 'signature'
  return 'prestige'
}
