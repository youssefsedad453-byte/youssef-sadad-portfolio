# Youssef Sadad — Portfolio personnel

Site statique sur mesure pour **Youssef Sadad**, contrôleur de gestion spécialisé en automatisation (n8n, IA générative, Power BI, Sage, SAP). Publié sur **GitHub Pages** : `https://youssefsedad453-byte.github.io/youssef-sadad-portfolio/`.

Palette claire : fond ivoire `#FFFEFC`, surfaces blanches, encre profonde `#16161A` / `#585861`, accent rouge `#B81D2B` + nuance `#E0505F`. Typographies : Archivo / Inter Tight / JetBrains Mono. HTML / CSS / JS statiques, sans dépendance ni compilation.

## Ce que contient le site
- **En-tête fixe** : logo « YOUSSEF SADAD » (SADAD en rouge), navigation, heure locale de Casablanca, accès CV, barre de progression, menu mobile.
- **Hero** : deux lignes géantes (`AUTOMATISER` / `LE CONTROLE.`), note de positionnement, coordonnées et **diagramme SVG d'un workflow**.
- **Bandeau animé** des outils (n8n, Power BI, IA générative, Sage, SAP…).
- **Profil** : `2022` géant + 4 chiffres clés factuels avec comptage animé.
- **Services** : accordéon de 7 domaines (reportings, stocks, KPI/budget, comptabilité, TVA/IS, trésorerie, sur mesure) avec outils mobilisés.
- **Workflows** : 4 cartes empilées sticky avec **diagrammes SVG sur mesure** et modale « Avant / Après ».
- **Parcours** : grille de 4 expériences + 2 formations, outils et langues.
- **Principe & Contact** : citation, e-mail, WhatsApp, CV PDF, bouton « Copier l'e-mail ».
- **Footer** : gros mot `SADAD` rempli en rouge.

## Lancer localement
Ouvrir `index.html` dans un navigateur, ou servir le dossier :

```bash
npx serve .
```

Le CV téléchargeable se trouve à la racine : `CV youssef sadad.pdf` (lié dans le HTML sous `CV%20youssef%20sadad.pdf`).

## Publier sur GitHub Pages (`VOTRE-PSEUDO.github.io`)

Le dépôt local est déjà initialisé sur la branche `main` avec tous les fichiers commités et `.nojekyll`.

1. Créer un compte sur **https://github.com** si ce n'est pas déjà fait.
2. **+ → New repository** : nommer le dépôt `portfolio` (ou n'importe quel nom), le laisser **Public**, et **ne pas** cocher « Add a README file ». Créer le dépôt.
3. Copier l'URL du dépôt (ex. `https://github.com/VOTRE-PSEUDO/portfolio.git`).
4. Pousser les fichiers depuis un terminal :
   ```bash
   cd C:\Users\youss\youssef-sadad-portfolio
   git remote add origin https://github.com/VOTRE-PSEUDO/portfolio.git
   git push -u origin main
   ```
   GitHub demande l'authentification : utiliser un **Personal Access Token** (*Settings → Developer settings → Personal access tokens*) comme mot de passe.
   **Sans terminal** : sur la page du dépôt, cliquer **Add file → Upload files**, glisser le *contenu* du dossier (`index.html`, `style.css`, `main.js`, `CV youssef sadad.pdf`, `robots.txt`, `.nojekyll`, `README.md` — pas le dossier `.git`), puis **Commit changes**. Tous les fichiers sont à la **racine**, sans sous-dossier.
5. Dans le dépôt : **Settings → Pages** → *Build and deployment* → **Source : Deploy from a branch**, **Branch : `main`**, dossier **`/ (root)`** → **Save**.
6. Attendre ~1 minute, puis ouvrir `https://VOTRE-PSEUDO.github.io/portfolio/`.

> **Remarque sur l'URL** : avec un dépôt nommé `portfolio`, l'adresse est `https://VOTRE-PSEUDO.github.io/portfolio/`. Si tu crées un dépôt nommé exactement `VOTRE-PSEUDO.github.io`, l'adresse sera `https://VOTRE-PSEUDO.github.io/` (racine), ce qui est le plus propre. Dans les deux cas, tous les liens internes du site fonctionnent car ils sont relatifs.

## Modifier le contenu
- **Ajouter un domaine** : copier un bloc `<div class="svc">` dans `#svcList` de `index.html`, incrémenter le numéro, puis mettre à jour le `data-count` de « DOMAINES AUTOMATISÉS » et le texte « Sept domaines… ».
- **Ajouter un workflow** : ajouter un objet dans le tableau `WORKFLOWS` de `main.js` (carte + modale générées automatiquement).
