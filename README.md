# Portfolio de Léna Fenioux — site statique

Site vitrine en HTML/CSS/JS pur, reprenant la charte graphique du portfolio PDF
et du CV (blanc, noir `#231F20`, rose `#D092C0`, dégradés rose pâle, polices
Satoshi + Gambetta). Le CV complet est intégré dans la page « À propos ».

## Lancer le site en local

Aucune installation nécessaire — un serveur statique suffit :

```bash
cd portfolio
python3 -m http.server 8000
```

Puis ouvrir <http://localhost:8000>.

Alternative avec Node.js :

```bash
npx serve portfolio
```

(Ouvrir directement `index.html` dans un navigateur fonctionne aussi, mais un
serveur local est recommandé pour les polices et le préchargement.)

## Structure

```
portfolio/
├── index.html              Accueil (hero dégradé rose, projets sélectionnés, présentation)
├── a-propos.html           À propos = CV complet (formations, stages, compétences, langues, centres d'intérêt)
├── projets.html            Grille des 8 projets avec filtres par catégorie
├── projet-*.html           8 pages de projet (galerie, palette, typographies, navigation)
├── contact.html            Coordonnées + formulaire (ouvre le client mail)
├── cv-lea-fenioux.pdf      CV téléchargeable
├── css/style.css           Charte graphique et composants
├── js/main.js              Menu mobile, filtres, apparitions au défilement, formulaire
└── assets/img/             Visuels extraits et optimisés du portfolio PDF
```

## Confidentialité des contacts

Aucune adresse e-mail ni numéro de téléphone n'apparaît sur le site. Le formulaire
de contact s'appuie sur [Formspree](https://formspree.io) (gratuit, sans back-end) :

1. Créer un compte sur formspree.io et un nouveau formulaire
2. Copier l'identifiant du formulaire (ex. `https://formspree.io/f/xyzabcd`)
3. Dans `contact.html`, remplacer `VOTRE_ID_FORMSPREE` par cet identifiant

Tant que ce n'est pas fait, le formulaire affiche un message indiquant qu'il n'est
pas encore activé — aucune adresse n'est exposée dans le code source.

## Mise en ligne

Le dossier est 100 % statique : glisser-déposer sur Netlify Drop, ou dépôt sur
GitHub Pages / Vercel. Aucun build, aucun back-end.
