# Spécification technique — Site portfolio de Léna Fenioux

> Mini-site vitrine présentant le portfolio design graphique de Léna Fenioux,
> reprenant la charte graphique du portfolio PDF et du CV, avec le CV intégré
> dans la section « À propos ».

---

## 1. Contexte et objectifs

| Élément | Description |
|---|---|
| **Porteuse du projet** | Léna Fenioux, étudiante en Bachelor Design Graphique à MJM (Paris 10), en recherche d'alternance (rythme 2 j école / 3 j entreprise) |
| **Objectif principal** | Présenter son travail de design graphique en ligne aux recruteurs et écoles |
| **Objectifs secondaires** | Mettre en avant sa recherche d'alternance, rendre le CV consultable en ligne, fournir un point de contact clair |
| **Cibles** | Recruteurs / agences, écoles de design, contacts professionnels |
| **Sources** | `PORTFOLIO OFFICIEL.pdf` (19 pages) et `nouveau CV LENA ALTERNANCE.pdf` (1 page) |

### Contraintes

- Site **statique** (pas de back-end nécessaire) : hébergement simple et gratuit possible.
- Contenu et visuels issus exclusivement des deux documents fournis.
- Charte graphique **strictement identique** au portfolio et au CV (voir §3).

---

## 2. Arborescence du site

```
/                       Accueil (hero + sélection de projets)
/a-propos               À propos = CV complet (structure du CV PDF)
/projets                Liste de tous les projets
/projets/[slug]         Page détaillée d'un projet
/contact                Contact (formulaire + coordonnées directes)
```

Navigation principale (header fixe) : `Accueil` · `À propos` · `Projets` · `Contact`.
Footer commun à toutes les pages : e-mail, téléphone, lien de téléchargement du CV PDF.

---

## 3. Charte graphique (extraite des documents sources)

### 3.1 Couleurs

| Rôle | Hex | Usage |
|---|---|---|
| Fond principal | `#FFFFFF` | Fond de toutes les pages (comme le portfolio et le CV) |
| Texte principal | `#231F20` | Titres et corps de texte (noir chaud du CV) |
| Accent principal | `#D092C0` | Liens, boutons, survols, surlignages, séparateurs |
| Accent clair (dégradé) | `#E0B0D0` | Extrémité claire des dégradés (fond de blocs) |
| Teinte de fond douce | `#F6E7F2` | Blocs secondaires, cartes au survol, bande du CV |

**Signature visuelle commune aux deux documents** : dégradé vertical subtil
**blanc → rose pâle** (`#FFFFFF → #F6E7F2 / #E0B0D0`) utilisé sur les grands
blocs (page « Présentation », pages de projets). À réutiliser sur le hero et
les sections d'intro.

Dégradé CSS de référence :

```css
background: linear-gradient(180deg, #ffffff 0%, #f6e7f2 60%, #e0b0d0 100%);
```

### 3.2 Typographies

| Usage | Police source | Police web | Poids |
|---|---|---|---|
| Titres / nom / titres de section (MAJUSCULES) | **Satoshi Black** (CV + portfolio) | Satoshi (Fontshare, gratuit) | 900 |
| Sous-titres / navigation / boutons | Satoshi Medium/Bold | Satoshi | 500–700 |
| Corps de texte éditorial | Gambetta (portfolio) | Gambetta (Fontshare, gratuit) | 400–600 |

- Fallbacks : `Satoshi, 'Helvetica Neue', Arial, sans-serif` et
  `Gambetta, Georgia, serif`.
- Chargement via Fontshare (2 familles, `display=swap`) ou auto-hébergement en WOFF2.
- Règle éditoriale reprise des documents : **titres en majuscules**, hiérarchie
  par le poids et la taille, pas de graisse intermédiaire inutile.

### 3.3 Composants de la charte

| Composant | Spécification |
|---|---|
| **Bande d'en-tête rose** | Bloc arrondi rose pâle (`#F6E7F2`) contenant nom + titre, inspiré de la bande du CV — utilisée comme en-tête de section |
| **Étiquette de catégorie** | Texte majuscule Satoshi, petit corps, couleur accent `#D092C0` (ex. « BRANDING », « MISE EN PAGE ») |
| **Grille de projets** | Grille de vignettes 2–3 colonnes, images pleine largeur, titre projet + catégorie sous chaque vignette (comme les pages du portfolio) |
| **Carte projet** | Image + catégorie + titre + année ; survol : léger zoom de l'image et fond teinté rose |
| **Bloc contact** | Présent dans le footer de chaque page du portfolio → repris en footer de chaque page du site |
| **Formes décoratives** | Aucune illustration superflue : le style des documents est épuré, blanc, typographique |

