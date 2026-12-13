# Spécification technique — Site portfolio de Léna Fenioux

> Site vitrine statique présentant le portfolio design graphique de Léna Fenioux,
> reprenant la charte graphique du portfolio PDF et du CV. Ce document décrit
> **le site tel qu'il est livré et déployé**.

---

## 1. Contexte et objectifs

| Élément | Description |
|---|---|
| **Porteuse du projet** | Léna Fenioux, 20 ans, en 3ᵉ année de Bachelor Design Graphique à MJM (Paris 10), en recherche d'alternance (rythme 2 j école / 3 j entreprise) |
| **Objectif principal** | Présenter son travail de design graphique en ligne aux recruteurs et écoles |
| **Objectifs secondaires** | Mettre en avant sa recherche d'alternance, rendre le CV consultable et téléchargeable en ligne, fournir un point de contact via formulaire |
| **Cibles** | Recruteurs / agences, écoles de design, contacts professionnels |
| **Sources** | Portfolio PDF (19 pages) et CV PDF (1 page), visuels exportés page par page |

### Contraintes respectées

- Site **100 % statique** : aucun back-end, aucune dépendance, aucun build.
- E-mail et téléphone **non exposés** sur le site (anti-spam) : le contact passe
  exclusivement par le formulaire Formspree.
- Charte graphique reprise du portfolio et du CV (voir §3).

---

## 2. Hébergement et déploiement

