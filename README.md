# Portfolio de Ibrahima CAMARA

Portfolio autonome en français, conçu pour être publié sur GitHub Pages. Il ne dépend d’aucun paquet externe.

## Développement

Installer Node.js 22 ou une version récente, puis lancer `npm run dev`. Le site est accessible sur `http://127.0.0.1:4173`.

`npm run build` produit le site dans `dist/`. Utiliser `npm run preview` pour consulter cette version.

## Contenu

Les réalisations, expériences et compétences se modifient dans `main.js`. Le profil et les coordonnées se trouvent dans `index.html`. Le style est dans `styles.css`.

La sculpture du bandeau est un dessin original généré par `python scripts/make-sculpture.py`. Le fichier SVG généré est déjà inclus. Le portrait provient du portfolio précédent.

## Publication

Le workflow `.github/workflows/pages.yml` construit et publie le site sur GitHub Pages lors d’un envoi sur `main`. Dans les paramètres du nouveau dépôt, choisir **Settings → Pages → GitHub Actions** si la source n’est pas déjà configurée.

Les trois projets mis en avant sont ceux détaillés en premier dans les informations fournies. Les autres réalisations apparaissent dans la liste extensible. La bibliothèque numérique en cours de développement est exclue de cette présentation.
