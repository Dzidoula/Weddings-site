export function unsplashUrl(photoId, width, { quality = 75 } = {}) {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=${quality}&fm=webp`
}

export function formatFcfa(amount) {
  return `${amount.toLocaleString('fr-FR')} FCFA`
}
