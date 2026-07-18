import { IMAGES } from './images'

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Le premier battement',
    description:
      'On s’assoit ensemble pour écouter votre histoire : traditions familiales, rêve de cérémonie, budget et rythme du week-end.',
    imageId: IMAGES.process1,
  },
  {
    number: '02',
    title: 'Le décor de l’amour',
    description:
      'Lieux, tenues, saveurs, lumière : nous composons une atmosphère qui vous ressemble, du premier tissu au dernier détail de table.',
    imageId: IMAGES.process2,
  },
  {
    number: '03',
    title: 'Le grand oui',
    description:
      'Vous dansez, vous vous regardez. Nous veillons sur le timing, les prestataires et chaque instant jusqu’à la dernière note.',
    imageId: IMAGES.process3,
  },
]

export const PARTNERS = [
  { name: 'Villa Cotonou', imageId: IMAGES.villa },
  { name: 'Fidjrossè', imageId: IMAGES.plage },
  { name: 'Ouidah', imageId: IMAGES.ouidah },
  { name: 'Route des Pêches', imageId: IMAGES.route },
]
