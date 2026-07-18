# Ever After Events — Site vitrine (Build Together Challenge)

## Contexte

Challenge fictif : concevoir le site officiel d'Ever After Events, une nouvelle
agence de wedding planning, pour attirer ses premiers clients. Le site doit
inspirer confiance, faire rêver, et présenter les services clairement et
élégamment.

**Sections obligatoires** (imposées par le brief) : Hero, À propos, Nos
services, Galerie, Avis clients, Contact. Le reste (design, couleurs,
animations, polices, fonctionnalités additionnelles) est libre.

**Contrainte** : une seule session de quelques heures. La priorité va à un
rendu fini et très soigné plutôt qu'à la couverture maximale de features.

**Critères de réussite retenus par l'utilisateur** : qualité visuelle,
originalité, qualité technique/responsive (le respect strict du brief reste
un prérequis implicite, indépendamment de ces critères).

## Portée retenue (approche B)

Un site **one-page** avec les 6 sections obligatoires exécutées à un niveau
premium, plus **une seule feature bonus fusionnée** : un configurateur de
mariage en 3 étapes intégré à la section Services, qui recommande une des 3
formules tarifées et pré-remplit le formulaire de contact. Cette feature
unique couvre en une fois trois demandes initiales (page formules/tarifs,
configurateur, contact avancé) sans multiplier les pages à finir dans le
temps imparti. Le blog est explicitement exclu de cette itération (valeur
perçue plus faible pour un site vitrine jugé sur le rendu, et coût en temps
disproportionné).

## Stack technique

- **React + Vite** — build rapide, SPA one-page.
- **Tailwind CSS** — design system utilitaire.
- **Framer Motion** — scroll-reveals, transitions du configurateur,
  micro-interactions. Respecte nativement `prefers-reduced-motion`.
- **Lenis** — smooth-scroll, désactivé si `prefers-reduced-motion`.
- Pas de backend : le formulaire de contact envoie via un service externe
  (Formspree ou EmailJS).
- Déploiement statique (Netlify/Vercel).

### Arborescence

```
ever-after-events/
  src/
    components/
      Header.jsx
      Hero.jsx
      About.jsx
      Services.jsx        (inclut le configurateur)
      Configurator.jsx
      Gallery.jsx
      Testimonials.jsx
      Contact.jsx
      Footer.jsx
    data/
      formulas.js          (contenu des 3 offres)
      testimonials.js
      gallery.js
    App.jsx
```

## Structure & contenu des sections

1. **Header** — logo "Ever After Events" (wordmark serif + monogramme),
   nav sticky qui s'opacifie au scroll, CTA "Réserver un appel".

