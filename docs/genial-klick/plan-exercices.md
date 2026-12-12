# Reprendre les exercices, de la 9H à la 11H

## Méthode pour les 24 chapitres

Traiter un chapitre à la fois. Terminer l’analyse des sources, la création des blocs, les essais sur le site et la vérification pédagogique avant de passer au suivant. Les pages précédentes servent à retrouver les adresses et le style du site. Le découpage et les exercices repartent des sources Geni@l Klick.

1. Ouvrir le **Kursbuch**, l’**Arbeitsbuch** et le **Wortschatzheft** dans le dossier de la méthode. Relever, dans l’ordre du chapitre, les exercices et les pages, les champs lexicaux, les phrases-types des encadrés bleus et les points de grammaire, de syntaxe ou de conjugaison réellement travaillés. Repérer le vocabulaire commun aux niveaux dans le Wortschatzheft. Les synthèses servent à s’orienter avant de vérifier les références dans les trois supports. [9H](./progression-9h.md) · [10H](./progression-10h.md) · [11H](./progression-11h.md)
2. Créer **un bloc par partie** dans l’ordre du chapitre. Afficher un seul bloc à la fois. Le menu de progression donne accès à chacun des blocs et indique celui qui est ouvert. Réutiliser le composant `src/components/ChapterPractice.astro` pour les parcours à trous et placer les données du chapitre dans `src/data/chapter-practice/`.
3. Mettre dans chaque bloc un titre évocateur en allemand et en français, une illustration originale **générée sur fond transparent**, des repères comme « Kursbuch ex. 2 p. 8 » et « Arbeitsbuch ex. 3–4 p. 8 », et un objectif en une phrase. En 9H, reprendre les objets de jeu stylisés en 3D. Pour les nouveaux chapitres de 10H, s’inspirer des inventaires de jeux d’aventure, avec des objets aux proportions réalistes, des silhouettes nettes et les accents bleu nuit, rouge et jaune du site. Générer les supports visuels d’exercice avec ImageGen. Vérifier chaque détail utilisé dans les questions et proposer un équivalent textuel. Garder les ressources originales de la méthode en local.
4. Ajouter un rappel qui aide l’élève à réussir une tâche repérée dans la méthode et reprise dans l’exercice. Choisir une règle, une structure, des expressions classées par intention (conseiller, proposer, exprimer son avis, etc.) ou une stratégie. Donner un exemple allemand court et montrer le mot, la terminaison ou l’indice qui permet de décider. Pour une stratégie, faire voir sur un exemple ce qu’on repère et ce qu’on en déduit. Pour une règle à plusieurs étapes, commencer par une phrase courte, puis présenter les étapes et une comparaison lisible. Limiter le rappel aux formes utilisées dans le chapitre. Réutiliser les tableaux courts, les schémas annotés et les exemples interactifs. Réserver les onglets aux variantes qu’on peut explorer séparément. Reprendre les couleurs grammaticales avec des libellés explicites et ajouter un bouton vers la fiche de théorie correspondante si elle existe.
5. Écrire **un exercice autocorrectif substantiel** par bloc. Donner une consigne courte. Afficher les phrases à trous en grands caractères, une à la fois dans le carrousel, et garder le support de lecture ou le plan visible dans le bloc. Des mots à remettre en ordre peuvent servir si l’ordre est l’apprentissage visé. Mobiliser surtout le lexique du chapitre, dans des situations originales. Éviter les choix fermés à deux ou trois options. Prévoir les variantes correctes et un indice lié à chaque erreur, puis laisser l’élève réessayer. Changer de phrase conserve les réponses et les essais. Après trois réponses différentes, non vides et incorrectes pour un même trou, afficher à cet endroit le bouton « Voir le corrigé ». Le bouton révèle la réponse de ce seul trou.
6. Conserver le bouton **« Lancer le défi phrases »** en haut de chaque chapitre. Garder le bloc `primaryAction` dans les métadonnées Markdown avec le fichier HTML du chapitre dans `public/embeds/exercices/`. Le composant `ResourcePage.astro` ouvre ce défi dans une fenêtre au-dessus du parcours.
7. Les boutons de compréhension écrite et orale autocorrigées seront ajoutés après la sélection des ressources par l’enseignant. Les tâches de production orale et écrite sont reportées.
8. Vérifier la page depuis l’index des exercices sous `/allemandbercher` et le lien qui ramène à cet index. Tester l’ouverture et la fermeture du défi phrases et vérifier qu’il charge l’exercice du bon chapitre. Essayer le menu, les rappels interactifs et le carrousel au clavier et sur mobile. Tester une réussite, les variantes, le retour à la phrase précédente, le déblocage après trois erreurs pour un seul trou et la remise à zéro. Relire les solutions comme un élève du niveau visé. Vérifier qu’une réponse juste témoigne bien de l’apprentissage attendu, que la consigne fixe les réponses possibles et que le lexique du support reste abordable. Construire avec `npm run build` et vérifier les nouveaux liens.
9. Publier chaque chapitre validé sur GitHub. Vérifier le succès du déploiement GitHub Pages et ouvrir la nouvelle page publique avant de la signaler prête.

## Organisation des prochaines reprises

- Préparer un seul tableau de travail par chapitre avec les pages et numéros d’exercices, la structure ou la stratégie, le lexique utile et le support visuel. Partir de la progression existante, puis ouvrir les passages concernés dans les trois supports. Réutiliser le tableau pour rédiger, illustrer et relire les exercices.
- Une fois les exercices définis, lancer ensemble les illustrations indépendantes du chapitre. Vérifier les plans et les autres supports directement avec les questions qui les utilisent.
- Garder la relecture pédagogique et l’inspection sur ordinateur et mobile pour chaque chapitre. Reprendre les composants existants et le même scénario navigateur pour contrôler le défi phrases, la navigation et le corrigé.
- Suivre l’ordre demandé pour les chapitres. Quand plusieurs chapitres sont demandés ensemble, mutualiser le repérage des sources et publier chacun après ses vérifications.

## 9H K1 · Die neue Schule

Sources locales consultées dans `9H livres/` du dossier de la méthode. Le Kursbuch et l’Arbeitsbuch couvrent le chapitre aux p. 7–14. Le Wortschatzheft correspond au fichier `Voc 9H.pdf`, p. 4–9. La p. 14 des deux manuels rassemble les acquis déjà exercés dans les parties correspondantes.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Hobbys und Wochentage | Ex. 1 p. 7 | Ex. 1–2 p. 7 | Retrouver les jours et les activités dans un agenda fictif et placer le verbe avant le sujet après un repère de temps. |
| Klassensprache | Ex. 2 p. 8 | Ex. 3–4 p. 8 | Transformer les verbes en consignes pour la classe, dont des verbes à particule séparable, dans le contexte des matières. |
| Steckbriefe | Ex. 3 p. 8 et ex. 4–5 p. 9 | Ex. 5–6 p. 9 | Passer de `ich` à `er/sie` et utiliser les données de deux fiches. |
| Fragen zum Schulstart | Ex. 6 et 7a–b p. 10 | Ex. 7 p. 10 | Choisir le mot interrogatif et placer le verbe selon le type de question. |
| Räume in der Schule | Ex. 7d et 8 p. 11 | Ex. 8–9 p. 11 | Associer activité, salle et étage sur un plan illustré, puis construire les groupes avec `im`, `in der` ou `neben`. |
| Wer arbeitet hier? | Ex. 9–10 p. 12 | Ex. 10–11 p. 12 | Déduire un métier de son activité et distinguer une question avec `du` d’une question avec `Sie`. |
| Stundenplan und Lerntricks | Ex. 11 p. 13 | Ex. 12–13 p. 13 | Lire les jours et les heures d’un horaire, puis regrouper le vocabulaire par thème. |

Les sept illustrations ont été créées avec ImageGen et optimisées en WebP avec transparence dans `public/assets/exercices/9h-k1/`. La consigne visuelle commune demandait des objets de jeu d’aventure en 3D stylisée, au contour bleu nuit, aux accents rouges et jaunes, lisibles en petit et isolés sur fond transparent. Le plan d’école de l’exercice « Salles » est une image ImageGen distincte dont les six salles concordent avec les trois étages de la légende et les phrases.

## 9H K2 · Meine Stadt