### 3.4 Ton et contenus éditoriaux

- Français, ton direct et personnel (« Bonjour ! Je m'appelle Léna… »).
- Textes réutilisables tels quels depuis le portfolio (présentation, descriptions de projets).
- Mention systématique de la recherche d'alternance.

---

## 4. Stack technique

| Choix | Décision | Justification |
|---|---|---|
| Type de site | Statique, 4 pages + pages projets | Aucune donnée dynamique, performance et hébergement gratuits |
| Framework recommandé | **Astro** (ou HTML/CSS/JS pur si préféré) | Contenu éditorial, images lourdes, zéro JS par défaut ; routes `/projets/[slug]` faciles |
| Styles | CSS natif (variables custom properties) ou Tailwind | Charte simple, peu de composants |
| Polices | Fontshare (Satoshi, Gambetta) | Ce sont les polices réellement utilisées dans les documents |
| Images | Formats AVIF/WebP + fallback JPEG, `width/height` explicites, lazy-loading | Le portfolio pèse 24 Mo : **impératif d'optimiser** chaque visuel (< 200 Ko/image) |
| Hébergement | Netlify, Vercel ou GitHub Pages | Déploiement automatique depuis Git |

### Arborescence des fichiers (Astro)

```
/
├── astro.config.mjs
├── package.json
├── public/
│   ├── fonts/                  # satoshi-*.woff2, gambetta-*.woff2
│   ├── cv-lea-fenioux.pdf      # CV téléchargeable
│   └── favicon.svg
└── src/
    ├── layouts/Base.astro      # header nav + footer contact commun
    ├── styles/global.css       # variables charte + composants
    ├── data/projets.json       # métadonnées des 8 projets
    ├── pages/
    │   ├── index.astro
    │   ├── a-propos.astro
    │   ├── projets/
    │   │   ├── index.astro
    │   │   └── [slug].astro
    │   └── contact.astro
    └── components/
        ├── ProjetCard.astro
        └── EtiquetteCategorie.astro
```

---

## 5. Spécification des pages

### 5.1 Accueil (`/`)

- **Hero** : « DESIGN PORTFOLIO » + « Léna Fenioux » (Satoshi Black, majuscules),
  sur fond dégradé blanc → rose pâle (reprise de la couverture du portfolio).
  Sous-titre : « Designer graphique — étudiante à MJM Paris, en recherche d'alternance ».
- **Sélection de 3–4 projets phares** en grille de cartes (composant `ProjetCard`).
- **Bloc « Bonjour ! »** : reprise du texte de présentation de la page 2 du portfolio,
  photo noir et blanc, fond dégradé rose pâle.
- **CTA** : « Voir mes projets » et « Télécharger mon CV » (lien PDF).

### 5.2 À propos (`/a-propos`) — reprend le CV

Structure calquée sur la mise en page du CV (deux colonnes desktop, empilées mobile) :

| Zone du CV | Section du site |
|---|---|
| « QUI SUIS-JE ? » | Texte de présentation (identique au CV : 19 ans, 2ᵉ année design graphique MJM Paris 10, recherche d'alternance 2 j école / 3 j entreprise) |
| « MES CONTACTS » | E-mail + téléphone + localisation (Le Pecq, RER A) |
| « JE L'AI ACQUIS » (formations) | Timeline verticale : Bachelor Design Graphique MJM 2024–2027 (3ᵉ année en cours) ; BAC Pro RPIP, Lycée Claude Garamont, 2021–2024, mention Assez Bien |
| « JE L'AI DÉJÀ FAIT » (expériences) | Timeline : stage Treize Cent Treize (Paris 17, 2023–2024, 8 sem.) ; Polygraph (92) & Self Création (Paris 3, 2023, 8 sem.) ; MauriPresse (Paris 10, 2022, 6 sem.) — avec descriptions du CV |
| « JE SAIS LE FAIRE » (compétences) | Liste de compétences en badges/étiquettes |
| « JE LES MAÎTRISE » / « LANGUES » | Français, Anglais (intermédiaire) |
| « CENTRE D'INTÉRÊT » | Musculation, Dessin, Modèle photo — en cartes icône + libellé |
| Photo | Photo du CV en bas de colonne droite |
| — | CTA final : « Télécharger le CV (PDF) » + lien vers `/contact` |

Composants spécifiques : `Timeline` (année en Satoshi Black + intitulé +
détails) et `JaugeCompetence` (les niveaux du CV peuvent être repris en barres
arrondies rose `#D092C0` sur fond `#F6E7F2`).

### 5.3 Projets (`/projets`)

Grille filtrable par catégorie (`BRANDING`, `MISE EN PAGE`, `PROJET DE FIN D'ANNÉE`, …).
Les 8 projets extraits du portfolio :

| Slug | Titre | Catégorie | Année | Contenu source |
|---|---|---|---|---|
| `dulce-fuego` | Dulce Fuego — sauce piquante franco-mexicaine | Projet de fin d'année | 1ʳᵉ année | p. 3–4 |
| `burger-king-premium` | Refonte logo premium Burger King | Branding | 1ʳᵉ année | p. 5–6 |
| `magazine-mural` | Magazine mural mode (Kinfolk) | Mise en page | 1ʳᵉ année | p. 7–9 |
| `brand-mix` | Brand Mix | Branding | — | p. 10 |
| `twitch-branding` | Branding digital Twitch (projet de groupe) | Branding | — | p. 11–12 |
| `restaurant-vietnamien` | Identité de marque restaurant street food | Mise en page | — | p. 13–14 |
| `clearway` | Clearway — l'eau du futur éco-responsable | Projet de mi-parcours | 2ᵉ année | p. 15–16 |
| `label-musique` | Identité visuelle d'un label de musique | Projet de fin d'année | 2ᵉ année | p. 17–18 |

### 5.4 Page projet (`/projets/[slug]`)

Données par projet (`src/data/projets.json`) :

```json
{
  "slug": "dulce-fuego",
  "titre": "Dulce Fuego",
  "sousTitre": "Sauce piquante franco-mexicaine écoresponsable",
  "categorie": "Projet de fin d'année",
  "annee": "1re année",
  "description": "Texte du portfolio…",
  "images": ["dulce-fuego/01.avif", "dulce-fuego/02.avif"],
  "palette": [],
  "tags": ["Packaging", "Illustration", "Direction artistique"]
}
```

Mise en page : en-tête (étiquette catégorie + titre majuscules + année), texte
de présentation à droite, galerie d'images en grille à gauche (comme les pages
du portfolio), navigation projet précédent / suivant en bas, footer contact.

Cas particulier : les pages « chartes » du portfolio (p. 12 et 16, avec codes
hex/CMJN et polices) seront reproduites en sections « Palette & typographies »
de la page projet correspondante.

### 5.5 Contact (`/contact`)

- Coordonnées directes : `feniouxlena@gmail.com`, `+33 7 67 25 54 61`, Le Pecq (Yvelines) — ligne RER A.
- Formulaire statique : service sans back-end (Formspree/Netlify Forms) — champs nom, e-mail, message.
- Liens CV PDF téléchargeable.

---

## 6. Exigences transverses

### Responsive
- Breakpoints : 360 px (mobile), 768 px (tablette), 1200 px (desktop).
- CV `/a-propos` : 2 colonnes → 1 colonne empilée.
- Grille projets : 3 → 2 → 1 colonnes.

### Performance
- Budget : LCP < 2,5 s, poids page < 1,5 Mo hors images projet.
- Images en AVIF/WebP, redimensionnées à la taille d'affichage (max 1600 px de large).
- Polices en WOFF2 préchargées, `font-display: swap`.

### Accessibilité (WCAG 2.1 AA)
- Contraste : texte `#231F20` sur `#FFFFFF` ≈ 15:1 ✓ ; `#D092C0` réservée aux
  éléments décoratifs/liens de grande taille, jamais au petit texte sur blanc.
- Navigation clavier complète, focus visible, `alt` descriptifs sur toutes les
  images de projets, structure de titres hiérarchique (`h1` unique par page).

### SEO & partage
- Balises `title`/`description` par page, Open Graph (image = couverture hero).
- `sitemap.xml`, `robots.txt`, favicon.

### Contenu et droits
- Tous les textes proviennent des documents fournis (recopiés tels quels).
- Les visuels du portfolio seront exportés page par page en images optimisées ;
  les pages mentionnant des marques (Burger King, Twitch, Kinfolk) conservent la
  mention « projet d'étude ».

---

## 7. Plan de livraison

1. **Phase 1 — Contenu** : export et optimisation des visuels, rédaction de `projets.json`.
2. **Phase 2 — Intégration** : charte (variables CSS, polices), layout commun, pages Accueil + À propos.
3. **Phase 3 — Projets** : grille, pages détail, navigation entre projets.
4. **Phase 4 — Contact + recette** : formulaire, tests responsive/performances/accessibilité.
5. **Phase 5 — Mise en ligne** : déploiement Netlify/Vercel + nom de domaine.

Estimation : 4 à 6 jours de réalisation.
