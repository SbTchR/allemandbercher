# AGENTS.md — Allemand Bercher

## Mission du projet

Ce dépôt contient **Allemand Bercher**, un site pédagogique d’allemand destiné principalement à des élèves du secondaire I.  
Le site est construit avec **Astro**, publié comme site statique sur **GitHub Pages**, et doit rester simple, rapide, lisible, cohérent et facile à maintenir.

URL de référence du site publié :
`https://sbtchr.github.io/allemandbercher/`

Le but n’est pas de réinventer le site à chaque tâche. Il faut **améliorer précisément ce qui est demandé tout en préservant le système existant**.

---

## 1. Règle principale : travail ciblé

Effectue le **minimum de travail nécessaire** pour obtenir un résultat correct et propre.

- Reste strictement dans le périmètre de la demande.
- Ne corrige pas spontanément des problèmes sans rapport avec la tâche.
- Ne refactorise pas du code fonctionnel uniquement parce qu’une autre architecture serait possible.
- Ne modifie pas plusieurs composants si un changement local suffit.
- Ne crée pas de nouvelles dépendances, bibliothèques, abstractions ou systèmes sans nécessité réelle.
- Ne crée pas de documentation, rapports, fichiers temporaires ou scripts supplémentaires sauf s’ils sont utiles à la tâche.
- Si tu repères un problème adjacent non bloquant, mentionne-le brièvement à la fin au lieu de le corriger.
- En cas d’ambiguïté mineure, choisis l’interprétation la plus raisonnable et continue.
- Demande une clarification uniquement si plusieurs interprétations conduiraient à des résultats réellement différents.

Une fois la demande réalisée, testée suffisamment et conforme, **arrête-toi**.

---

## 2. Explorer le dépôt avec parcimonie

Ne parcours pas tout le dépôt par défaut.

Avant une modification :

1. identifie les fichiers probablement concernés ;
2. lis ces fichiers et leurs dépendances directes ;
3. élargis l’exploration uniquement si cela devient nécessaire.

Évite notamment :

- les recherches globales répétées ;
- la relecture de fichiers déjà compris ;
- l’analyse exhaustive de toutes les pages pour une modification locale ;
- l’examen des gros fichiers de migration ou d’archives s’ils ne concernent pas la tâche.

Pour comprendre le style du site, commence par :

- `src/styles/global.css`
- le composant concerné ;
- éventuellement un ou deux composants analogues existants.

Réutilise l’existant avant d’inventer une nouvelle solution.

---

## 3. Architecture à respecter

Le projet utilise Astro et doit rester un site statique sans dépendance serveur.

Organisation principale :

- `src/pages/` : routes Astro ;
- `src/components/` : composants réutilisables ;
- `src/data/` : données structurées et listes faciles à maintenir ;
- `src/content/` : contenus pédagogiques ;
- `src/lib/` : utilitaires ;
- `src/styles/global.css` : styles globaux et design tokens ;
- `public/` : ressources statiques.

Privilégie :

- les composants existants ;
- les données centralisées plutôt que la duplication ;
- du HTML sémantique ;
- du CSS simple ;
- du JavaScript uniquement lorsque l’interaction le nécessite.

Ne transforme pas une petite fonctionnalité en nouvelle architecture.

---

## 4. GitHub Pages et chemins

Le site est publié sous le sous-chemin :

`/allemandbercher`

Ne suppose jamais que le site est servi à la racine `/`.

Pour les liens et ressources internes, respecte les utilitaires et conventions existants, notamment `withBase()` dans `src/lib/paths.ts`.

Ne remplace pas un chemin compatible GitHub Pages par un chemin absolu qui fonctionnerait seulement en développement local.

Lorsqu’une tâche touche la navigation, des liens, images, scripts ou ressources, vérifie qu’ils fonctionnent également avec le `base` de production.

---

## 5. Cohérence visuelle : priorité forte

Toute nouvelle interface doit sembler appartenir au site existant.

### Source de vérité

Avant de créer un nouveau style, consulte `src/styles/global.css`.

Réutilise les variables CSS, espacements, rayons, ombres, traitements et composants déjà présents.

**Ne crée pas arbitrairement une nouvelle palette.**

Le langage visuel actuel repose notamment sur :

- fond clair bleuté ;
- surfaces blanches ou presque blanches ;
- rouge comme accent principal ;
- jaune comme accent secondaire ;
- texte bleu nuit ;
- formes arrondies ;
- bordures visibles mais légères ;
- ombres légèrement graphiques ;
- interface pédagogique colorée mais non infantile ;
- typographie arrondie et lisible ;
- animations courtes et discrètes.

