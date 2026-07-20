# Cote air / Air Rating — Tableau de bord IQAS bilingue

Prototype haute-fidélité réalisé pour **SEG3525 — Devoir 5 (Tableau de bord interactif bilingue)**.

- **Concepteur :** Gloria — numéro d'étudiant 300447461
- **Domaine :** Qualité de l'air — Indice de la qualité de l'air et de la santé (IQAS/AQHI) pour six villes canadiennes
- **Données :** 100 % **synthétiques**, générées pour ce devoir (voir `src/data.js`). Elles imitent la structure de l'IQAS d'Environnement et Changement climatique Canada mais ne sont pas de vraies mesures. Le tableau de bord l'indique clairement dans le pied de page (⚠).
- **Langues :** Français / English, avec sélecteur FR·EN dans l'en-tête.

## Pourquoi ce domaine (et pas un des trois exemples fournis)

Le devoir suggérait les prix des aliments, les inscriptions universitaires et les statistiques de soccer.
Ce projet explore plutôt la **qualité de l'air**, un domaine avec :
- une vraie saisonnalité (pics en été, creux en hiver) → intéressant pour un graphique linéaire ;
- des unités et un vocabulaire fortement associés à la localisation (échelle de risque, noms de villes) → intéressant pour l'internationalisation ;
- un vocabulaire visuel propre (instruments de mesure, jauges, code de couleur par niveau de risque) qui a inspiré la direction visuelle du tableau de bord.

## Les 2 graphiques (types différents, exigence 2A)

1. **Graphique linéaire (Line chart)** — Tendance mensuelle de l'IQAS pour **une ville sélectionnée** (12 mois). L'utilisateur change de ville via le menu déroulant « Ville à l'étude », et le graphique, son titre, sa légende et son axe se mettent à jour.
2. **Graphique à barres (Bar chart)** — Comparaison de **toutes les villes** selon une mesure choisie par l'utilisateur (moyenne annuelle ou maximum annuel), via le menu « Mesure de comparaison ». La ville actuellement sélectionnée est mise en évidence (contour + opacité pleine) pour relier les deux graphiques.

Un troisième élément — la **jauge circulaire** (signature visuelle du tableau de bord) — affiche la cote moyenne de la ville sélectionnée avec un code de couleur (vert/jaune/rouge) correspondant au niveau de risque, comme un vrai indicateur de station de mesure.

## Les 3C

- **Contexte** : chaque panneau a un titre et une phrase d'introduction qui explique ce qui est montré (ex. « Évolution de l'IQAS pour Ottawa–Gatineau sur les 12 derniers mois »), pour qu'aucun graphique ne soit affiché sans explication.
- **Clutter-free** : pas de quadrillage inutile (seulement des lignes horizontales discrètes), pas de 3D, pas de multiples couleurs décoratives — la couleur est réservée au code de risque, qui porte une vraie information.
- **Contraste** : palette sombre de type « panneau d'instruments » avec un seul accent primaire (bleu-brume) pour les données neutres, et des accents chauds (ambre/corail) réservés aux niveaux de risque plus élevés — le contraste de couleur porte donc du sens, pas seulement de la décoration.

## Internationalisation / localisation (exigence 2D)

- Sélecteur de langue FR/EN dans l'en-tête, conforme aux conventions vues en cours (drapeau évité, code de langue clair, état actif visible).
- **Les deux graphiques** sont entièrement localisés (pas seulement un, comme minimalement requis) : titres, légendes des axes, infobulles, noms de mois et noms de villes changent avec la langue.
- Tous les éléments hors graphique (titre, sous-titre, texte d'introduction, étiquettes de menus, pied de page) sont aussi traduits.
- Traduction faite manuellement par la conceptrice (bilingue FR/EN) — pas de Google Translate nécessaire.
- Difficulté rencontrée : les libellés français (ex. « Comparaison entre les villes ») sont systématiquement plus longs qu'en anglais, ce qui a demandé d'utiliser des tailles de police flexibles (`clamp()`) et des conteneurs à largeur fluide plutôt que des largeurs fixes, pour que le français ne casse pas la mise en page.
- Éléments localisés au-delà du texte : les noms de mois sont abrégés différemment selon la langue (« Févr. » vs « Feb »), et les noms de ville suivent l'usage courant dans chaque langue.

## Interactivité (au moins une interaction par graphique, exigence 3b/C)

| Contrôle | Effet |
|---|---|
| Menu « Ville à l'étude » | Change la ville affichée dans la jauge **et** dans le graphique linéaire |
| Menu « Mesure de comparaison » | Bascule le graphique à barres entre moyenne annuelle et maximum annuel |
| Sélecteur de langue | Retraduit l'ensemble de l'interface, y compris les deux graphiques |

## Reconnaissance de l'IA générative

Ce prototype (composants React, données synthétiques, palette de conception, traductions et texte de ce README) a été généré avec l'aide de **Claude (Anthropic)**, à partir des exigences du Devoir 5 fournies en PDF. Gloria a fourni le contexte du devoir et devra adapter/compléter la section 6 de son rapport avec ses propres mots sur l'usage qu'elle en a fait.

## Lancer le projet

```bash
npm install
npm run dev       # développement, http://localhost:5173
npm run build     # génère le dossier dist/ prêt à héberger (Netlify, Vercel, GitHub Pages, etc.)
npm run preview   # prévisualise le build de production
```

## Stack technique

- **React 19** + **Vite** (cadre JavaScript, exigence 3a)
- **Recharts** pour les graphiques SVG (linéaire + barres)
- CSS pur avec variables de conception (pas de framework CSS) pour un contrôle total du contraste et de la lisibilité
"# Air-Quality" 