| Élément | Valeur |
|---|---|
| **Hébergement** | GitHub Pages (branche `main`, racine `/`) |
| **URL publique** | `https://martialfenioux-png.github.io/Site_Lena/` |
| **Déploiement** | Automatique à chaque `git push` sur `main` |
| **Domaine personnalisé** | Aucun (le domaine `lenafenioux.design` a été testé puis retiré — commit `4a90cd5` ; le CNAME a été supprimé et le réglage Pages est revenu sur l'URL github.io) |

### Lancer le site en local

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

Un simple serveur statique suffit ; aucune installation ni compilation.

---

## 3. Charte graphique implémentée

### 3.1 Couleurs (variables CSS `:root` dans `css/style.css`)

| Variable | Hex | Usage |
|---|---|---|
| `--bg` | `#FFFFFF` | Fond de toutes les pages |
| `--ink` | `#231F20` | Titres et corps de texte |
| `--accent` | `#D092C0` | Liens, boutons, survols, séparateurs |
| `--accent-2` | `#E0B0D0` | Extrémité claire des dégradés |
| `--soft` | `#F6E7F2` | Blocs secondaires, cartes au survol, bande du CV |

Dégradé signature (hero, sections d'intro) :
`linear-gradient(180deg, #ffffff 0%, #f6e7f2 60%, #e0b0d0 100%)`.

### 3.2 Typographies

| Usage | Police | Chargement |
|---|---|---|
| Titres, navigation, boutons, labels (majuscules) | **Satoshi** (900 / 700 / 500) | Fontshare, `display=swap`, `preconnect` sur `api.fontshare.com` |
| Corps de texte éditorial | **Futura** (système) avec fallback **Jost** 300 (Google Fonts) puis `Century Gothic` / `Trebuchet MS` | Google Fonts, `display=swap` |

Variables CSS : `--sans: "Satoshi", "Helvetica Neue", Arial, sans-serif` et
`--serif: "Futura", "Futura PT", "Jost", "Century Gothic", "Trebuchet MS", sans-serif`.
Règle éditoriale : **titres en majuscules** (`text-transform: uppercase` sur
`h1–h4` et `.sans`), hiérarchie par le poids et la taille.

### 3.3 Paramètres de mise en page

| Variable | Valeur |
|---|---|
| `--radius` | `18px` (blocs arrondis, cartes, images) |
| `--maxw` | `1180px` (conteneur `.wrap`) |

---

## 4. Stack et arborescence (réelles)

Site en **HTML/CSS/JS pur** : pas de framework, pas de `package.json`, pas d'étape
de build. Chaque page est un fichier HTML complet (header + nav + footer répétés),
au prix d'une duplication volontairement assumée pour rester sans outillage.

```
/
├── index.html                    Accueil (hero dégradé rose, projets sélectionnés, présentation)
├── a-propos.html                 À propos = CV complet (formations, stages, compétences, langues, centres d'intérêt)
├── projets.html                  Grille des 8 projets avec filtres par catégorie (JS)
├── projet-*.html                 8 pages de projet (moodboard + réalisations, palette, typographies, navigation précédent/suivant)
├── contact.html                  Localisation + CV + formulaire Formspree
├── cv-lea-fenioux.pdf            CV téléchargeable (532 Ko)
├── css/style.css                 Charte graphique et composants (~12 Ko)
├── js/main.js                    Menu mobile, apparitions au défilement, filtres projets, envoi du formulaire (~2,3 Ko)
├── assets/img/                   57 visuels JPEG (une image par groupement du portfolio de présentation, ~7,3 Mo au total)
└── docs-spec.md                  Le présent document
```

### Rôle de `js/main.js`

1. **Menu mobile** : bouton `.burger` → bascule de la classe `ouvert` sur `<nav>`,
   mise à jour de `aria-expanded`.
2. **Apparition au défilement** : `IntersectionObserver` sur les éléments `.reveal`
   (ajout de la classe `visible`, puis `unobserve`).
3. **Filtres de `projets.html`** : les boutons `.filtres button` portent
   `data-categorie` ; le filtrage masque/affiche les cartes `[data-categorie-carte]`.
4. **Formulaire de contact** : interception du `submit`, envoi en **AJAX** via
   `fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })`,
   états affichés dans `#form-status` (« Envoi en cours… » / succès / erreur),
   bouton désactivé pendant l'envoi.

---

## 5. Formulaire de contact (Formspree)

| Élément | Valeur |
|---|---|
| **Endpoint** | `https://formspree.io/f/mzegelbe` |
| **Intégration** | AJAX (`fetch` + `FormData`, en-tête `Accept: application/json`) — aucune redirection vers le site Formspree |
| **Champs** | `nom` (texte, requis), `email` (type email, requis), `message` (textarea, requis) |
| **Validation** | HTML5 (`required` + `type="email"`) ; attribut `novalidate` présent, la validation repose sur la présence des champs côté Formspree |
| **Retours utilisateur** | Bloc `#form-status` (`role="status"`) sous le bouton Envoyer |

**Important** : l'URL `https://formspree.io/f/mzegelbe` est une **cible d'envoi**,
pas une page à visiter — l'ouvrir dans un navigateur (requête GET) affiche le
message Formspree « Make sure your form has the method="POST" attribute », ce qui
est normal et ne signale pas de dysfonctionnement du site.

Réglages côté tableau de bord Formspree à maintenir : formulaire **activé**
(e-mail confirmé), domaine autorisé `martialfenioux-png.github.io`
(*Settings → Allowed domains*), quota du plan gratuit : 50 soumissions/mois.

---

## 6. Spécification des pages (livrées)

### 6.1 Accueil (`index.html`)

- **Hero** sur dégradé blanc → rose pâle : titre « Design Portfolio » (Satoshi
  900, majuscules), nom + « Designer graphique », accroche mentionnant MJM Paris 10
  et la recherche d'alternance (2 j école / 3 j entreprise).
- **Sélection de projets** en grille de cartes `.carte` (image, catégorie, titre).
- **Bloc présentation** avec photo de Léna (`lena-photo.jpg`).
- **CTA** : « Voir mes projets » et « Télécharger mon CV » (lien direct `cv-lea-fenioux.pdf`).

### 6.2 À propos (`a-propos.html`) — reprend le CV

- Intro « Étudiante de 20 ans, troisième année de design graphique à MJM (Paris 10)… ».
- Formations : MJM Graphic Design 2024–2027 (3ᵉ année en cours) ; BAC Pro RPIP,
  Lycée Claude Garamont, 2021–2024.
- Expériences : stages Treize Cent Treize, Polygraph & Self Création, MauriPresse.
- Compétences, langues, centres d'intérêt.
- **Coordonnées réduites** : localisation (Le Pecq — RER A) uniquement ; pas
  d'e-mail ni de téléphone affichés.
- CTA : « Télécharger le CV (PDF) » + lien vers `contact.html`.

### 6.3 Projets (`projets.html`)

Grille filtrable par catégorie via boutons `.filtres` :

| Catégorie | Projets |
|---|---|
| Projet de fin d'année | Dulce Fuego, Label musique |
| Branding | Burger King Premium, Brand Mix, Twitch |
| Mise en page | Magazine mural, Restaurant vietnamien |
| Projet de mi-parcours | Clearway |

### 6.4 Pages projet (`projet-*.html`, 8 pages)

- En-tête : étiquette catégorie + titre majuscules + année.
- Texte de présentation, puis **2 sections** (Moodboard / Réalisations) : une image
  par groupement du portfolio de présentation, disposées en rangées proportionnelles
  (`.rangee`).
- Section **Palette** : pastilles couleurs avec codes hex du projet
  (ex. Clearway : `#8fc6ea`, `#424953`, `#d8dec4`, `#f4ee95`, `#b6bec1`).
- Navigation projet précédent / suivant en bas de page.

### 6.5 Contact (`contact.html`)

- Colonne gauche : texte de recherche d'alternance, localisation, lien de
  téléchargement du CV, visuel graphique.
- Colonne droite : formulaire Formspree (détail au §5).

---

## 7. Exigences transverses (état)

| Domaine | État livré |
|---|---|
| **Responsive** | Viewport + CSS fluide (`clamp()`, grilles auto-fit) ; menu burger sous desktop |
| **Performance** | Aucun JS/framework lourd (2,3 Ko de JS, 12 Ko de CSS) ; images `loading="lazy"` ; total images ~7,3 Mo pour 57 fichiers |
| **Accessibilité** | Lien d'évitement « Aller au contenu », `aria-current` sur la nav active, `aria-expanded` sur le burger, `role="status"` sur le retour du formulaire, `alt` descriptifs |
| **SEO / partage** | `title` + `meta description` + Open Graph (title/description) sur chaque page |
| **À faire (non bloquant)** | `favicon`, `sitemap.xml`, `robots.txt`, images AVIF/WebP (actuellement JPEG) |

---

## 8. Points d'attention connus

- **Duplication du header/footer** dans chaque page HTML : toute modification du
  menu ou du footer doit être répercutée sur les 11 fichiers HTML.
- **Attribut `novalidate`** sur le formulaire : la validation native HTML5 est
  désactivée ; ajouter une validation JS côté client si des envois vides posent
  problème.
- **Formspree** : dépendance à un service tiers ; en cas de dépassement du quota
  gratuit, le formulaire affiche « Une erreur est survenue ».
- **Historique du domaine** : `lenafenioux.design` a été ajouté puis retiré ; si
  le navigateur met en cache l'ancienne redirection 301, vider le cache ou tester
  en navigation privée (le site n'est plus servi que sur l'URL github.io).