### Réutilisation avant invention

Avant de créer :

- un nouveau bouton ;
- une nouvelle carte ;
- un nouvel encadré ;
- une nouvelle modal ;
- une nouvelle navigation ;
- un nouvel état interactif ;
- une nouvelle couleur ;

cherche s’il existe déjà un composant ou un style remplissant une fonction comparable.

Des fonctions identiques doivent avoir une apparence et un comportement identiques sur tout le site.

Les différences doivent être intentionnelles, pas dues à du CSS local improvisé.

---

## 6. Couleurs grammaticales : ne jamais improviser

Les couleurs grammaticales font partie du système pédagogique du site.

Les variables existantes de `src/styles/global.css` sont la source de vérité, notamment pour :

- verbe ;
- nominatif ;
- accusatif ;
- datif ;
- génitif ;
- préposition ;
- compléments/éléments de phrase ;
- terminaisons et autres catégories déjà définies.

Règles :

- une même fonction grammaticale garde la même couleur partout ;
- n’introduis pas une nouvelle couleur si une variable existante convient ;
- vérifie les pages analogues avant d’ajouter une nouvelle catégorie ;
- la couleur ne doit jamais être le seul moyen de transmettre l’information ;
- conserve un contraste suffisant et un libellé compréhensible.

---

## 7. Design pédagogique

Le public est constitué d’élèves : l’interface doit réduire la charge cognitive.

Privilégie :

- une hiérarchie visuelle immédiatement compréhensible ;
- des consignes courtes ;
- des blocs bien séparés ;
- des exemples visibles rapidement ;
- des boutons dont l’action est explicite ;
- un retour immédiat lors des exercices ;
- une progression claire.

Évite :

- les murs de texte ;
- la décoration gratuite ;
- trop de cartes imbriquées ;
- les accordéons partout ;
- les animations qui ralentissent la lecture ;
- les interfaces « dashboard » inutilement complexes ;
- les micro-textes techniques destinés au développeur.

Le site peut être vivant et ludique, mais la fonction pédagogique passe avant l’effet visuel.

---

## 8. Responsive et accessibilité

Une modification visuelle n’est pas terminée si elle fonctionne seulement sur un écran large.

Pour tout changement d’interface significatif, vérifie au minimum :

- un affichage desktop ;
- un affichage mobile ;
- absence de débordement horizontal ;
- textes non tronqués ;
- boutons accessibles ;
- navigation exploitable ;
- éléments interactifs suffisamment grands ;
- ordre de lecture logique.

Préserve également :

- navigation clavier ;
- `focus-visible` ;
- HTML sémantique ;
- labels accessibles ;
- états hover/focus/active compréhensibles ;
- `prefers-reduced-motion` pour les animations pertinentes.

Ne poursuis pas un audit WCAG complet à chaque petite tâche si ce n’est pas demandé : vérifie en priorité ce que la modification peut réellement avoir cassé.

---

## 9. Interactivité

Les exercices et éléments interactifs doivent fonctionner comme un élève s’y attend.

Lorsqu’une interaction est modifiée ou créée, teste réellement son chemin principal :

- clic ou saisie ;
- réponse correcte ;
- réponse incorrecte si pertinente ;
- passage à l’étape suivante ;
- réinitialisation si elle existe ;
- affichage du feedback ;
- comportement clavier si pertinent.

Principes pédagogiques :

- favoriser un feedback immédiat et compréhensible ;
- ne pas révéler automatiquement toutes les réponses après une erreur ;
- permettre à l’élève de corriger ;
- réserver le corrigé complet à une action explicite quand il est utile ;
- éviter les contrôles visuellement cliquables mais inactifs.

Ne teste pas toutes les interactions du site après une modification locale. Teste d’abord **l’interaction touchée et ses dépendances directes**.

---

## 10. Vérification visuelle obligatoire, mais ciblée

Pour une modification visible :

1. lance le site localement ;
2. ouvre la page concernée dans un navigateur ;
3. inspecte réellement le rendu ;
4. teste les interactions modifiées ;
5. vérifie desktop et mobile si la mise en page est concernée.

Ne considère pas `npm run build` comme une validation visuelle.

Cherche notamment :

- alignement ;
- espacements ;
- cohérence des couleurs ;
- tailles de texte ;
- retours à la ligne ;
- débordements ;
- contrastes ;
- états hover/focus/active ;
- cohérence avec les composants voisins ;
- comportement responsive.

