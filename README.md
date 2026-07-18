# Ever After Events

Site vitrine one-page pour l'agence fictive de wedding planning "Ever After
Events" (Build Together Challenge). Voir `docs/superpowers/specs/2026-07-18-ever-after-events-design.md`
pour le détail du design et `docs/superpowers/plans/2026-07-18-ever-after-events-site.md`
pour le plan d'implémentation.

## Stack

React 19 + Vite 8, Tailwind CSS v4, `motion` (Framer Motion), `lenis` (smooth
scroll), Vitest.

## Setup

```bash
npm install
cp .env.example .env   # puis remplacez VITE_FORMSPREE_ENDPOINT par votre propre endpoint Formspree
npm run dev
```

## Scripts

- `npm run dev` — serveur de développement
- `npm run build` — build de production dans `dist/`
- `npm run preview` — sert le build de production localement
- `npm run test` — exécute les tests Vitest (logique du configurateur)

## Déploiement

Build statique, déployable tel quel sur Netlify ou Vercel (build command
`npm run build`, publish directory `dist`). Pensez à configurer
`VITE_FORMSPREE_ENDPOINT` dans les variables d'environnement de la plateforme.
