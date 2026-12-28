# Portfolio — Achraf Zekri

Portfolio statique publié avec GitHub Pages sur [achrafzekri.github.io](https://achrafzekri.github.io/). HTML, CSS et JavaScript natifs, sans étape de compilation.

## Structure

| Chemin | Rôle |
| --- | --- |
| `index.html` | Accueil et contenu français de secours ; les sections restent des ancres de cette page. |
| `css/style.css`, `css/video.css`, `css/publications.css`, `css/nav.css` | Styles du portfolio, de la vidéo, des publications et du menu flottant. |
| `js/main.js`, `js/translations.js`, `js/video.js`, `js/nav.js` | Langues FR/EN, suivi existant, vidéo et mise en évidence de la navigation. |
| `assets/` | Portrait, icônes, vidéos de présentation et CV. |
| `projet-transport/index.html` | Étude de cas Transport, avec cinq vues sur une page et un menu secondaire. |
| `projet-transport/img/`, `projet-transport/files/` | Captures du reporting et classeur Excel. |
| `go/C0012/`, `go/C0013/`, `404.html` | Redirections et anciennes URL liées au suivi CRM. |
| `.nojekyll` | Publication directe des fichiers statiques par GitHub Pages. |

Les fichiers `Photo_Profil.jpg` et `ACHRAF_ZEKRI_CV_CONTROLEUR_DE_GESTION.pdf` à la racine sont des copies conservées pour les anciennes URL. Ne pas les déplacer sans vérifier les liens déjà diffusés.

## Navigation

- Sur l’accueil, le menu principal reste visible et devient plus compact après le début du défilement. `js/nav.js` marque le lien de la section affichée. Le sélecteur FR/EN est conservé.
- Sur Transport, les boutons Synthèse, Clients, Flotte, Exploitation et P&L pointent vers les identifiants HTML des cinq vues existantes. Le menu secondaire reste sous le menu principal ; le défilement classique reste possible. Cette page est en français et ne présente pas de sélecteur EN.
- Les réglages de mouvement réduit, le focus clavier et les destinations existantes des liens sont conservés.

## Suivi et compatibilité

`js/main.js` conserve la propriété GA4 `G-H097RGQDFC` et les événements de clic `cv_view`, `cv_download`, `linkedin_click` et `project_click`. La page Transport conserve `project_view` et `project_download`. Les scripts de navigation n’ajoutent aucun événement GA4 et ne réécrivent ni l’URL ni les paramètres UTM. Les redirections `/go/Cxxxx/` et le fichier `404.html` doivent rester à leurs emplacements publics. Les appels GA4 réels sont limités au domaine de production.

## Modifier et publier

1. Créer une branche depuis `main` pour chaque modification cohérente.
2. Tester l’accueil, Transport, les cinq ancres, les vues mobile et ordinateur, FR/EN, CV, LinkedIn et les redirections avant la fusion.
3. Vérifier le diff : conserver les chemins publics, les attributs `data-event`, les identifiants HTML et la configuration Pages.
4. Fusionner la branche validée dans `main` ; GitHub Pages publie le contenu de cette branche. Vérifier ensuite le site public et les événements dans GA4.

Pour revenir à la version précédente, créer un commit qui annule le commit de publication sur `main` (GitHub : *Revert*). Le commit antérieur reste dans l’historique ; ne pas réécrire l’historique public.

Les textes traduits se modifient dans `js/translations.js`. Pour le français visible sans JavaScript, modifier aussi les éléments `data-i18n` correspondants dans `index.html`.
