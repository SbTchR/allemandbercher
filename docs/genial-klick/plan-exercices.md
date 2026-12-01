# Reprendre les exercices, de la 9H à la 11H

## Méthode pour les 24 chapitres

Traiter un chapitre à la fois. Terminer l’analyse des sources, la création des blocs, les essais sur le site et la vérification pédagogique avant de passer au suivant. Les pages précédentes servent à retrouver les adresses et le style du site. Le découpage et les exercices repartent des sources Geni@l Klick.

1. Ouvrir le **Kursbuch**, l’**Arbeitsbuch** et le **Wortschatzheft** dans le dossier de la méthode. Relever, dans l’ordre du chapitre, les exercices et les pages, les champs lexicaux, les phrases-types des encadrés bleus et les points de grammaire, de syntaxe ou de conjugaison réellement travaillés. Repérer le vocabulaire commun aux niveaux dans le Wortschatzheft. Les synthèses servent à s’orienter avant de vérifier les références dans les trois supports. [9H](./progression-9h.md) · [10H](./progression-10h.md) · [11H](./progression-11h.md)
2. Créer **un bloc par partie** dans l’ordre du chapitre. Afficher un seul bloc à la fois. Le menu de progression donne accès à chacun des blocs et indique celui qui est ouvert. Réutiliser le composant `src/components/ChapterPractice.astro` pour les parcours à trous et placer les données du chapitre dans `src/data/chapter-practice/`.
3. Mettre dans chaque bloc un titre évocateur en allemand et en français, une illustration originale **générée sur fond transparent**, des repères comme « Kursbuch ex. 2 p. 8 » et « Arbeitsbuch ex. 3–4 p. 8 », et un objectif en une phrase. Donner aux illustrations un style jeu vidéo adapté à des adolescents. Une illustration peut s’inspirer d’un objet ou d’une situation du Kursbuch. Générer chaque scène à partir d’une description textuelle et garder les ressources originales de la méthode en local.
4. Ajouter un rappel et un lien vers la théorie complète uniquement si la partie travaille une règle identifiable. Limiter le rappel aux formes du chapitre et le détailler quand un contraste ou une transformation mérite d’être expliqué. Selon le cas, utiliser un schéma annoté, un tableau court ou des exemples entre lesquels l’élève peut basculer. Reprendre les couleurs grammaticales du site et garder des libellés compréhensibles à côté des couleurs.
5. Écrire **un exercice autocorrectif substantiel** par bloc. Donner une consigne courte et proposer des phrases ou un texte à trous, avec ou sans banque de mots, ou des mots à remettre en ordre si l’ordre est l’apprentissage visé. Mobiliser surtout le lexique du chapitre, dans des situations originales. Éviter les choix fermés à deux ou trois options. Prévoir les variantes correctes et un indice lié à chaque erreur, puis laisser l’élève réessayer. Après trois réponses différentes, non vides et incorrectes pour un même trou, afficher à cet endroit le bouton « Voir le corrigé ». Le bouton révèle la réponse de ce seul trou.
6. Les boutons de compréhension écrite et orale autocorrigées seront ajoutés après la sélection des ressources par l’enseignant. Les tâches de production orale et écrite sont reportées.
7. Vérifier la page depuis l’index des exercices sous `/allemandbercher`. Essayer le menu, les rappels interactifs, le clavier et le mobile. Tester une réussite, les variantes, puis le déblocage après trois erreurs pour un seul trou et la remise à zéro. Relire les solutions comme un élève du niveau visé. Vérifier qu’une réponse juste témoigne bien de l’apprentissage attendu, que la consigne fixe les réponses possibles et que le lexique du support reste abordable. Construire avec `npm run build` et vérifier les nouveaux liens.

## 9H K1 · Die neue Schule