2. **Hero** — plein écran, photo de couple en fond avec léger overlay,
   titre serif en cascade ("Votre plus belle histoire mérite un jour
   inoubliable"), sous-titre, CTA principal "Découvrir nos formules" + CTA
   secondaire "Voir la galerie". Indicateur de scroll animé. Léger parallax
   sur la photo de fond (`transform` uniquement).

3. **À propos** — histoire fictive de l'agence, 3 chiffres clés animés au
   scroll (ex. "120+ mariages organisés", "8 ans d'expérience", "98% de
   clients comblés"), photo d'équipe.

4. **Nos services + Configurateur** —
   - 3 cartes de formules : **Essentiel / Signature / Prestige**, avec ce
     qui est inclus et un tarif indicatif.
   - Configurateur 3 étapes au-dessus des cartes :
     1. Type de mariage (Intime / Classique / Grand Prestige)
     2. Nombre d'invités (slider)
     3. Budget approximatif (slider)
   - Résultat : la formule recommandée est mise en évidence (scale +
     halo doré animé), avec un bouton "Recevoir un devis pour cette
     formule" qui scrolle vers Contact et pré-remplit le champ formule.
   - Transitions entre étapes : slide horizontal + fade.

5. **Galerie** — grille de photos (sourcées Unsplash/Pexels, licence
   libre), effet lightbox au clic, hover zoom (`scale`, jamais les
   dimensions réelles).

6. **Avis clients** — carousel de 4-5 témoignages fictifs avec note
   étoiles, transition fluide, auto-play pausable.

7. **Contact** — formulaire (nom, email, date envisagée, type
   d'événement, budget, formule pré-remplie si issue du configurateur,
   message) + infos pratiques (zone d'intervention, contact fictif,
   réseaux sociaux).

8. **Footer** — liens rapides, réseaux sociaux, mention légale fictive.

## Contenu

Tout le contenu (textes, noms des formules, tarifs indicatifs,
témoignages) est fictif et rédigé pour ce challenge. Les photos viennent
de banques libres de droit (Unsplash/Pexels). Le template Figma "Hati"
(`Hati - Wedding Planner Template (Community)`) sert uniquement de
moodboard d'ambiance initial — ce n'est pas une base structurelle (c'est
une marketplace multi-prestataires, structurellement différente d'un site
vitrine d'agence unique).

## Système visuel

Palette ancrée dans les tendances mariage 2026 (formule 1 couleur
principale + 1 neutre + 1 accent + 1 métallique, cf. sources) plutôt
qu'une palette rose/bordeaux générique :

- **Sauge** `#7A8B6F` — couleur principale (tendance n°1 2026, "romance
  ancrée").
- **Ivoire chaud** `#FAF6EF` — fond neutre.
- **Terracotta doux** `#C98A72` — accent chaleureux.
- **Champagne doré** `#C9A66B` — métallique (CTA, bordures premium).
- **Anthracite verdâtre** `#2A2E23` — texte (jamais de noir pur).

Typographie : `Playfair Display` (serif, titres) + `Inter` (corps de
texte).

Composition inspirée des sites primés (Awwwards) : grandes photos pleine
largeur, séparateurs de section en courbes organiques (SVG wave) plutôt
que des bandes rectangulaires, beaucoup d'espace négatif.

## Système d'animations (performance)

- On n'anime jamais `width`/`height`/`top`/`left` — uniquement `transform`
  et `opacity` (passage par le compositeur GPU, 60fps visé même sur
  mobile milieu de gamme).
- Scroll-reveal par section (fade + slide-up léger), déclenché une seule
  fois à l'entrée dans le viewport (Framer Motion `whileInView`).
- Hero : parallax léger + fade-in du titre en cascade.
- Compteurs animés (section À propos).
- Configurateur : transitions slide + fade entre étapes, mise en avant
  animée de la formule recommandée.
- Galerie : hover zoom sur `transform` uniquement.
- Toutes les animations respectent `prefers-reduced-motion` (fallback en
  simples fondus, smooth-scroll désactivé).

## Responsive & accessibilité

- Mobile-first (breakpoints Tailwind `sm/md/lg/xl`), configurateur en
  layout vertical empilé sur mobile.
- Images en WebP avec `srcset` + lazy loading natif.
- Contraste AA vérifié (anthracite verdâtre sur ivoire), navigation
  clavier fonctionnelle, `alt` descriptifs sur toutes les images.

## Validation / QA

Pas de suite de tests automatisés (site vitrine sans logique métier
complexe). Validation par :
- Vérification manuelle responsive (mobile/tablette/desktop).
- Lighthouse (perf/accessibilité/SEO), cible 90+.
- Test bout en bout du configurateur : les combinaisons de choix mènent
  à la bonne formule et au bon pré-remplissage du contact.

## Hors périmètre (pour cette itération)

- Blog / journal d'inspiration.
- Pages séparées pour les formules/contact (tout est intégré en one-page).
- Backend / persistance des soumissions de formulaire (envoi via service
  externe uniquement).

## Sources (tendances 2026)

- https://www.theknot.com/content/wedding-color-palettes-we-love
- https://www.zola.com/expert-advice/wedding-color-trends-green-neutrals
- https://colorlib.com/wp/wedding-planner-website-examples/
- https://www.awwwards.com/fantastic-wedding-websites.html