Sources locales consultées dans `9H livres/` du dossier de la méthode. Le Kursbuch et l’Arbeitsbuch couvrent le chapitre aux p. 15–22. Dans le Wortschatzheft `Voc 9H.pdf`, les p. 11–16 donnent le lexique et les phrases-types. Les p. 17–18 proposent des entraînements sur les commerces, les objets et les trajets. Le bilan des manuels p. 22 reprend les points abordés dans les cinq blocs.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Orte in der Stadt | Ex. 1–2 p. 15 | Ex. 1–2 p. 15 | Déduire un lieu ou un objet du contexte et employer `kann man` ou `gibt es` après un groupe de lieu. |
| Eine Geschichte in der Stadt | Ex. 3 p. 16–17 | Ex. 3–9 p. 16–17 | Suivre un récit original à l’aide de questions repères et distinguer le banc de la banque grâce aux mots voisins. |
| Wo ist das? | Ex. 4 p. 18 et ex. 5–6 p. 19 | Ex. 10–11 p. 18 et ex. 12–14 p. 19 | Construire un groupe de lieu à partir du sens, du genre du nom et du datif singulier. |
| Mein Schulweg | Ex. 7 p. 20 | Ex. 15–16 p. 20 et ex. 17 p. 21 | Lire le plan fictif de Lindenfeld, prendre le sens de déplacement comme repère et employer l’impératif avec `du`. |
| Hier wohne ich | Ex. 8–9 p. 21 | Ex. 18 p. 21 | Compléter la description d’un lieu de vie à partir d’une fiche, avec des tournures comme `es gibt` et `man kann`. |

Les cinq images ImageGen sont enregistrées en WebP transparent dans `public/assets/exercices/9h-k2/`. La consigne visuelle reprend le rendu 3D stylisé de K1. Les scènes sont trois façades avec un repère de carte, un banc avec un porte-monnaie, des affaires d’école, un carrefour avec un feu et un hôtel de ville miniature.

## 9H K3 · Meine Familie

Sources locales consultées dans `9H livres/`. Le Kursbuch et l’Arbeitsbuch couvrent le chapitre aux p. 23–30. Le Wortschatzheft `Voc 9H.pdf` donne le vocabulaire et les phrases-types aux p. 19–22, puis des exercices aux p. 23–24. Le bilan des manuels p. 30 réunit les acquis des différentes parties.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Familienfotos | Ex. 1 p. 23 et ex. 2–3 p. 24 | Ex. 1 p. 23 et ex. 2–3 p. 24 | Déduire des liens de parenté à partir d’une famille fictive. |
| Wem gehört das? | Ex. 4–5 p. 25 | Ex. 4 p. 24–25 | Identifier le possesseur et choisir la forme du possessif au nominatif. |
| Zu Hause | Ex. 6 p. 26 | Ex. 5 p. 26 | Situer des activités dans les pièces d’un plan et raconter la visite avec le verbe à la deuxième place. |
| Unregelmässige Verben | Ex. 7–8 p. 27 | Ex. 6–7 p. 27 | Conjuguer les verbes à voyelle changeante au présent avec des sujets variés. |
| Wer macht was? | Ex. 9–11 p. 28 | Ex. 8–10 p. 28 | Associer un métier à des actions et employer les noms au masculin et au féminin. |
| Was für ein Morgen! | Ex. 12 p. 29 et bilan p. 30 | Ex. 11 p. 29 et ex. 4 p. 30 | Raconter un matin à partir d’un horaire et s’appuyer sur des mots proches du français dans un contexte de cirque. |

Les six illustrations de partie et les deux supports de lecture ont été générés avec ImageGen et optimisés en WebP dans `public/assets/exercices/9h-k3/`. Les portraits suivent l’ordre des prénoms dans la légende. Les objets du plan de maison indiquent chaque pièce utilisée dans les phrases.

## 9H K4 · Alles Gute!

Le Kursbuch et l’Arbeitsbuch couvrent le chapitre aux p. 31–38. Le Wortschatzheft `Voc 9H.pdf` donne les mots et phrases-types aux p. 25–28, avec des entraînements aux p. 29–30. Les exercices reprennent aussi la stratégie de la p. 28 du Wortschatzheft pour structurer un échange et celle du bilan p. 38 de l’Arbeitsbuch pour construire des questions à partir d’un texte.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Gute Wünsche | Ex. 1 p. 31 | Ex. 1 p. 31 | Déduire une occasion à partir d’une scène ou de mots-clés et formuler un vœu adapté. |
| Wann hast du Geburtstag? | Ex. 2–3 p. 32 | Ex. 2–4 p. 32 | Lire un calendrier, distinguer `am` et `im`, puis retrouver les personnes et activités associées. |
| Kommst du zur Party? | Ex. 4–5 p. 33 | Ex. 5–6 p. 33 | Donner les détails d’une invitation, répondre et employer des verbes à particule séparable. |
| Auf der Geburtstagsparty | Ex. 6 p. 34 | Ex. 7 p. 34 | Suivre le fil d’un récit et reconnaître le problème et son issue. |
| Was war los? | Ex. 7–9 p. 35 | Ex. 8–9 p. 35 | Choisir et conjuguer `sein` ou `haben` au prétérit pour parler d’un lieu, d’un état ou d’un symptôme. |
| Was darf ich? | Ex. 10–11 p. 36 | Ex. 10–11 p. 36 | Distinguer permission, obligation et capacité, puis conjuguer le modal et placer l’infinitif. |
| Wer? Wo? Was? Wann? | Ex. 12–13 p. 37 | Ex. 12–13 p. 37 | Formuler des questions sur un programme et retrouver les réponses dans le message. |

Les sept illustrations de partie et la planche des trois situations de vœux ont été générées avec ImageGen et optimisées en WebP transparent dans `public/assets/exercices/9h-k4/`. Le défi phrases d’origine reste accessible en haut de la page.

## 9H K5 · Wir fahren weg!

Le Kursbuch et l’Arbeitsbuch couvrent le chapitre aux p. 45–52. Le Wortschatzheft `Voc 9H.pdf` donne le vocabulaire et les phrases-types aux p. 31–36, puis les entraînements aux p. 37–38. Le parcours reprend la carte mentale pour l’auberge et la stratégie du bilan p. 52 pour repérer les éléments qui changent dans une carte postale.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Wo liegt das? | Ex. 1 p. 45 | Ex. 1 p. 45 | Situer une ville avec `liegen` et un point cardinal. |
| Wohin und womit? | Ex. 2 p. 46 | Ex. 3 p. 46 | Choisir le groupe de destination et le distinguer du moyen de transport. |
| Eine Nacht in der Jugendherberge | Ex. 3–5 p. 47 | Ex. 4–5 p. 47 | Regrouper des informations et les réemployer pour réserver. |
| Was möchten Sie, bitte? | Ex. 6–7 p. 48 | Ex. 6 et 7a–b p. 48, ex. 7c–d p. 49 | Associer un produit à son contenant et employer l’article et la formule de commande adaptés. |
| Grüsse aus den Ferien! | Ex. 8–10 p. 49 | Ex. 8–9 p. 49 | Compléter une carte postale originale avec ses formules et les détails du séjour. |
| Wohin und warum? | Ex. 11–12 p. 50 | Ex. 10 p. 50 et ex. 11 p. 51 | Relier une envie à une activité, choisir un lieu ou un camp et donner une raison. |
| Einverstanden? | Ex. 13–15 p. 51 | Ex. 12–13 p. 51 | Compléter une discussion qui passe de la proposition à l’accord. |

Les sept illustrations de partie et la planche de commande du snack ont été générées avec ImageGen et optimisées en WebP transparent dans `public/assets/exercices/9h-k5/`. Le défi phrases d’origine est accessible depuis l’en-tête.

## 9H K6 · Klassenfahrt nach Basel

Le Kursbuch et l’Arbeitsbuch couvrent le chapitre aux p. 53–60. Le Wortschatzheft `Voc 9H.pdf` donne le lexique et les phrases-types aux p. 39–42, puis les exercices aux p. 43–44.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Vier Bilder von der Klassenfahrt | Ex. 1 p. 53 | Ex. 1 p. 53 | Relier un détail de l’image à un témoignage et retrouver le lieu, la personne ou l’action. |
| Treffpunkt am Bahnhof | Ex. 2 p. 54 | Ex. 2–3 p. 54 | Distinguer rendez-vous, départ et arrivée. Lire les permissions et les obligations, puis préparer ses affaires. |
| Gibt es im Hostel WLAN? | Ex. 3 p. 54 | Ex. 4 p. 54 | Choisir une question sur un service, une activité ou un prix et trouver la réponse sur la fiche de l’auberge. |
| Was möchtet ihr in Basel sehen? | Ex. 4–6 p. 55 | Ex. 5 p. 55 | Associer des lieux aux envies de visite et inviter un camarade avec `Kommst du mit?`. |
| Was habt ihr gemacht? | Ex. 7–8 p. 56 et ex. 9–10 p. 57 | Ex. 6–7 p. 56 et ex. 8–9 p. 57 | Former les participes réguliers et placer `haben` et le participe. |
| Schritt für Schritt zum Perfekt | Ex. 11 p. 58 | Ex. 10 p. 58 et ex. 4 p. 60 (bilan) | Passer de l’infinitif fourni à la recherche du verbe à partir des indices du récit. |
| Hast du es fotografiert? | Ex. 12 p. 58 | Ex. 11–12 p. 58 et ex. 13 p. 59 | Reprendre un nom ou un interlocuteur avec un pronom à l’accusatif. |
| Wie komme ich zum Bahnhof? | Ex. 13–14 p. 59 | Ex. 14–15 p. 59 | Demander le chemin, un horaire ou un prix et compléter le mini-quiz bâlois. |