### Étendue des tests

Pour une modification locale :
- teste uniquement la ou les pages concernées.

Pour une modification d’un composant partagé :
- teste la page modifiée et 1–2 pages représentatives utilisant le composant.

Pour une modification globale (`global.css`, `Layout`, navigation, tokens, etc.) :
- teste un petit échantillon représentatif, par exemple :
  - Accueil ;
  - Théorie ;
  - une fiche de théorie ;
  - une page d’exercice si le changement peut l’affecter.

Ne lance pas un audit visuel exhaustif de tout le site sauf demande explicite ou risque concret.

---

## 11. Site publié et ancienne source

Le site GitHub Pages actuel peut être utilisé pour vérifier le rendu ou le comportement existant.

L’ancien site/source de migration ne doit être consulté que lorsque la tâche concerne :

- une migration de contenu ;
- la fidélité d’une page à la source ;
- un contenu manquant ;
- une ambiguïté sur une ressource historique.

**Ne consulte pas systématiquement l’ancien site pour une simple correction UI ou technique.**

Cela évite des recherches inutiles et empêche de réintroduire des choix visuels obsolètes.

---

## 12. Contenus pédagogiques

Les textes visibles sont principalement en français, avec l’allemand lorsque nécessaire.

Pour les exemples en allemand :

- privilégie des phrases naturelles ;
- adapte le niveau aux élèves ;
- évite d’introduire inutilement plusieurs difficultés grammaticales à la fois ;
- conserve les conventions utilisées sur les autres pages.

Lorsque des ressources Genial Klick sont utilisées comme référence :

- exploite les structures grammaticales, champs lexicaux et phrases-types courtes ;
- crée des exemples et exercices originaux ;
- ne reproduis pas des pages, exercices, dialogues ou textes longs du manuel.

Pour reprendre les exercices d’un chapitre, utilise le [plan de révision 9H–11H](docs/genial-klick/plan-exercices.md) et son suivi.

---

## 13. Tests techniques

Le projet fournit notamment :

```bash
npm run dev
npm run build
npm run preview
npm run links:check
npm run content:audit
```

### Règle d’utilisation

Après une modification de code, exécute au minimum :

```bash
npm run build
```

Puis n’exécute les autres audits que s’ils correspondent à la modification :

- liens modifiés → `npm run links:check`
- migration ou quantité importante de contenu → `npm run content:audit`
- rendu final de production nécessaire → `npm run preview`

Ne lance pas systématiquement tous les scripts pour chaque petite modification.

Si un test échoue :

1. détermine s’il est lié à ta modification ;
2. corrige ce que tu as cassé ;
3. ne pars pas réparer des erreurs historiques sans rapport avec la tâche.

---

## 14. Dépendances et performance

Le site doit rester léger.

- N’ajoute pas de dépendance npm pour résoudre un problème simple faisable avec Astro, CSS ou JavaScript natif.
- N’ajoute une bibliothèque que si elle apporte un bénéfice clair et difficile à reproduire proprement.
- Évite les scripts clients globaux pour une interaction présente sur une seule page.
- Préserve la génération statique.
- Évite les ressources lourdes ou téléchargements inutiles.
- Réutilise les assets déjà présents lorsqu’ils conviennent.

---

## 15. Git et fichiers

Ne modifie pas les fichiers générés ou dépendances :

- `dist/`
- `.astro/`
- `node_modules/`

Ne publie pas les sources privées ou brutes qui ne sont pas destinées au dépôt.

Ne fais pas de commit, push, création de branche ou modification GitHub supplémentaire sauf si la tâche le demande ou si l’environnement Codex l’exige explicitement.

Ne mélange pas dans un même changement des modifications sans rapport.

---

## 16. Rapport final

À la fin, reste bref.

Indique seulement :

- ce qui a été modifié ;
- les tests réellement effectués ;
- les éventuelles limites ou problèmes encore pertinents.

Ne raconte pas ton raisonnement détaillé.
Ne répète pas la demande.
Ne liste pas des améliorations facultatives non demandées.

---

## Critère de fin

Une tâche est terminée lorsque :

- la demande est satisfaite ;
- la modification respecte l’architecture existante ;
- le rendu reste cohérent avec le site ;
- les interactions touchées fonctionnent ;
- le responsive pertinent a été vérifié ;
- `npm run build` réussit, sauf problème préexistant clairement identifié ;
- aucun changement inutile n’a été introduit.

À ce stade, **arrête le travail**.
