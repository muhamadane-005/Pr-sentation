# Présentation cinématique — LYNAQE de Kaffrine

Expérience web de scrollytelling qui présente le site institutionnel de LYNAQE de Kaffrine.
**Projet indépendant du site** : il ne modifie ni `index.html`, ni `assets/`, ni les règles Firebase, ni Firestore, et il n'appelle pas Firebase.

- **Stack** : Vite · React 19 · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger
- **12 scènes** : Ouverture · Identité · Constat · Réponse · Écosystème · Solutions · Élève · Professeur · Administration · ASCA · Communauté et perspectives · Vision finale

L'ordre des scènes est défini par `SCENES` dans `src/data/content.ts` ; `src/App.tsx` associe chaque identifiant à son composant.

## Lancer en local
```bash
cd presentation
npm install
npm run dev        # http://localhost:5173
npm run build      # vérifie les types + génère dist/
npm run preview    # sert dist/ sur http://localhost:4173
```

## Navigation
`← →` / `PgUp PgDn` scène précédente/suivante · `↑ ↓` / `Espace` défiler · `Début`/`Fin` · `N` notes du présentateur · `F` plein écran · `?` aide.
Points de navigation à droite (ordinateur), barre de progression en haut.

## Règles de contenu (à respecter à chaque modification)
1. **Rien d'inventé** : chaque fonctionnalité citée dans `src/data/content.ts` doit exister dans le site.
2. **Écrans connectés = simulations interactives** : `src/sim/*` reconstitue les espaces Élève, Professeur, Administration et ASCA avec des **données fictives** et l'étiquette « Simulation ». Le visiteur peut cliquer dans les menus ; tout reste en mémoire et disparaît au rechargement. Ne jamais y mettre de vraies données.
3. **Aucune connexion au site** : les simulations n'appellent ni Firebase ni aucun service réseau.
4. **ASCA** : `src/sim/ascaData.ts` reprend à l'identique les rôles, modules et la matrice des permissions de `assets/js/asca/permissions.js`. Toute évolution du site doit y être reportée.
5. **Équipe du LYNAQE** : uniquement des personnes et portraits de démonstration (`TEAM_DEMO`). Aucun nom, grade ou fonction réel.
6. **Perspectives** (espace parent, notes, paiements, notifications ASCA hors du site) : affichées comme *non disponibles*.
7. **Aucune statistique d'impact.**
8. « Clubs » est volontairement absent (rubrique inexistante dans le site actuel).

## Archive de référence
Le code du site sert de référence dans `reference/` (ignoré par Git, voir `.gitignore`). Ne jamais la modifier ni la publier.

## Images
Les photos sont optimisées en WebP (800 px + 1800 px) dans `public/img/` et **versionnées** : le déploiement n'a pas besoin des originaux.
Pour régénérer : `npm run images` (le script attend les originaux du site dans `../assets/img`, absents de ce dépôt ; les copier temporairement depuis l'archive de référence, sans jamais les modifier).
Logo utilisé : `assets/img/cropped_circle_image (2).png` (→ `public/img/logo-lynaqe.webp`).

## Accessibilité & performance
`prefers-reduced-motion` : aucune animation, tout le contenu est affiché statiquement. Mobile/tablette : pas d'épinglage, apparitions simples, moitié moins de particules. Images en lazy-loading avec `srcset`. JS ≈ 167 Ko gzip.

## Déploiement sur Vercel
Depuis le dépôt GitHub : **Add New → Project → importer le dépôt**, puis :
- **Root Directory** : `presentation`
- Framework : Vite (détecté) · Build : `npm run build` · Output : `dist` (déjà dans `vercel.json`)

Après le premier déploiement, mettez l'URL obtenue dans les réseaux/QR si besoin. Le bouton final pointe vers `https://lynaqe-kaffrine.web.app/`.