Les huit illustrations et les deux planches ont été générées avec ImageGen et optimisées en WebP transparent dans `public/assets/exercices/9h-k6/`. Le programme de la classe et les services de l’auberge sont fictifs. Les repères sur les lieux et les traditions ont été vérifiés auprès des ressources locales. [Basel Tourismus](https://www.basel.com/de/sehenswuerdigkeiten/region-basel) · [Münster](https://www.basel.com/de/attraktionen/basler-muenster-d7074be3ab) · [Augusta Raurica](https://www.augustaraurica.ch/assets/content/files/Broschueren-Plaene/Map-of-the-open-air-sites_PDF-accessible.pdf) · [Zoo Basel](https://www.zoobasel.ch/de/zoobesuch/r/5/fuetterungen/) · [Fasnacht](https://www.basel.com/de/basel-besuchen/veranstaltungen/basler-fasnacht)

## 9H K7 · Freunde haben – Freunde finden

Le Kursbuch et l’Arbeitsbuch couvrent le chapitre aux p. 61–68. Le Wortschatzheft `Voc 9H.pdf` propose le vocabulaire et les phrases-types aux p. 45–48, puis les exercices aux p. 49–50. Les photos, les messages, les strophes et les témoignages du parcours sont originaux.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Was wir zusammen machen | Ex. 1 p. 61 | Ex. 1 p. 61 et ex. 9a p. 65 | Reprendre des formules de présentation et passer de `ich` à `wir` pour parler d’une activité commune. |
| Was zeigen die Fotos? | Ex. 2 p. 62 | Ex. 2 p. 62 | Vérifier une affirmation en comparant deux photos et deux messages, puis utiliser `doch` ou `vielleicht`. |
| Vom Infinitiv zum Partizip | Ex. 3–4 p. 63 | Ex. 2c p. 62 et ex. 5 p. 63, bilan ex. 5 p. 68 | Retrouver un participe irrégulier, placer `ge-` après une particule séparable et réviser avec une carte à retourner. |
| Was ist gestern passiert? | Ex. 5–6 p. 63 | Ex. 3–4 p. 63 et ex. 6 p. 64 | Choisir et conjuguer `haben` ou `sein`, avec les formes particulières `gewesen`, `geblieben` et `passiert`. |
| Ein Lied über Freundschaft | Ex. 7 p. 64 | Ex. 2 p. 68 (bilan, réemploi des activités) | Reconnaître une idée reformulée et réemployer `wir treffen uns` et `ohne meinen Freund / meine Freundin`. |
| Wie sind gute Freunde? | Ex. 8–11 p. 65 | Ex. 7 p. 64 et ex. 8–9 p. 65 | Associer un comportement à une qualité, mémoriser les contraires et interpréter un sondage. |
| Was kann ich tun? | Ex. 12 p. 66 | Ex. 10 p. 66 (réemploi des répliques) | Relier un conseil au problème et employer `Du kannst …` ou `Komm doch mal …`. |
| Das steht dir gut! | Ex. 13–14 p. 67 | Ex. 10 p. 66 et ex. 11–14 p. 67 | Trouver la personne au datif, changer de point de vue dans un dialogue et distinguer accusatif et datif. |

Les illustrations ImageGen dans `public/assets/exercices/9h-k7/` sont des objets de jeu d’aventure en 3D sur fond transparent. La consigne visuelle commune associe contours bleu nuit, accents rouges et dorés et silhouettes lisibles en petit. Les objets sont des bracelets, deux photos de fête, des cartes de révision, une trottinette et une maison, un casque audio, deux cartes d’humeur, un téléphone et des lunettes avec une écharpe. La planche séparée montre les mêmes personnages qui dansent à gauche et rangent des chaises à droite. Les vêtements permettent de les reconnaître dans les deux scènes.

## 9H K8 · Bei uns zu Hause

Le Kursbuch et l’Arbeitsbuch couvrent le chapitre aux p. 69–76. Le Wortschatzheft `Voc 9H.pdf` donne le vocabulaire et les phrases-types aux p. 51–53, puis les exercices aux p. 54–55.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Wo bin ich am liebsten? | Ex. 1 p. 69 | Ex. 1–2 p. 69 | Repérer le lieu, l’activité et l’ambiance dans deux portraits. Reprendre un lieu avec `da` et annoncer une activité avec `Da kann ich …`. |
| Was steht, liegt oder hängt? | Ex. 2 p. 70 | Ex. 3 p. 70 | Comparer des notes à une chambre illustrée. Choisir le nom de l’objet et le verbe selon sa position. |
| Wo ist der Diamant? | Ex. 3–4 p. 71 | Ex. 4–6 p. 71 | Croiser les indices d’une chasse au diamant et employer les prépositions mixtes au datif, y compris au pluriel. |
| Ordentlich oder chaotisch? | Ex. 5–6 p. 72 | Ex. 7 p. 72 | Relier chaque conseil au moment, à la musique ou à la méthode de rangement. Placer correctement la particule de `aufräumen`. |
| Wo ist es? Wohin kommt es? | Ex. 7 p. 73 | Ex. 8–9 p. 73 | Distinguer lieu et destination, choisir datif ou accusatif et comparer `liegen/legen`, `stehen/stellen` et les deux emplois de `hängen`. |
| Robo, räum bitte auf! | Ex. 8 p. 73 | Ex. 9–10 p. 73 et ex. 5 p. 76 (bilan) | Transformer une indication de rangement en ordre au robot, puis décrire la position obtenue. |
| Hier wohnen wir | Ex. 9–10 p. 74 | Ex. 11 p. 74–75 et ex. 1 p. 76 (bilan) | Relever le lieu, le type de logement, un avantage et un inconvénient. Réemployer `in einem …`, `auf einem Bauernhof` et `leider`. |
| Blick aus dem Fenster | Ex. 11 p. 75 | Ex. 12 p. 75 | Relier un court texte à une vue grâce à un détail précis. Employer `sehen` avec l’accusatif et `kein` pour une absence. |

Les huit illustrations de partie produites avec ImageGen sont des objets 3D en WebP transparent, aux accents bleu nuit, rouge et doré. Elles représentent un hamac, du mobilier, un coffre au diamant, une boîte de rangement, le trajet d’un livre, un robot, des logements et une fenêtre. Deux planches distinctes servent d’indices. La première montre la chambre avec le bureau devant la fenêtre, le cahier, le tapis et les objets suspendus. La seconde oppose une rue avec un vélo rouge et une boulangerie à une ferme avec deux vaches. Les indices des deux planches disposent d’un équivalent textuel. Les images se trouvent dans `public/assets/exercices/9h-k8/`.

## 10H K1 · Los geht’s!

Le Kursbuch couvre le chapitre aux p. 7–16 et l’Arbeitsbuch aux p. 7–14. Le Wortschatzheft `Voc 10H.pdf` donne le vocabulaire et les phrases-types aux p. 4–8, puis les exercices aux p. 9–10. Les séjours et le récit de rencontre ont été inventés pour le parcours.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Aus den Ferien mitgebracht | Ex. 1 p. 7 | Ex. 1–2 p. 7 | Partir d’un objet, formuler une supposition et la vérifier avec le lieu et l’activité dans une note. |
| Wo warst du in den Ferien? | Ex. 2–3 p. 8 | Ex. 3–4 p. 8 et ex. 1 p. 14 (bilan) | Passer de mots-clés à un récit. Distinguer le cadre avec `war` ou `hatte` des activités au parfait. |
| Was passt zu welcher Region? | Ex. 4–6 p. 9 | Ex. 5–6 p. 9 et ex. 4 p. 14 (bilan) | Classer des indices par thème et utiliser `In … gibt es …` ou `… ist … bekannt` pour présenter une région. |
| Drei Berichte vom Austausch | Ex. 7 p. 10–11 | Ex. 7–8 p. 10–11 et ex. 2 p. 14 (bilan) | Relever le lieu, la durée et un détail marquant dans chacun des trois témoignages. |
| Warum einen Austausch? | Ex. 8–11 p. 12 | Ex. 9–10 p. 12 et ex. 3 p. 14 (bilan) | Donner une raison avec `weil` et placer le verbe conjugué, seul ou associé à un infinitif. |
| Der Koffer am Gleis | Ex. 12–13 p. 13 | Ex. 11 p. 13 (situation de rencontre) | Formuler une hypothèse à partir d’une couverture originale, puis suivre les indices pour comprendre une confusion de valises. |
| Sprache und Alltag in D-A-CH | Ex. 14–16 p. 14 | Ex. 12–13 p. 13 | Reconnaître des variantes régionales et choisir `niemand`, `manche`, `viele` ou `alle` à partir des données d’un groupe. |
| Das D-A-CH-Quiz | Ex. 17 p. 15 et bilan p. 16 | Ex. 2–5 p. 14 (bilan) | Réutiliser les questions, les groupes nom-verbe de l’échange et les raisons avec `weil`. |

Les huit illustrations de partie produites avec ImageGen utilisent des objets de voyage aux proportions réalistes, une palette bleu nuit, brique et laiton et un fond transparent. Les objets sont une trousse de souvenirs, un appareil photo, une carte pliée, un sac d’échange, deux étiquettes liées, un roman, un détail de vélo et un jeu de parcours. Deux planches originales servent d’indices. La première présente un coquillage, un panier de champignons, des lunettes de natation et un livre ouvert. La seconde montre une valise rouge près d’un banc sur un quai. Les deux planches ont un équivalent textuel. Les fichiers sont dans `public/assets/exercices/10h-k1/`.

## 10H K2 · Fit und sportlich!

Le Kursbuch couvre le chapitre aux p. 17–26 et l’Arbeitsbuch aux p. 15–22. Le Wortschatzheft `Voc 10H.pdf` donne le vocabulaire et les phrases-types aux p. 11–15, puis les exercices aux p. 16–17. Les profils, le sondage et les résultats sportifs du parcours sont fictifs.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| So viele Sportarten! | Ex. 1 p. 17 | Ex. 1 p. 15 | Associer un sport à son verbe, préciser si on le pratique seul ou en équipe et donner un avis. |
| Mein Sport als Rätsel | Ex. 2 p. 18 | Ex. 2 p. 15 et ex. 4 p. 22 (bilan) | S’appuyer sur les mots transparents, puis vérifier la discipline grâce au lieu, au matériel et aux joueurs. |
| Ein Sportinterview | Ex. 3–4 p. 19 | Ex. 3 p. 16 et ex. 4–6 p. 17 | Distinguer les questions sur le lieu, la fréquence, le matériel et la raison. Reconstruire une réponse à partir de notes. |
| Sport, warum eigentlich? | Ex. 5–6 p. 20 | Ex. 7–9 p. 18 | Lire un sondage, employer les ordinaux pour les rangs et les dates et formuler les raisons de faire du sport ou de s’en passer. |
| Welcher Sporttyp bist du? | Ex. 7 p. 21 | Ex. 10–11 p. 19 | Faire correspondre un conseil aux habitudes et aux contraintes d’une personne en repérant les mots de fréquence et de préférence. |
| Grösser, schneller, besser | Ex. 8 p. 22 et ex. 9–10 p. 23 | Ex. 12–13 p. 20 et ex. 15 p. 21 | Utiliser `so … wie`, `-er + als` et le superlatif à partir de temps, de distances et de masses. |
| Absolute Spitze | Ex. 11–12 p. 24 | Ex. 14–16 p. 21 | Vérifier les résultats d’une brève et distinguer les formes irrégulières de `gut`, `viel` et `gern`. |
| Wir stellen eine Sportart vor | Ex. 13 p. 25 et bilan p. 26 | Ex. 1 p. 22 (bilan) | Retrouver les phrases-types d’une présentation de sport, de l’annonce avec `vorstellen` à la raison avec `weil`. |

Les huit illustrations de partie produites avec ImageGen sont des objets de sport en WebP transparent dans les tons bleu nuit, brique et or. Une planche distincte réunit les quatre équipements utilisés dans l’exercice de déduction. Chaque case possède un équivalent textuel. Les fichiers sont dans `public/assets/exercices/10h-k2/`.

## 10H K3 · Wie geht’s denn so?

Le Kursbuch couvre le chapitre aux p. 27–36 et l’Arbeitsbuch aux p. 23–30. Le Wortschatzheft `Voc 10H.pdf` donne le vocabulaire, les phrases-types et les stratégies aux p. 18–21, puis les exercices aux p. 22–23. Les conversations, le scénario de la cour et le récit du concert ont été écrits pour ce parcours.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Bilder und Emotionen | Ex. 1–2 p. 27 | Ex. 1–2 p. 23 | Croiser les indices des scènes et des réactions. Distinguer le sentiment et ce qui le provoque. |
| Na, wie geht’s? | Ex. 3–5 p. 28 | Ex. 3 p. 23, ex. 4–5 p. 24 et ex. 6 p. 25 | Adapter `Wie geht es …?` à l’interlocuteur et dire comment on va ou pourquoi. |
| Was stört dich? Was magst du? | Ex. 6–7 p. 29 | Ex. 7–8 p. 25 et ex. 9 p. 26 | Placer le verbe à la fin du groupe avec `wenn` et ordonner la phrase principale quand ce groupe arrive en premier. |
| Streit auf dem Schulhof | Ex. 8 p. 30 | Ex. 10–11 p. 26–27 (lexique et verbes de la scène) | Reconstituer le décor, les actions et la cause d’un malentendu dans un scénario original. |
| Ich freue mich, du ärgerst dich | Ex. 9–11 p. 31 | Ex. 10–11 p. 26–27 | Choisir le pronom réflexif selon le sujet et l’employer au présent, au parfait et avec un modal. |
| Tut mir leid! Stimmt nicht! | Ex. 12–13 p. 32 | Ex. 12–13 p. 27 et ex. 3 p. 30 (bilan) | S’appuyer sur les faits pour s’excuser, donner une explication ou contredire une affirmation. |
| Ich soll, aber ich will nicht! | Ex. 14 p. 33 | Ex. 14 p. 27 et ex. 15–16 p. 28 | Rapporter une demande avec `sollen`, adapter les pronoms et distinguer les autres modaux repris dans le cahier. |
| So geht es mir! | Ex. 15 p. 34, ex. 16–17 p. 35 et bilan p. 36 | Ex. 17–19 p. 29 | Distinguer l’expression visible, le sentiment exprimé et ce qui aide, puis réemployer `wenn` et `sollen`. |

Les huit illustrations de partie produites avec ImageGen sont des objets détourés en WebP dans les tons bleu nuit, brique et or. La planche du premier exercice présente quatre scènes originales où les expressions et les gestes servent d’indices. Son texte alternatif décrit les quatre cases. Les fichiers sont dans `public/assets/exercices/10h-k3/`.

## 10H K4 · Kaufen, verkaufen, leihen

Le Kursbuch couvre le chapitre aux p. 37–46 et l’Arbeitsbuch aux p. 31–38. Le Wortschatzheft `Voc 10H.pdf` donne le lexique et les phrases-types aux p. 24–27, puis les exercices aux p. 28–29. Les activités reprennent la stratégie de reconnaissance du type de texte et la réutilisation de phrases modèles.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Eine Einladung zur Modeschau | Ex. 1 p. 37 et ex. 2 p. 38 | Ex. 1–2 p. 31 | Repérer l’événement, le moment, le lieu et le bénéficiaire d’une invitation. Distinguer achat, vente, prêt et échange. |
| Wer trägt was? | Ex. 3 p. 38 et ex. 4–6 p. 39 | Ex. 3–4 p. 32, ex. 5–6 p. 33 et ex. 7 p. 34 | Identifier un vêtement illustré et accorder l’adjectif au nominatif ou à l’accusatif après `ein`, `mein` ou `kein`. |
| Wo finde ich das? | Ex. 7–8 p. 40 | Ex. 8 p. 34–35 | Associer un produit à un magasin et poser les questions utiles sur le lieu, le prix ou la couleur. |
| Passt mir das? | Ex. 9–10 p. 41 | Ex. 9 p. 35 | Suivre l’échange de la recherche au paiement. Distinguer `passen` et `stehen` et reprendre le vêtement avec un pronom. |
| Meine Lieblingsklamotten | Ex. 11–12 p. 42 | Ex. 10–11 p. 36 | Employer les adjectifs au pluriel sans article ou après `meine` et `keine`. |
| Erlaubt ist, was gefällt? | Ex. 13–15 p. 43 | Ex. 12 p. 37 | Attribuer un avis et le rapporter avec `dass`, en comparant la place du verbe avec `weil` et `wenn`. |
| Eine lange Reise | Ex. 16–17 p. 44 | Ex. 12 p. 37, lien thématique sur la production | Suivre les étapes de fabrication d’un vêtement fictif et comprendre une option de réutilisation. |
| Hinter den Kulissen | Ex. 18–19 p. 45 | Ex. 1 et 4 p. 38 du bilan | Adapter des phrases modèles pour annoncer, commenter et raconter un défilé. |

Les huit illustrations de partie et la planche de six vêtements ont été générées avec ImageGen et optimisées en WebP transparent dans `public/assets/exercices/10h-k4/`. Elles reprennent une esthétique de revue, avec un grain de papier, des traits de graphite et des couleurs sourdes. La disposition et les couleurs de la planche correspondent aux questions sur les vêtements et les accords.

## 10H K5 · Schmeckt’s?

Le Kursbuch couvre le chapitre aux p. 53–62 et l’Arbeitsbuch aux p. 45–52. Le Wortschatzheft `Voc 10H.pdf` donne le lexique et les phrases-types aux p. 30–34, les conseils pour l’affiche à la p. 34 et les exercices aux p. 35–36.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Was liegt auf dem Buffet? | Ex. 1–2 p. 53 | Ex. 1 p. 45 | Reconnaître les produits de la planche, les classer et déduire leur goût d’un indice. |
| Das schmeckt mir! | Ex. 3 p. 54 | Ex. 2 p. 46 | Distinguer `ich mag` de `mir schmeckt/schmecken` et exprimer un refus ou une préférence. |
| Bei wem und mit wem? | Ex. 4 p. 54–55 et ex. 5 p. 55 | Ex. 3–4 p. 46, ex. 5–7 p. 47 et ex. 8 p. 48 | Repérer le datif, choisir le possessif et accorder sa terminaison avec le nom. |
| Ist das gesund? | Ex. 6–7 p. 56 | Ex. 9 p. 48 | Comparer des portions sur un critère précis et lire les fréquences d’une légende. |
| Mittagspause in der Schule | Ex. 8 p. 57 | Ex. 9 p. 48 et ex. 13 p. 50 | Rapporter un avis avec `dass`, l’appuyer avec `weil` et y répondre poliment. |
| Das nehme ich! | Ex. 9 p. 57 | Ex. 10 p. 48 et ex. 11 p. 49 | Comparer les produits de l’étal et accorder l’adjectif après l’article défini. |
| Was gibt es zum Frühstück? | Ex. 10 p. 58 | Ex. 12 p. 49 et ex. 13 p. 50 | Croiser quatre témoignages et réutiliser `bei uns gibt es` et `zum Frühstück`. |
| Apfelpfannkuchen für alle | Ex. 11–12 p. 59 | Ex. 14 p. 50 et ex. 15 p. 51 | Vérifier les quantités, interpréter une condition et employer les verbes de la recette. |
| Essen mit Tradition | Ex. 13 p. 60 | Ex. 16–17 p. 51 | Associer une fête à un plat et comprendre des mots régionaux en s’appuyant sur le contexte. |
| Kann man das Plakat gut lesen? | Ex. 14 p. 61 | Ex. 3 et 5 p. 52 (réinvestissement) | Relire le brouillon d’une affiche selon son thème, sa lisibilité et l’ordre des rubriques. |

Les dix illustrations et les deux planches d’exercice ont été générées avec ImageGen et optimisées en WebP transparent dans `public/assets/exercices/10h-k5/`. Les planches du buffet et de l’étal permettent d’identifier les produits et de justifier les choix. Le bloc sur l’affiche applique les conseils du Kursbuch et du Wortschatzheft. Les exercices 3 et 5 du bilan de l’Arbeitsbuch servent de référence pour la réutilisation des habitudes et le classement des idées.

## 10H K6 · Lies mal wieder!

Le Kursbuch couvre le chapitre aux p. 63–72 et l’Arbeitsbuch aux p. 53–60. Le Wortschatzheft `Voc 10H.pdf` présente le lexique et les phrases-types aux p. 37–40, puis les exercices aux p. 41–42. Une enquête originale au musée permet d’appliquer les stratégies avant, pendant et après la lecture.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Was liest du gern? | Ex. 1–2 p. 63 | Ex. 1–2 p. 53 et ex. 3 p. 54 | Croiser couverture et résumé, reconnaître les genres et présenter un livre. |
| Wo und warum lesen wir? | Ex. 3 p. 64 et ex. 4 p. 64–65 | Ex. 4 p. 54 et ex. 5 p. 54–55 | Repérer le texte, le lieu et la raison, puis interpréter les résultats d’un sondage. |
| Welcher Film? Welches Buch? | Ex. 5–6 p. 65 | Ex. 6–7 p. 55 | Choisir la forme de `welch-` selon le genre, le nombre et le rôle dans la question. |
| Die leere Vitrine | Ex. 7–8 p. 66 et ex. 9–10 p. 67 | Ex. 8 p. 56 | Faire une première supposition à partir de l’image et du titre, puis relever les faits paragraphe par paragraphe. |
| Stimmt der Verdacht? | Ex. 11–13 p. 68 et ex. 14–15 p. 69 | Ex. 9 p. 56, ex. 10–11 p. 57 et ex. 12 p. 58 | Comparer les horaires et les témoignages, formuler une hypothèse et justifier sa conclusion. |
| Hab vor der Bibliothek gewartet | Ex. 16a p. 70 | Ex. 13 p. 58 | Identifier la personne qui écrit et expliciter le sujet ou la forme abrégée dans un chat. |
| Was war gestern los? | Ex. 16b–d p. 70–71 | Ex. 14 p. 58–59 et ex. 15–16 p. 59 | Choisir et conjuguer les cinq modaux au prétérit et réutiliser `war` et `hatte`. |
| Es tut mir leid | Ex. 17 p. 71 | Ex. 17 p. 59 | Compléter les formules d’excuses, la raison et une proposition dans deux situations. |

Les huit illustrations et les deux supports de lecture ont été générés avec ImageGen et optimisés en WebP transparent dans `public/assets/exercices/10h-k6/`. Les motifs des trois couvertures et la vitrine vide fournissent les indices visuels utilisés dans les exercices. Le défi phrases du chapitre reste accessible depuis l’en-tête.

## 10H K7 · Geld allein macht nicht glücklich

Le Kursbuch couvre le chapitre aux p. 73–82 et l’Arbeitsbuch aux p. 61–68. Le Wortschatzheft `Voc 10H.pdf` donne le lexique, les phrases-types et les stratégies aux p. 43–46, puis les exercices aux p. 47–48. Les budgets, les annonces, l’action solidaire et la scène du marché d’échange sont fictifs. Le récit de Hans reprend les étapes du conte avec un texte original pour la page.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Mein Taschengeld | Ex. 1–2 p. 73 | Ex. 1–2 p. 61 et ex. 3 p. 62 | Lire des budgets mensuels et distinguer l’argent reçu, dépensé, gagné et économisé. Dire si la somme suffit. |
| Wofür? Für wen? | Ex. 3–4 p. 74 | Ex. 4–5 p. 63 et ex. 6 p. 64 | Poser une question ouverte sur une dépense ou un destinataire et répondre avec `für` et l’accusatif. |
| Jugendlohn statt Taschengeld? | Ex. 5 p. 75 | Ex. 1 et 6 p. 68 (bilan) | Décomposer les mots composés, lire les règles d’un budget fictif et comprendre deux avis. |
| Was tun, wenn man Geld braucht? | Ex. 6–7 p. 76 et ex. 8 p. 77 | Ex. 7 p. 64 et ex. 8 p. 65 (activités) | Préparer les rubriques de compréhension et faire correspondre les annonces aux horaires et aux goûts des profils. |
| Ich jobbe, damit ich mehr Geld habe | Ex. 9 p. 77 | Ex. 8c–d p. 65 et ex. 4 p. 68 (bilan) | Exprimer un but avec `damit` et placer le verbe conjugué, avec ou sans modal. |
| Kinder helfen Kindern | Ex. 10 p. 78 et ex. 11–12 p. 79 | Ex. 9 p. 65 et ex. 10–11 p. 66 | Relier cause, conséquence et action, puis comprendre une répartition des tâches. |
| Hans im Glück | Ex. 13 p. 80 | Ex. 12 p. 67 (repères de conte) | Retrouver les étapes du conte, illustrées par une planche originale, et employer `tauschen gegen`. |
| Tauschen und teilen | Ex. 14–16 p. 81 et bilan p. 82 | Ex. 13–14 p. 67 et ex. 5 p. 68 (bilan) | Exprimer une opposition avec `trotzdem`, placer le verbe principal et réutiliser le lexique du partage et de l’échange. |

Les huit illustrations de partie produites avec ImageGen sont des objets en WebP transparent aux accents bleu nuit, brique et laiton. La planche de Hans présente six indices à reconnaître, du morceau d’or à la pierre à aiguiser. Les six cases sont également décrites dans le texte alternatif. Les fichiers sont dans `public/assets/exercices/10h-k7/`.

## 10H K8 · Talente gesucht

Le Kursbuch couvre le chapitre aux p. 83–92 et l’Arbeitsbuch aux p. 69–76. Le Wortschatzheft `Voc 10H.pdf` donne le lexique, les phrases-types et les conseils de présentation aux p. 49–53, puis les exercices aux p. 54–55. Les films, les profils, les auditions, l’invention et les notes du jury ont été créés pour le parcours.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Shows und Wettbewerbe | Ex. 1 p. 83 | Ex. 1 p. 69 | Associer un concours au talent qu’il demande et identifier le public, le jury et la personne qui présente. |
| Endlich ein Star | Ex. 2 p. 84 | Ex. 2–3 p. 70 et ex. 4 p. 71 | Lire deux parcours et conjuguer `werden` pour exprimer un métier, un âge et un changement d’état. |
| Alles nur Show? | Ex. 3 p. 85 | Ex. 5 p. 71 | Distinguer des avantages et des inconvénients et appuyer un avis sur les faits d’un débat fictif. |
| Vor der Jury | Ex. 4 p. 85 | Ex. 6 p. 71, ex. 7 p. 72 et ex. 3 p. 76 (bilan) | Identifier les candidats grâce à leurs vêtements et accorder les adjectifs au datif. |
| Filme und Talente | Ex. 5 p. 86 et ex. 6 p. 87 | Ex. 8 p. 72 | Relever le genre, le lieu et le talent du personnage, puis distinguer l’obstacle et le dénouement. |
| Junge Forschende zeigen Talent | Ex. 7–8 p. 88 | Ex. 9 p. 72 et ex. 10–11 p. 73 | Comprendre une invention et rapporter des questions avec le mot interrogatif d’origine ou avec `ob`. |
| Ballakrobatik | Ex. 9 p. 89 | Ex. 12–13 p. 74 | Nommer les parties du corps et écrire la position du ballon avec `auf` ou le moyen avec `mit`. |
| Die Talentshow – wer macht mit? | Ex. 10 p. 90, ex. 11 p. 91 et bilan p. 92 | Ex. 14 p. 74–75, ex. 15–16 p. 75 et ex. 1 p. 76 (bilan) | Utiliser les mots du profil et les critères de présentation pour justifier un retour et formuler un conseil précis. |

Les huit illustrations de partie produites avec ImageGen sont des objets détourés en WebP aux accents bleu nuit, brique et laiton. Une première planche montre les vêtements des trois candidats. La seconde situe le ballon sur la tête, la main, le pied et l’avant-bras. Les deux planches ont un équivalent textuel. Les fichiers sont dans `public/assets/exercices/10h-k8/`.

## 11H K1 · Meine Stärken, meine Schwächen

Le Kursbuch et l’Arbeitsbuch couvrent le chapitre aux p. 7–14. Le Wortschatzheft `Voc 11H.pdf` donne le lexique, les phrases-types et les stratégies aux p. 4–9, puis les exercices aux p. 10–11. Le sondage, les témoignages, le forum et les projets d’affiches ont été créés pour ce parcours.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Eigenschaften, Stärken und Schwächen | Ex. 1 p. 7 et ex. 3 p. 8 | Ex. 1 p. 7 et ex. 1 p. 14 (bilan) | Associer un comportement à une qualité et utiliser `ich bin`, `ich kann` et `ich habe`. |
| Das ist mein Vorbild! | Ex. 2 p. 8 | Ex. 2 p. 8 | Prendre des notes par rubriques, distinguer formation, métier et lieu de naissance, puis justifier l’admiration. |
| Ist das der Sänger, den du magst? | Ex. 4 p. 9 | Ex. 3–4 p. 9 et ex. 2 p. 14 (bilan) | Relier des informations avec une relative au nominatif ou à l’accusatif et placer le verbe conjugué. |
| Was mir wichtig ist | Ex. 5 p. 10 | Ex. 5 p. 10 | Lire un classement fictif, relier adjectifs et noms de valeurs et formuler des comparaisons. |
| Ziele erreichen | Ex. 6–7 p. 11 | Ex. 6 p. 10, ex. 7 p. 11 et ex. 3 p. 14 (bilan) | Distinguer un objectif et une stratégie et placer `zu` avec les verbes simples ou séparables du chapitre. |
| Unsere Sprachen | Ex. 8 p. 12 | Ex. 8–9 p. 12 | Relier les langues d’un portrait à des situations et à des usages. Reconnaître les deux langues d’un message. |
| Warum lernen wir Sprachen? | Ex. 9 p. 13 | Ex. 10 p. 13 et ex. 4b p. 14 (bilan) | Comprendre des motivations et énoncer une conséquence avec `deshalb` ou `deswegen`. |
| Werbung für eine Sprache | Ex. 10 p. 13 et bilan p. 14 | Ex. 10 p. 13 et ex. 4 p. 14 (bilan) | Retrouver le public et les avantages d’une affiche, puis compléter ses arguments et ses phrases d’entraînement. |

Pour les illustrations 11H, le chapitre prend pour référence les affiches sérigraphiées. Les visuels utilisent des aplats en bleu outremer, corail, jaune et ivoire, une trame d’encre et des contours découpés. Les huit illustrations de partie créées avec ImageGen sont en WebP transparent. La première planche montre la collaboration, l’aide et l’endurance. La seconde relie quatre scènes aux usages du portrait plurilingue. Les deux planches ont un équivalent textuel. Les fichiers sont dans `public/assets/exercices/11h-k1/`.

## 11H K2 · Wir und die Medien

Le Kursbuch et l’Arbeitsbuch couvrent le chapitre aux p. 15–22. Le Wortschatzheft `Voc 11H.pdf` présente le lexique et les expressions aux p. 12–16 et propose des exercices aux p. 17–18. Le récit du trajet, les situations en ligne et les avis sur l’école ont été rédigés pour ce parcours.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Medien früher und heute | Ex. 1 p. 15 | Ex. 1 p. 15 | Relier un média à son usage, puis situer des habitudes dans le temps. |
| Mein Smartphone und ich | Ex. 2–3 p. 16 | Ex. 2 p. 16 et ex. 2 p. 22 | Décrire une fonction, un but ou une raison avec `kann`, `damit`, `weil` et `hilft mir … zu`. |
| Eine Handygeschichte | Ex. 4–5 p. 17 et bilan p. 22 | Ex. 3 p. 17 et ex. 5 p. 22 | Comprendre la chronologie et retrouver les infinitifs des verbes au prétérit grâce au contexte. |
| Spuren und Ärger im Netz | Ex. 6–7 p. 18 et ex. 8a–d p. 19 | Ex. 4–5 p. 18 | Dire avec qui on partage une photo et choisir comment réagir à des commentaires ou vérifier une information. |
| Statt … zu … | Ex. 8e–f p. 19 et bilan p. 22 | Ex. 6 p. 19 | Placer `zu` avec un verbe simple ou séparable, puis ordonner le verbe et le sujet après le groupe initial. |
| Was soll ich jetzt machen? | Ex. 9 p. 20 | Ex. 7 p. 19, ex. 8 p. 20 et ex. 3 p. 22 | Identifier le matériel, demander une démonstration et donner un conseil. |
| Das meldet der Computer | Ex. 10 p. 20 et bilan p. 22 | Ex. 9 p. 20 et ex. 4 p. 22 | Employer `wird` ou `werden`, former le participe passé et identifier le sujet du message. Le rappel renvoie à la fiche [Le passif au présent](../../src/content/theorie/syntaxe/le-passif.md). |
| Wie lernen wir in Zukunft? | Ex. 11 p. 21 et bilan p. 22 | Ex. 10 p. 21 | Repérer le point de vue et compléter un argument concret sur l’apprentissage en ligne. |

Les huit illustrations transparentes et les deux planches ont été générées avec ImageGen dans le style sérigraphié des 11H. Les positions des objets des planches et leur description textuelle correspondent aux phrases à trous. Les dix fichiers WebP sont dans `public/assets/exercices/11h-k2/`.

## 11H K3 · Für die Umwelt

Le Kursbuch et l’Arbeitsbuch couvrent le chapitre aux p. 23–30. Le Wortschatzheft `Voc 11H.pdf` fournit le lexique et les expressions aux p. 19–23, puis les exercices aux p. 24–25. Les titres d’actualité, le projet d’école, les annonces, les données de trajet et le journal ont été créés pour ce parcours.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Umwelt in den Schlagzeilen | Ex. 1 p. 23 | Ex. 1 p. 23 | Relier un titre à une scène et comprendre des mots composés comme `Windenergie`. |
| Der Klimawandel und seine Folgen | Ex. 2 p. 24 et bilan p. 30 | Ex. 2–3 p. 24 et ex. 5c p. 25 | Repérer causes et conséquences, puis former le génitif avec `des` ou `der` et la terminaison du nom. |
| Was können wir im Alltag tun? | Ex. 3–4 p. 25 | Ex. 4 p. 25 et ex. 1 p. 30 | Proposer un geste et expliquer son effet avec `wenn`, `dass` ou `versuchen … zu`. |
| Ein Schulprojekt gegen Müll | Ex. 5 p. 26 | Ex. 6a p. 26, ex. 8 p. 27 et ex. 5 p. 30 | Retrouver les étapes d’un projet, choisir les verbes du tri et comparer deux pesées. |
| Wozu machen wir das? | Ex. 6 p. 26 et bilan p. 30 | Ex. 6b–7 p. 26 et ex. 2 p. 30 | Formuler un but avec `um … zu`, notamment avec les verbes séparables. |
| Wie findest du diese Aktion? | Ex. 7 p. 27 | Ex. 9–10 p. 28 et ex. 3 p. 30 | Lire une annonce, justifier un avis et comparer trois options de déplacement. |
| Aus Alt mach Neu | Ex. 8 p. 28 et bilan p. 30 | Ex. 11 p. 29 et ex. 4 p. 30 | Nommer un objet de départ avec `aus` et le datif, puis décrire ce qu’on peut en faire. |
| Unser Umwelttagebuch | Ex. 9 p. 29 et bilan p. 30 | Ex. 12 p. 29 | Relever des gestes dans un journal fictif, commenter une action et formuler un objectif. |

Huit illustrations de partie et deux planches créées pour les exercices reprennent le style sérigraphié des 11H. Les planches montrent quatre scènes d’actualité et quatre transformations d’objets. Leurs descriptions textuelles donnent les mêmes indices. Les images WebP sont dans `public/assets/exercices/11h-k3/`.

## 11H K4 · Ich, du, wir

Le Kursbuch et l’Arbeitsbuch couvrent le chapitre aux p. 31–38. Le Wortschatzheft `Voc 11H.pdf` rassemble le lexique et les expressions aux p. 26–30, puis les exercices aux p. 31–32. Les scènes, les messages et les portraits du parcours sont fictifs et ont été rédigés pour la page.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Schau dir das an! | Ex. 1 p. 31 | Ex. 1–2 p. 31 et ex. 6 p. 38 | Décrire des détails visibles sur quatre portraits et reconnaître un commentaire subjectif. |
| Was glaubst du? | Ex. 2a–b p. 32 et bilan p. 38 | Ex. 3 p. 32 et ex. 1 p. 38 | Formuler une supposition avec `vielleicht` ou `dass`, expliquer avec `weil` et vérifier une impression grâce à un indice. |
| Wie meinst du das genau? | Ex. 2c p. 32 et bilan p. 38 | Ex. 4 p. 33 et ex. 2 p. 38 | Rapporter une expérience et poser une question pour préciser ou vérifier un détail. |
| Seitdem wir offen reden | Ex. 3 p. 33 et bilan p. 38 | Ex. 5 p. 33, ex. 6 p. 34 et ex. 4 p. 38 | Lire les changements dans un projet d’école et construire des phrases avec `seit(dem)`. |
| Wer hört wem zu? | Ex. 4 p. 34 et ex. 6a p. 35 | Ex. 7 p. 34 | Suivre les voix d’une scène originale de répétition et reconnaître le vocabulaire des réactions et de la musique. |
| Wir haben dieselben Interessen | Ex. 5 p. 35 et bilan p. 38 | Ex. 8 p. 35 et ex. 3 p. 38 | Comparer des profils et choisir les formes de `derselbe` au nominatif et à l’accusatif. |
| Gefällt mir! Was meinst du? | Ex. 7a–e p. 36 et bilan p. 38 | Ex. 9 p. 36 et ex. 5 p. 38 | Comprendre des avis, employer `gefällt/gefallen` et compléter un conseil qui répond à la situation. |
| Das lasse ich machen | Ex. 7 p. 36 et bilan p. 38 | Ex. 10 p. 36 | Dire qu’on confie une action à quelqu’un avec `lassen + infinitif`, conjuguer `lassen` et employer `mir/dir/sich` dans les exemples. |
| Wir sind verschieden | Ex. 8 p. 37 | Ex. 11 p. 37 | Retrouver langues, intérêts, modèles et métiers souhaités dans deux portraits. |

Les neuf illustrations transparentes et les deux planches ont été créées dans le style sérigraphié des 11H. Les planches montrent quatre portraits et deux moments d’une scène. Les descriptions textuelles donnent les mêmes indices que les images. Les WebP sont dans `public/assets/exercices/11h-k4/`.

## 11H K5 · Ich wünsche mir …

Kursbuch et Arbeitsbuch p. 45–52, Wortschatzheft p. 33–36 et entraînement p. 37–38. La planche des rêves, les témoignages, l’enquête et le projet de concert sont originaux.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Wovon träumst du? | ex. 1 p. 45 | ex. 1 p. 45 | Tu exprimes le même souhait avec sich wünschen et träumen von. |
| Was für eine Überraschung! | ex. 2 p. 46 | ex. 2–3 p. 46 et ex. 1 p. 52 | Tu repères dans un témoignage qui a offert quoi et comment la personne a réagi. |
| Wem schenkst du was? | ex. 3 p. 47 | ex. 4–5 p. 47 | Tu remplaces le cadeau ou la personne par un pronom et tu adaptes leur ordre. |
| Online oder im Laden? | ex. 4 p. 48 et ex. 5 p. 48–49 | ex. 6 et 7a–b p. 48 | Tu repères ce qui attire chaque personne dans les achats en ligne et ce qui la fait hésiter. |
| Warum kaufst du das? | ex. 6 p. 49 | ex. 7c–d et 8 p. 49 | Tu relies un achat à sa raison avec weil ou à un obstacle qui n’empêche pas l’achat avec obwohl. |
| Weniger Platz, mehr Zeit? | ex. 7 p. 50 | ex. 9 p. 50 | Tu repères ce que les habitants d’une petite maison décident de garder et tu dis à quoi ils renoncent. |
| So würde ich gern leben | ex. 8 p. 50 | ex. 10 p. 50 et ex. 3 p. 52 | Tu exprimes ce que tu aimerais avoir, où tu aimerais être et ce que tu aimerais faire. |
| Was wäre, wenn …? | ex. 9–10 p. 51 | ex. 11–12 p. 51 et ex. 4 p. 52 | Tu construis une hypothèse avec wenn et tu en déduis une conséquence au Konjunktiv II. |

## 11H K6 · Wir tun was!

Kursbuch et Arbeitsbuch p. 53–60, Wortschatzheft p. 39–42 et entraînement p. 43–44. Les actions illustrées, le sondage, les témoignages et la pétition pour une piste cyclable sont fictifs.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Dafür machen wir uns stark! | ex. 1 p. 53 | ex. 1 p. 53 et ex. 2 p. 54 | Tu identifies une action bénévole et tu précises qui fait quoi, pour qui et à quelle fréquence. |
| Wer hilft wem? | ex. 2 p. 54 | ex. 3 p. 54 et ex. 4 p. 55 | Tu identifies qui aide qui et tu sais quand ajouter un -n ou un -en au nom de la personne. |
| Wo engagieren sich Jugendliche? | ex. 3 p. 55 | ex. 5 p. 56 | Tu compares les chiffres d’un sondage et tu décris combien de jeunes s’engagent dans chaque domaine. |
| Wer hilft bei Problemen? | ex. 4 p. 56 | ex. 6–7 p. 57 | Tu expliques comment une déléguée défend les intérêts de sa classe et comment un médiateur aide deux élèves à s’entendre. |
| Lass uns darüber reden! | ex. 5 p. 57 et bilan p. 60 | ex. 8 p. 58 et ex. 2 p. 60 | Tu dis ce qui te dérange, tu réponds à un reproche et tu proposes une solution à une ou plusieurs personnes. |
| Genau dieses Projekt! | ex. 5a–b p. 57 et bilan p. 60 | ex. 9 p. 58 | Tu choisis la bonne forme de dies- pour préciser de quel objet ou de quelle action tu parles. |
| Ein Radweg zur Schule! | ex. 6a–b p. 58 et ex. 7–8 p. 59 | ex. 10a et 10e p. 59 et ex. 3 p. 60 | Tu repères ce que demandent les élèves, tu expliques pourquoi et tu reconnais les arguments pour ou contre leur projet. |
| Warten, träumen, sich engagieren | ex. 6c–d p. 58 | ex. 10b–d p. 59 | Tu retrouves la préposition qui va avec le verbe et tu mets le groupe nominal au bon cas. |

## 11H K7 · So war es – so ist es jetzt

Kursbuch et Arbeitsbuch p. 61–68, Wortschatzheft p. 45–48 et entraînement p. 49–50. La légende de Tell est étudiée comme un récit. Le lexique et les questions sur les héros de l’Arbeitsbuch sont repris dans les deux derniers blocs. Les repères sur la fondation du comité et le prix partagé par Dunant sont vérifiés dans l’[historique du CICR](https://www.icrc.org/fr/document/fondation-et-premieres-annees-du-cicr-1863-1914). L’Escape Game Berliner Mauer reste accessible après le parcours.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Was hat sich verändert? | ex. 1 p. 61 | ex. 1 p. 61 | Tu repères des détails sur deux images et tu décris ce qui a changé en utilisant früher et heute. |
| Was hat sich verändert? | ex. 2–3 p. 62 | ex. 2 p. 61 et ex. 3–4 p. 62 | Tu utilises les formes courantes du prétérit pour raconter ce qui a changé dans tes goûts, tes rêves ou tes habitudes. |
| Als ich zehn war … | ex. 4 p. 63 | ex. 5–6 p. 63 | Tu relies un événement à un âge ou à un moment du passé en plaçant les deux verbes conjugués de part et d’autre de la virgule. |
| Meine erste Konzertkarte | ex. 5 p. 63 | ex. 5–6 p. 63 | Tu expliques qui a offert un objet, à quelle occasion et pourquoi il compte encore aujourd’hui. |
| Vom geteilten Deutschland zur Einheit | ex. 6 p. 64 | ex. 7–8 p. 64 et ex. 9–10 p. 65 | Tu retrouves les grandes étapes de l’histoire allemande de 1945 à 1990 et tu reconnais les mots d’une même famille. |
| Wann war das? | ex. 6d–e p. 64 et bilan p. 68 | ex. 11 p. 65 et ex. 3 p. 68 | Tu adaptes la terminaison du jour à la phrase et tu écris les années en lettres. |
| Berlin früher und heute | ex. 7–8 p. 65 et bilan p. 68 | ex. 12–13 p. 66 et ex. 4 p. 68 | Tu annonces les étapes d’un exposé, tu commentes une image et tu donnes un conseil précis à un camarade. |
| Wilhelm Tell und der Hut | ex. 9 p. 66–67 | ex. 14c p. 67 (qualités d’un héros) | Tu relies les actions de la légende grâce aux personnages, aux verbes et aux mots qui marquent leur ordre. |
| Wer war Henry Dunant? | ex. 10 p. 67 | ex. 14 p. 67 | Tu utilises des dates et des mots-clés pour reconstituer les étapes de la vie d’Henry Dunant. |

## 11H K8 · Wie geht’s weiter?

Kursbuch et Arbeitsbuch p. 69–76, Wortschatzheft p. 51–53 et entraînement p. 54–55. Les annonces, le blog du camp de cinéma et la bande dessinée sur la journée de Lea sont originaux.

| Bloc | Kursbuch | Arbeitsbuch | Ce que l’exercice fait travailler |
| --- | --- | --- | --- |
| Nach der Schule | ex. 1 p. 69 | ex. 1 p. 69 et ex. 1 p. 76 | Tu distingues stage, emploi de vacances et formation, puis tu exprimes une intention ou un espoir. |
| Woran oder an wen? | ex. 2 p. 70 | ex. 2–3 p. 70 | Tu demandes de quoi ou de qui on parle en gardant la préposition du verbe. |
| Unser Souvenirbuch | ex. 2c p. 70 et ex. 3–4 p. 71 | ex. 2c–d p. 70 | Tu reprends un évènement ou une personne sans répéter son nom et tu précises ce que les élèves ont appris. |
| Welches Angebot passt zu mir? | ex. 5 p. 72 | ex. 4 p. 71 et ex. 5 p. 72 | Tu choisis un séjour qui répond à tes besoins et tu demandes les renseignements qui te manquent. |
| Entweder … oder … | ex. 5 p. 72 | ex. 6 p. 72 | Tu présentes deux possibilités avec entweder … oder … et tu évites de répéter les mots communs aux deux choix. |
| Ein Tag im Filmcamp | ex. 6 p. 73 | ex. 7 p. 73 | Tu retrouves le programme du camp dans un blog et tu utilises une relative pour préciser qui fait quoi. |
| Meine Traumreise | ex. 6c et 7 p. 73 et bilan p. 76 | ex. 8 p. 73 et ex. 2 p. 76 | Tu utilises une préposition suivie d’un pronom relatif pour préciser où tu vas, où tu séjournes et avec qui tu voyages. |
| Wie werden wir leben? | ex. 8a p. 74 et bilan p. 76 | ex. 9a et 9d p. 74 | Tu annonces ce qui arrivera en utilisant le présent avec un repère de temps ou le futur avec werden. |
| Ein Montag im Jahr 2045 | ex. 8b–d p. 74 et ex. 9 p. 75 | ex. 9b–c p. 74, ex. 10 p. 75 et ex. 3 p. 76 | Tu décris la journée de Lea en 2045 et tu réagis à des prévisions en exprimant ton accord, ton incertitude ou ton désaccord. |

## Suivi

| Chapitre | État |
| --- | --- |
| 9H K1 | Sept blocs. Rappels enrichis, plan de l’école ajouté et 64 phrases intégrées au carrousel. |
| 9H K2 | Cinq blocs. Rappels et exercices enrichis sur les structures de phrase et les stratégies de lecture. 53 phrases. |
| 9H K3 | Six blocs reconstruits à partir des trois supports. 64 phrases. |
| 9H K4 | Sept blocs reconstruits à partir des trois supports. 72 phrases. |
| 9H K5 | Sept blocs reconstruits à partir des trois supports. 73 phrases. |
| 9H K6 | Huit blocs reconstruits à partir des trois supports. 90 phrases. |
| 9H K7 | Huit blocs reconstruits à partir des trois supports. 90 phrases. |
| 9H K8 | Huit blocs reconstruits à partir des trois supports. 95 phrases. |
| 10H K1 | Huit blocs reconstruits à partir des trois supports. 94 phrases. |
| 10H K2 | Huit blocs reconstruits à partir des trois supports. 96 phrases. |
| 10H K3 | Huit blocs reconstruits à partir des trois supports. 96 phrases. |
| 10H K4 | Huit blocs reconstruits à partir des trois supports. 85 phrases. |
| 10H K5 | Dix blocs reconstruits à partir des trois supports. 106 phrases. |
| 10H K6 | Huit blocs reconstruits à partir des trois supports. 90 phrases. |
| 10H K7 | Huit blocs reconstruits à partir des trois supports. 96 phrases. |
| 10H K8 | Huit blocs reconstruits à partir des trois supports. 96 phrases. |
| 11H K1 | Huit blocs reconstruits à partir des trois supports. 96 phrases. |
| 11H K2 | Huit blocs reconstruits à partir des trois supports. 96 phrases. |
| 11H K3 | Huit blocs construits à partir des trois supports. 96 phrases. |
| 11H K4 | Neuf blocs construits à partir des trois supports. 100 phrases. |
| 11H K5 | Huit blocs construits à partir des trois supports. 96 phrases. |
| 11H K6 | Huit blocs construits à partir des trois supports. 96 phrases. |
| 11H K7 | Neuf blocs construits à partir des trois supports. 108 phrases. |
| 11H K8 | Neuf blocs construits à partir des trois supports. 108 phrases. |

## Message à réutiliser

> Reconstruis la page d’exercices de **[année, chapitre]** selon `docs/genial-klick/plan-exercices.md`. Consulte les trois supports, crée les blocs et leurs illustrations, puis vérifie le carrousel et la cohérence entre les rappels, les supports et les réponses. Renseigne les références et le suivi du chapitre.
