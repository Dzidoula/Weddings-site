const WHATSAPP_NUMBER = '2290151414430'

const WELCOME_MESSAGE = [
  'Bonjour Ever After Events,',
  '',
  "Je souhaite en savoir plus sur l'organisation de mon mariage.",
  "Pourriez-vous m'accompagner pour faire de ce jour quelque chose d'inoubliable ?",
  '',
  'Merci beaucoup.',
].join('\n')

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WELCOME_MESSAGE)}`