Sources locales consultées dans `9H livres/` du dossier de la méthode. Le Kursbuch et l’Arbeitsbuch couvrent le chapitre aux p. 7–14. Le Wortschatzheft correspond au fichier `Voc 9H.pdf`, p. 4–9. La p. 14 des deux manuels rassemble les acquis déjà exercés dans les parties correspondantes.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Hobbys und Wochentage | Ex. 1 p. 7 | Ex. 1–2 p. 7 | Retrouver les jours et les activités dans un agenda fictif. |
| Klassensprache | Ex. 2 p. 8 | Ex. 3–4 p. 8 | Transformer les verbes en consignes pour la classe, dont des verbes à particule séparable, dans le contexte des matières. |
| Steckbriefe | Ex. 3 p. 8 et ex. 4–5 p. 9 | Ex. 5–6 p. 9 | Passer de `ich` à `er/sie` et utiliser les données de deux fiches. |
| Fragen zum Schulstart | Ex. 6 et 7a–b p. 10 | Ex. 7 p. 10 | Choisir le mot interrogatif et placer le verbe selon le type de question. |
| Räume in der Schule | Ex. 7d et 8 p. 11 | Ex. 8–9 p. 11 | Associer activité, salle et étage, puis construire les groupes avec `im`, `in der` ou `neben`. |
| Wer arbeitet hier? | Ex. 9–10 p. 12 | Ex. 10–11 p. 12 | Déduire un métier de son activité et distinguer une question avec `du` d’une question avec `Sie`. |
| Stundenplan und Lerntricks | Ex. 11 p. 13 | Ex. 12–13 p. 13 | Lire les jours et les heures d’un horaire, puis regrouper le vocabulaire par thème. |

Les sept illustrations ont été créées avec ImageGen et optimisées en WebP avec transparence dans `public/assets/exercices/9h-k1/`. La consigne visuelle commune demandait des objets de jeu d’aventure en 3D stylisée, au contour bleu nuit, aux accents rouges et jaunes, lisibles en petit et isolés sur fond transparent. Les scènes demandées étaient des patins avec une crosse et un palet, un livre ouvert devant un tableau, une fiche de personnage avec un petit clavier, un sac avec un réveil et un point d’interrogation, une bibliothèque et une salle de gym en coupe, un concierge devant une chaise à réparer, puis un dé avec une horloge et un emploi du temps.

## 9H K2 · Meine Stadt

Sources locales consultées dans `9H livres/` du dossier de la méthode. Le Kursbuch et l’Arbeitsbuch couvrent le chapitre aux p. 15–22. Dans le Wortschatzheft `Voc 9H.pdf`, les p. 11–16 donnent le lexique et les phrases-types. Les p. 17–18 proposent des entraînements sur les commerces, les objets et les trajets. Le bilan des manuels p. 22 reprend les points abordés dans les cinq blocs.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Orte in der Stadt | Ex. 1–2 p. 15 | Ex. 1–2 p. 15 | Déduire un lieu ou un objet de l’activité et du contexte. |
| Eine Geschichte in der Stadt | Ex. 3 p. 16–17 | Ex. 3–9 p. 16–17 | Suivre un récit original et distinguer le banc de la banque grâce aux indices. |
| Wo ist das? | Ex. 4 p. 18 et ex. 5–6 p. 19 | Ex. 10–11 p. 18 et ex. 12–14 p. 19 | Construire un groupe de lieu à partir du sens, du genre du nom et du datif singulier. |
| Mein Schulweg | Ex. 7 p. 20 | Ex. 15–16 p. 20 et ex. 17 p. 21 | Lire le plan fictif de Lindenfeld, prendre le sens de déplacement comme repère et employer l’impératif avec `du`. |
| Hier wohne ich | Ex. 8–9 p. 21 | Ex. 18 p. 21 | Compléter la description d’un lieu de vie à partir d’une fiche, avec des tournures comme `es gibt` et `man kann`. |

Les cinq images ImageGen sont enregistrées en WebP transparent dans `public/assets/exercices/9h-k2/`. La consigne visuelle reprend le rendu 3D stylisé de K1. Les scènes sont trois façades avec un repère de carte, un banc avec un porte-monnaie, des affaires d’école, un carrefour avec un feu et un hôtel de ville miniature.

## Suivi

| Chapitre | État |
| --- | --- |
| 9H K1 | Sept blocs reconstruits et relus. Rappels enrichis et corrigé par trou vérifiés sur ordinateur et mobile. 64 phrases et 75 champs testés. |
| 9H K2 | Cinq blocs reconstruits. 49 phrases et 59 champs testés. Itinéraire sur plan et corrigé par trou vérifiés sur ordinateur et mobile. |
| 9H K3–K8, 10H K1–K8 et 11H K1–K8 | À traiter un chapitre à la fois à partir des trois supports. |

## Message à réutiliser

> Reconstruis la page d’exercices de **[année, chapitre]** selon `docs/genial-klick/plan-exercices.md`. Consulte les trois supports, crée les blocs et leurs illustrations transparentes, puis vérifie les exercices et le parcours dans le navigateur. Renseigne les références et le suivi du chapitre.
