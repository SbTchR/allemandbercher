import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/10h-k7';

export const chapterTenSevenPractice: ChapterPart[] = [
  {
    id: 'taschengeld',
    menuLabel: 'Budget',
    titleDe: 'Mein Taschengeld',
    titleFr: 'Parler de son argent de poche',
    image: `${illustrations}/taschengeld.webp`,
    kursbuch: 'ex. 1–2 p. 73',
    arbeitsbuch: 'ex. 1–2 p. 61 et ex. 3 p. 62',
    objective: 'Tu repères l’argent reçu, les dépenses et ce qui reste, puis tu dis si la somme suffit.',
    rule: {
      title: 'Distinguer l’argent reçu, dépensé et économisé',
      explanation: 'Dans un témoignage, relève le montant et la période. Bekommen indique ce qu’on reçoit, verdienen ce qu’on gagne en travaillant et ausgeben ce qu’on dépense. Quand on garde une partie de son argent pour plus tard, on utilise sparen.',
      examples: [
        { label: 'Le montant', rows: [
          { label: 'Recevoir', cells: ['Ich bekomme 40 Franken im Monat.'] },
          { label: 'Dépenser', cells: ['Ich', { text: 'gebe', label: 'verbe conjugué', tone: 'verb' }, '15 Franken für Bücher', { text: 'aus.', label: 'particule', tone: 'tail' }] },
          { label: 'Économiser', cells: ['Ich spare 25 Franken.'] },
        ] },
        { label: 'Est-ce suffisant ?', rows: [
          { label: 'Juste assez', cells: ['Das reicht gerade so.'] },
          { label: 'Plus rien après l’achat', cells: ['Ich bin pleite.'] },
          { label: 'Mon avis', cells: ['Ich finde, dass 20 Franken zu wenig', { text: 'sind.', label: 'verbe en fin de subordonnée', tone: 'verb' }] },
        ], note: 'Pour comparer deux budgets, vérifie que les montants couvrent la même durée.' },
      ],
      links: [
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
      ],
    },
    exercise: {
      title: 'Drei Jugendliche, drei Budgets',
      instruction: 'Lis les budgets du mois, puis complète les phrases.',
      context: [
        { label: 'Aylin', text: 'Ich bekomme 36 Franken im Monat. Für Getränke gebe ich 12 Franken aus, fürs Kino 14. Meine Eltern bezahlen die Schulsachen. Den Rest spare ich für ein Buch.' },
        { label: 'Eloi', text: 'Ich bekomme 30 Franken im Monat. Für mein Handy brauche ich 12 Franken. Die Konzertkarte kostet 18 Franken. Danach habe ich kein Geld mehr.' },
        { label: 'Noura', text: 'Ich bekomme 24 Franken im Monat. Das Trikot, das ich kaufen möchte, kostet 40 Franken. Diesen Monat gehe ich für meinen Nachbarn mit seinem Hund spazieren. Dafür zahlt er mir 16 Franken.' },
      ],
      items: [
        { cue: 'Quelle somme Aylin reçoit-elle par mois ? Écris le montant.', sentence: 'Aylin bekommt ___ Franken im Monat.', gaps: [
          { answer: '36', hint: 'La somme reçue est indiquée dans la première phrase d’Aylin.', variants: ['sechsunddreissig'] },
        ] },
        { cue: 'Qui reçoit le moins d’argent de poche par mois ? Compare les montants avant les petits boulots.', sentence: '___ bekommt am wenigsten Taschengeld.', gaps: [
          { answer: 'Noura', hint: 'Parmi 36, 30 et 24 francs, repère le montant le plus bas.' },
        ] },
        { cue: 'Qu’est-ce que les parents d’Aylin paient ? Reprends le nom du texte.', sentence: 'Aylins Eltern bezahlen die ___.', gaps: [
          { answer: 'Schulsachen', hint: 'Dans le message d’Aylin, cherche le complément du verbe bezahlen.' },
        ] },
        { cue: 'Aylin dépense 12 francs pour les boissons. Conjugue et sépare ausgeben.', sentence: 'Aylin ___ zwölf Franken für Getränke ___.', gaps: [
          { answer: 'gibt', hint: 'Avec er ou sie, geben devient gibt.' },
          { answer: 'aus', hint: 'La particule de ausgeben passe à la fin de la phrase.' },
        ] },
        { cue: 'Combien peut-elle mettre de côté pour son livre ? Déduis ses deux dépenses.', sentence: 'Aylin spart ___ Franken für ein Buch.', gaps: [
          { answer: '10', hint: 'Retranche 12 et 14 du total de 36 francs.', variants: ['zehn'] },
        ] },
        { cue: 'L’argent d’Eloi suffit tout juste pour son téléphone et son billet. Termine l’expression du rappel.', sentence: 'Sein Geld reicht ___.', gaps: [
          { answer: 'gerade so', hint: '12 et 18 francs font exactement 30. L’expression veut dire « tout juste ».', variants: ['gerade', 'genau'] },
        ] },
        { cue: 'Après le concert, Eloi n’a plus d’argent. Fais-lui dire « je suis fauché » avec l’adjectif du chapitre.', sentence: 'Nach dem Konzert bin ich ___.', gaps: [
          { answer: 'pleite', hint: 'Cherche le mot familier qui signifie « fauché ». Il commence par pl- et se termine par -e.' },
        ] },
        { cue: 'Noura estime que 24 francs, c’est trop peu pour le maillot. Complète son avis avec sein.', sentence: 'Ich finde, dass 24 Franken für das Trikot ___ ___.', gaps: [
          { answer: 'zu wenig', hint: 'Utilise l’expression « trop peu » avant le verbe.', variants: ['nicht genug'] },
          { answer: 'sind', hint: 'Dans la partie avec dass, le sujet est 24 Franken, au pluriel.' },
        ] },
        { cue: 'Quel verbe indique que Noura gagne les 16 francs grâce à son petit boulot ? Conjugue-le.', sentence: 'Noura ___ für den Spaziergang mit dem Hund 16 Franken.', gaps: [
          { answer: 'verdient', hint: 'Elle travaille pour cet argent. Le verbe qui signifie « gagner de l’argent » se termine ici en -t.' },
        ] },
        { cue: 'Après son petit boulot, Noura a assez pour le maillot. Complète avec « assez ».', sentence: 'Jetzt hat Noura ___ Geld für das Trikot.', gaps: [
          { answer: 'genug', hint: 'Elle a 24 + 16 francs. Le total couvre le prix.', variants: ['gerade genug'] },
        ] },
        { cue: 'Écris « par mois » avec pro dans la reformulation du budget d’Eloi.', sentence: 'Eloi bekommt 30 Franken ___.', gaps: [
          { answer: 'pro Monat', hint: 'Mets le nom de la période après pro.' },
        ] },
        { cue: 'Eloi aimerait avoir plus d’argent de poche. Termine sa demande.', sentence: 'Ich hätte gern ___ Taschengeld.', gaps: [
          { answer: 'mehr', hint: 'Traduis « plus » avec le comparatif de viel.' },
        ] },
      ],
    },
  },
  {
    id: 'wofuer',
    menuLabel: 'Achats',
    titleDe: 'Wofür? Für wen?',
    titleFr: 'Questionner une dépense ou un cadeau',
    image: `${illustrations}/wofuer.webp`,
    kursbuch: 'ex. 3–4 p. 74',
    arbeitsbuch: 'ex. 4–5 p. 63 et ex. 6 p. 64',
    objective: 'Tu demandes à quoi sert l’argent ou à qui le cadeau est destiné, puis tu construis la réponse avec für.',
    rule: {
      title: 'Choisir la question selon la réponse attendue',
      explanation: 'Wofür? demande une chose, une activité ou le but d’une dépense. Für wen? demande une personne. Dans la réponse, für est suivi de l’accusatif, qu’on parle d’un objet ou d’une personne.',
      examples: [
        { label: 'La chose', rows: [
          { label: 'La question', cells: [{ text: 'Wofür', label: 'chose', tone: 'preposition' }, 'sparst du?'] },
          { label: 'La réponse', cells: [{ text: 'Für', label: 'préposition', tone: 'preposition' }, { text: 'ein neues Velo.', label: 'accusatif', tone: 'accusative' }] },
          { label: 'Autre exemple', cells: ['Ich gebe Geld für eine Konzertkarte aus.'] },
        ] },
        { label: 'La personne', rows: [
          { label: 'La question', cells: [{ text: 'Für wen', label: 'personne', tone: 'preposition' }, 'ist das Buch?'] },
          { label: 'La réponse', cells: [{ text: 'Für', label: 'préposition', tone: 'preposition' }, { text: 'meinen Bruder.', label: 'accusatif', tone: 'accusative' }] },
        ], note: 'Le même achat peut donner deux réponses. Für ein Buch indique la dépense. Für meinen Bruder indique le destinataire.' },
      ],
      links: [
        { label: 'Les prépositions et l’accusatif', href: '/theorie/grammaire/les-prepositions/' },
        { label: 'Les cas et les déterminants', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
      ],
    },
    exercise: {
      title: 'Einkäufe und Geschenke',
      instruction: 'Complète les questions et les réponses à partir des notes.',
      context: [
        { label: 'Lena', text: 'Seit Januar spare ich für neue Sportschuhe. Heute kaufe ich ein Buch für meinen Bruder. Ich interessiere mich für Musik.' },
        { label: 'Amir', text: 'Ich spare für ein Velo. Heute kaufe ich zwei Konzertkarten für meine Eltern.' },
        { label: 'Mira', text: 'Ich kaufe eine Hülle für mein Handy. Meine Grossmutter hat morgen Geburtstag. Die Blumen sind für sie.' },
      ],
      items: [
        { cue: 'Demande à Lena pour quoi elle économise. Écris la question entière avec sparen.', sentence: '___? – Für neue Sportschuhe.', gaps: [
          { answer: 'Wofür sparst du', hint: 'La réponse désigne un objet. Ensuite, place le verbe avant du.', variants: ['Wofür sparst du dein Geld', 'Wofür sparst du dein Taschengeld'] },
        ] },
        { cue: 'Le livre est un cadeau. Demande à qui il est destiné.', sentence: '___ ist das Buch? – Für Lenas Bruder.', gaps: [
          { answer: 'Für wen', hint: 'La réponse désigne une personne, le frère de Lena.' },
        ] },
        { cue: 'Pour quel objet Amir économise-t-il ? Réponds avec für et l’article indéfini.', sentence: 'Ich spare ___.', gaps: [
          { answer: 'für ein Velo', hint: 'Velo est neutre. Garde ein après für.', variants: ['für ein Fahrrad'] },
        ] },
        { cue: 'Lena remplace meinen Bruder par un pronom. Complète « pour lui ».', sentence: 'Das Buch ist für meinen Bruder. Ich kaufe es ___.', gaps: [
          { answer: 'für ihn', hint: 'Pour une personne masculine, le pronom après für est ihn.' },
        ] },
        { cue: 'Pour qui Amir achète-t-il les billets ? Reprends sa réponse avec le possessif.', sentence: 'Ich kaufe die Konzertkarten ___.', gaps: [
          { answer: 'für meine Eltern', hint: 'Amir parle de ses propres parents, donc meine au pluriel.' },
        ] },
        { cue: 'Tu veux savoir à quoi Amir consacre de l’argent. Complète la question avec ausgeben.', sentence: '___ du heute Geld ___? – Für zwei Konzertkarten.', gaps: [
          { answer: 'Wofür gibst', hint: 'Les billets sont des objets. Place gibst après le mot interrogatif.' },
          { answer: 'aus', hint: 'Ausgeben est séparable. Ajoute la particule à la fin de la question.' },
        ] },
        { cue: 'Demande à quoi sert la coque de Mira. Écris la question entière avec sein.', sentence: '___? – Für mein Handy.', gaps: [
          { answer: 'Wofür ist die Hülle', hint: 'La réponse désigne un objet. Pose la question avec ist et le nom die Hülle.', variants: ['Wofür ist diese Hülle'] },
        ] },
        { cue: 'Les fleurs sont pour quelqu’un. Demande à Mira à qui elles sont destinées.', sentence: '___ sind die Blumen? – Für Miras Grossmutter.', gaps: [
          { answer: 'Für wen', hint: 'Cherche la question pour un destinataire.' },
        ] },
        { cue: 'Réponds du point de vue de Mira. Écris « pour ma grand-mère ».', sentence: 'Die Blumen sind ___.', gaps: [
          { answer: 'für meine Grossmutter', hint: 'Après für, le possessif féminin garde -e à l’accusatif.', variants: ['für meine Oma'] },
        ] },
        { cue: 'Lena s’intéresse à la musique. Quel début de question convient ?', sentence: '___ interessierst du dich? – Für Musik.', gaps: [
          { answer: 'Wofür', hint: 'Musik désigne ici un thème. Choisis le mot interrogatif pour une chose.' },
        ] },
        { cue: 'Le centre d’intérêt, cette fois, est une chanteuse. Quel début de question convient ?', sentence: '___ interessierst du dich? – Für die Sängerin Mina.', gaps: [
          { answer: 'Für wen', hint: 'La chanteuse est une personne. Für reste devant le pronom interrogatif.' },
        ] },
        { cue: 'Lena économise aussi pour un nouvel ordinateur. Forme le groupe complet avec für.', sentence: 'Lena spart auch ___.', gaps: [
          { answer: 'für einen neuen Computer', hint: 'Computer est masculin. Pour « un nouvel ordinateur » à l’accusatif, écris einen neuen Computer.' },
        ] },
      ],
    },
  },
  {
    id: 'jugendlohn',
    menuLabel: 'Jugendlohn',
    titleDe: 'Jugendlohn statt Taschengeld?',
    titleFr: 'Comprendre un budget avec des frais à payer',
    image: `${illustrations}/jugendlohn.webp`,
    kursbuch: 'ex. 5 p. 75',
    arbeitsbuch: 'ex. 1 et 6 p. 68 (bilan)',
    objective: 'Tu déchiffres les mots composés et repères la somme disponible, les frais à payer et les avis.',
    rule: {
      title: 'Décomposer un mot pour lire l’accord',
      explanation: 'Quand tu rencontres un mot composé, repère sa dernière partie. Elle indique de quoi il s’agit et donne le genre du nom. Avec le Jugendlohn de cet exemple, le jeune reçoit une somme fixe et paie lui-même des dépenses définies dans un accord.',
      examples: [
        { label: 'Les mots composés', rows: [
          { label: 'Argent reçu', cells: ['die Tasche + das Geld → das Taschengeld'] },
          { label: 'Somme et frais', cells: ['die Jugend + der Lohn → der Jugendlohn'] },
          { label: 'Une dépense', cells: ['das Handy + die Kosten → die Handykosten'] },
        ], note: 'Dans Handykosten, Kosten indique qu’il s’agit de frais. Handy précise lesquels.' },
        { label: 'L’accord et les avis', rows: [
          { label: 'Ce dont je dispose', cells: ['Mir stehen jeden Monat 80 Franken zur Verfügung.'] },
          { label: 'Ce qui est prévu', cells: ['Im Vertrag steht, was ich selbst bezahlen muss.'] },
          { label: 'Un avis', cells: ['Meiner Meinung nach funktioniert das gut.'] },
          { label: 'Une préférence', cells: ['Ich möchte lieber Taschengeld, weil meine Eltern den Bus', { text: 'bezahlen.', label: 'verbe conjugué', tone: 'verb' }] },
        ] },
      ],
      links: [
        { label: 'La place du verbe principal', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
        { label: 'Les phrases avec weil', href: '/theorie/syntaxe/weil/' },
      ],
    },
    exercise: {
      title: 'Juris Vertrag und Neles Meinung',
      instruction: 'Lis l’accord fictif et les deux avis. Complète les phrases.',
      context: [
        { label: 'Juris Vertrag', text: 'Juri bekommt von seinen Eltern jeden Monat 100 Franken Jugendlohn. Davon bezahlt er 30 Franken für den Bus, 15 für sein Handy und 35 für Kleider. Seine Eltern bezahlen weiterhin seine Schulsachen.' },
        { label: 'Juri', text: 'Ich finde es gut, dass ich selbst entscheiden kann. Den Rest spare ich für ein Konzert.' },
        { label: 'Nele', text: 'Ich möchte lieber Taschengeld. Meine Eltern zahlen den Bus und mein Handy. Ich kann mein Taschengeld für die Freizeit ausgeben.' },
      ],
      items: [
        { cue: 'Quel mot associe « jeunesse » et « salaire » dans le titre de l’accord ?', sentence: 'Das Modell in Juris Familie heisst ___.', gaps: [
          { answer: 'Jugendlohn', hint: 'Assemble Jugend et Lohn en un seul nom.' },
        ] },
        { cue: 'Quelle partie du mot donne le genre de Jugendlohn ? Écris cette partie avec son article.', sentence: 'Jugendlohn ist maskulin, weil ___ maskulin ist.', gaps: [
          { answer: 'der Lohn', hint: 'Regarde la deuxième partie du nom composé et son article.' },
        ] },
        { cue: 'Assemble Bus et Kosten. Quel nom composé désigne les frais du bus ?', sentence: 'Die ___ betragen 30 Franken.', gaps: [
          { answer: 'Buskosten', hint: 'Mets Bus avant Kosten et écris un seul mot.' },
        ] },
        { cue: 'Bus, téléphone et vêtements font partie des frais de la vie courante. Quel composé l’exprime ?', sentence: 'Bus, Handy und Kleider gehören zu seinen ___.', gaps: [
          { answer: 'Lebenskosten', hint: 'Combine Leben et Kosten en insérant un s entre les deux.', variants: ['Lebenshaltungskosten'] },
        ] },
        { cue: 'Complète l’expression « à disposition » avec le nom qui suit zur.', sentence: 'Juri hat jeden Monat 100 Franken zur ___.', gaps: [
          { answer: 'Verfügung', hint: 'Zur Verfügung signifie « à disposition ».' },
        ] },
        { cue: 'Dans quel document est écrit ce que Juri doit payer ?', sentence: 'Im ___ steht, was Juri selbst bezahlen muss.', gaps: [
          { answer: 'Vertrag', hint: 'Le mot signifie « contrat » ou « accord ».' },
        ] },
        { cue: 'Qui paie toujours les affaires d’école de Juri ?', sentence: 'Juris ___ bezahlen weiterhin die Schulsachen.', gaps: [
          { answer: 'Eltern', hint: 'Relis la dernière phrase du contrat de Juri.' },
        ] },
        { cue: 'Additionne les trois frais que Juri doit payer. Écris le montant total.', sentence: 'Für Bus, Handy und Kleider braucht er insgesamt ___ Franken.', gaps: [
          { answer: '80', hint: 'Additionne 30, 15 et 35 francs.', variants: ['achtzig'] },
        ] },
        { cue: 'Après ces paiements, combien peut-il économiser pour le concert ?', sentence: 'Für das Konzert kann Juri ___ Franken sparen.', gaps: [
          { answer: '20', hint: 'Il dispose de 100 francs et en dépense 80.', variants: ['zwanzig'] },
        ] },
        { cue: 'Donne ton avis en complétant « à mon avis » dans le modèle du rappel.', sentence: 'Meiner ___ nach ist der Jugendlohn eine gute Idee.', gaps: [
          { answer: 'Meinung', hint: 'Le mot désigne l’avis ou l’opinion.' },
        ] },
        { cue: 'Rapporte l’avis de Juri en utilisant entscheiden et können avec er.', sentence: 'Juri findet es gut, dass er selbst ___.', gaps: [
          { answer: 'entscheiden kann', hint: 'Dans la partie avec dass, le verbe conjugué kann vient à la fin.' },
        ] },
        { cue: 'Pourquoi Nele préfère-t-elle l’argent de poche ? Termine avec le verbe de l’idée « payer ».', sentence: 'Nele möchte lieber Taschengeld, weil ihre Eltern die Buskosten ___.', gaps: [
          { answer: 'bezahlen', hint: 'Ses parents prennent en charge le bus. Le verbe termine la proposition avec weil.', variants: ['zahlen', 'übernehmen'] },
        ] },
      ],
    },
  },
  {
    id: 'schuelerjobs',
    menuLabel: 'Annonces',
    titleDe: 'Was tun, wenn man Geld braucht?',
    titleFr: 'Comprendre des annonces de petits boulots',
    image: `${illustrations}/schuelerjobs.webp`,
    kursbuch: 'ex. 6–7 p. 76 et ex. 8 p. 77',
    arbeitsbuch: 'ex. 7 p. 64 et ex. 8 p. 65 (activités)',
    objective: 'Tu repères les détails d’une annonce et vérifies qu’ils correspondent aux disponibilités et aux goûts d’un profil.',
    rule: {
      title: 'Relever les détails avant de choisir',
      explanation: 'Prépare les rubriques Was? Wo? Wie oft? Wie viel? avant de lire ou d’écouter une annonce. Note les mots-clés, puis vérifie le jour, le lieu et les conditions. Pour choisir une annonce, il faut que l’activité convienne et que la personne soit disponible.',
      examples: [
        { rows: [
          { label: 'Was?', cells: ['beim Computerkurs helfen'] },
          { label: 'Wo?', cells: ['in der Schule'] },
          { label: 'Wann und wie oft?', cells: ['jeden Dienstag nach der Schule'] },
          { label: 'Wie viel?', cells: ['10 Franken pro Stunde'] },
        ], note: 'Jeden Dienstag annonce une activité régulière. Am Dienstag peut désigner un rendez-vous précis.' },
      ],
    },
    exercise: {
      title: 'Welche Anzeige passt?',
      instruction: 'Relie les profils aux annonces fictives, puis complète les phrases.',
      context: [
        { label: 'A · Hund', text: 'Am Mittwoch um 16 Uhr am See spazieren gehen. Eine Stunde, 12 Franken. Die Eltern müssen einverstanden sein.' },
        { label: 'B · Nachhilfe', text: 'Jeden Freitag um 17 Uhr in der Bibliothek bei Matheaufgaben helfen. Eine Stunde, 15 Franken.' },
        { label: 'C · Garten', text: 'Diesen Samstag um 10 Uhr bei den Nachbarn im Garten helfen. Zwei Stunden, 24 Franken insgesamt.' },
        { label: 'Die Profile', text: 'Enya mag Hunde und hat am Mittwoch Zeit. Nico ist gut in Mathe und hat am Freitag Zeit. Sara arbeitet gern draussen und kann nur samstags.' },
      ],
      items: [
        { cue: 'Quel type de cours Nico est-il capable de donner ? Écris le mot allemand pour le soutien scolaire.', sentence: 'In Anzeige B kann Nico in Mathe ___ geben.', gaps: [
          { answer: 'Nachhilfe', hint: 'Cherche le titre de l’annonce où on aide à faire les devoirs de maths.' },
        ] },
        { cue: 'Qu’est-ce qu’Enya doit faire avec le chien ? Écris la tournure à l’infinitif.', sentence: 'Enya kann mit dem Hund am See ___.', gaps: [
          { answer: 'spazieren gehen', hint: 'L’annonce propose une promenade. Écris le verbe en deux mots.', variants: ['einen Spaziergang machen'] },
        ] },
        { cue: 'Chez qui Sara peut-elle travailler ? Écris la préposition et le groupe nominal.', sentence: 'Sara kann ___ im Garten helfen.', gaps: [
          { answer: 'bei den Nachbarn', hint: 'Lis chez qui on travaille dans l’annonce C. Il s’agit de voisins.' },
        ] },
        { cue: 'Quel jour Enya est-elle attendue au bord du lac ? Écris « mercredi » avec am.', sentence: 'Das Treffen mit dem Hund ist ___ um 16 Uhr.', gaps: [
          { answer: 'am Mittwoch', hint: 'L’annonce A indique le jour et l’heure au début.' },
        ] },
        { cue: 'Quel jour Nico donnerait-il ses cours chaque semaine ? Écris « chaque vendredi ».', sentence: 'Nico kann ___ in die Bibliothek gehen.', gaps: [
          { answer: 'jeden Freitag', hint: 'Ce rendez-vous se répète. Reprends la tournure de l’annonce B.' },
        ] },
        { cue: 'Combien Nico gagne-t-il pour une heure d’aide en maths ?', sentence: 'Für eine Stunde Nachhilfe bekommt Nico ___ Franken.', gaps: [
          { answer: '15', hint: 'Cherche le prix annoncé pour une heure dans l’annonce B.', variants: ['fünfzehn'] },
        ] },
        { cue: 'Combien le jardinage rapporte-t-il par heure ? Calcule à partir du total.', sentence: 'Im Garten bekommt Sara ___ Franken pro Stunde.', gaps: [
          { answer: '12', hint: 'Le prix est de 24 francs pour deux heures.', variants: ['zwölf'] },
        ] },
        { cue: 'Où Nico donne-t-il le cours ? Ajoute la préposition et l’article.', sentence: 'Die Nachhilfe findet ___ statt.', gaps: [
          { answer: 'in der Bibliothek', hint: 'Bibliothek est féminin. La question Wo? indique le lieu de l’activité.' },
        ] },
        { cue: 'Qui gagne le plus au total pour le travail annoncé ? Écris son prénom.', sentence: '___ bekommt für ihren Job insgesamt am meisten Geld.', gaps: [
          { answer: 'Sara', hint: 'Compare 12, 15 et 24 francs. Ici il s’agit du total, sans diviser par le nombre d’heures.' },
        ] },
        { cue: 'Quelle condition l’annonce A pose-t-elle ? Reprends l’expression avec sein.', sentence: 'Enyas Eltern müssen ___.', gaps: [
          { answer: 'einverstanden sein', hint: 'La dernière phrase de l’annonce A demande l’accord des parents.' },
        ] },
        { cue: 'Nico parle de son petit boulot. Conjugue le verbe jobben.', sentence: 'Ich ___ jeden Freitag in der Bibliothek.', gaps: [
          { answer: 'jobbe', hint: 'Le sujet ich prend -e avec jobben.' },
        ] },
        { cue: 'Pourquoi le cours de soutien correspond-il à Nico ? Complète avec la forme de sein.', sentence: 'Die Nachhilfe passt zu Nico, weil er gut in Mathe ___.', gaps: [
          { answer: 'ist', hint: 'Le profil dit qu’il est bon en maths. Après weil, termine avec le verbe conjugué.' },
        ] },
      ],
    },
  },
  {
    id: 'damit',
    menuLabel: 'But',
    titleDe: 'Ich jobbe, damit ich mehr Geld habe',
    titleFr: 'Exprimer le but d’une action',
    image: `${illustrations}/damit.webp`,
    kursbuch: 'ex. 9 p. 77',
    arbeitsbuch: 'ex. 8c–d p. 65 et ex. 4 p. 68 (bilan)',
    objective: 'Tu relies une action à son objectif avec damit, y compris quand les deux sujets diffèrent.',
    rule: {
      title: 'Avec damit, le but se termine par le verbe conjugué',
      explanation: 'Demande-toi « Dans quel but ? ». Damit introduit le résultat qu’on souhaite obtenir. Place une virgule avant damit et le verbe conjugué à la fin. Avec können, l’infinitif vient juste avant kann ou können.',
      examples: [
        { label: 'Même personne', rows: [
          { label: 'Action', cells: ['Ich arbeite am Samstag,'] },
          { label: 'But', cells: ['damit ich mehr Geld', { text: 'habe.', label: 'verbe conjugué', tone: 'verb' }] },
        ] },
        { label: 'Deux personnes', rows: [
          { label: 'Action', cells: ['Nora hilft ihrem Bruder,'] },
          { label: 'But', cells: ['damit er die Hausaufgaben', { text: 'versteht.', label: 'verbe conjugué', tone: 'verb' }] },
        ] },
        { label: 'Avec un modal', rows: [
          { label: 'Action', cells: ['Wir sparen zusammen,'] },
          { label: 'But', cells: ['damit wir die Reise', { text: 'bezahlen', label: 'infinitif', tone: 'tail' }, { text: 'können.', label: 'modal conjugué', tone: 'verb' }] },
        ], note: 'Weil répond à « Pourquoi ? ». Damit répond à « Dans quel but ? ». Dans les deux groupes, le verbe conjugué est à la fin.' },
      ],
      links: [
        { label: 'Les subordonnées avec damit', href: '/theorie/syntaxe/damit-wahrend-bevor-nachdem-als-obwohl/' },
        { label: 'Les phrases avec weil', href: '/theorie/syntaxe/weil/' },
      ],
    },
    exercise: {
      title: 'Wozu machen sie das?',
      instruction: 'Indique le but de chaque action en complétant les phrases.',
      context: [
        { label: 'Rafi', text: 'Samstags Zeitungen austragen, mehr verdienen und eine Konzertkarte bezahlen.' },
        { label: 'Elea', text: 'Der Nachbarin beim Einkaufen helfen. Die Nachbarin soll die schweren Taschen nicht tragen müssen.' },
        { label: 'Noor und Sacha', text: 'Kinderbücher sammeln. Die Schulbibliothek soll mehr Bücher haben.' },
      ],
      items: [
        { cue: 'Rafi livre des journaux pour gagner davantage. Conjugue verdienen.', sentence: 'Rafi trägt Zeitungen aus, damit er mehr Geld ___.', gaps: [
          { answer: 'verdient', hint: 'Le sujet du but est er. Place le verbe conjugué à la fin.' },
        ] },
        { cue: 'Rafi économise pour pouvoir payer son billet de concert. Ajoute le connecteur et la forme de können.', sentence: 'Rafi spart, ___ er eine Konzertkarte bezahlen ___.', gaps: [
          { answer: 'damit', hint: 'Le deuxième groupe indique le but de l’épargne.' },
          { answer: 'kann', hint: 'Avec er, können donne kann. Le modal conjugué vient après l’infinitif.' },
        ] },
        { cue: 'Elea aide la voisine pour qu’elle n’ait pas à porter ses sacs. Mets tragen et müssen dans l’ordre.', sentence: 'Elea hilft, damit die Nachbarin die schweren Taschen nicht ___.', gaps: [
          { answer: 'tragen muss', hint: 'Tragen reste à l’infinitif et précède muss.' },
        ] },
        { cue: 'La voisine paie Elea pour qu’Elea l’aide. Écris le prénom puis le verbe helfen.', sentence: 'Die Nachbarin bezahlt Elea, damit ___ ihr beim Einkaufen ___.', gaps: [
          { answer: 'Elea', hint: 'La personne qui aide est Elea.' },
          { answer: 'hilft', hint: 'Avec Elea, helfen change de voyelle. La forme conjuguée termine la proposition.' },
        ] },
        { cue: 'Je règle mon réveil pour ne pas rater le bus le lendemain. Conjugue verpassen.', sentence: 'Ich stelle den Wecker, damit ich morgen den Bus nicht ___.', gaps: [
          { answer: 'verpasse', hint: 'Le sujet est ich. Le verbe est le dernier mot du groupe.' },
        ] },
        { cue: 'Pour que la bibliothèque ait plus de livres, Noor et Sacha en collectent. Conjugue haben.', sentence: 'Noor und Sacha sammeln Kinderbücher, damit die Schulbibliothek mehr Bücher ___.', gaps: [
          { answer: 'hat', hint: 'Le sujet du deuxième groupe est die Schulbibliothek, au singulier.' },
        ] },
        { cue: 'Je prête mon téléphone à mon frère pour qu’il puisse appeler sa grand-mère.', sentence: 'Ich gebe meinem Bruder das Handy, damit er seine Oma ___.', gaps: [
          { answer: 'anrufen kann', hint: 'Place l’infinitif anrufen avant kann, qui s’accorde avec er.' },
        ] },
        { cue: 'Mei prépare son sac le soir pour être prête plus vite le matin. Écris « est prête ».', sentence: 'Mei packt am Abend ihre Schultasche, damit sie morgens schneller ___.', gaps: [
          { answer: 'fertig ist', hint: 'Après damit, place l’adjectif avant sein conjugué à la troisième personne.' },
        ] },
        { cue: 'On aide le voisin pour qu’il puisse réparer son vélo. Écris les deux verbes.', sentence: 'Wir helfen dem Nachbarn, damit er sein Velo ___.', gaps: [
          { answer: 'reparieren kann', hint: 'Reparieren reste à l’infinitif. Le modal conjugué vient en dernier.' },
        ] },
        { cue: 'La professeure ouvre la bibliothèque pour que les élèves puissent lire. Complète l’action et le modal.', sentence: 'Die Lehrerin öffnet die Bibliothek früher, damit die Schüler in Ruhe ___.', gaps: [
          { answer: 'lesen können', hint: 'Le sujet est au pluriel. Commence par lesen et termine avec können.' },
        ] },
        { cue: 'Milo travaille parce qu’il a besoin d’argent. Il veut pouvoir acheter un vélo. Indique d’abord la raison, puis le but.', sentence: 'Milo jobbt, ___ er Geld braucht. Er spart, ___ er ein Velo kaufen kann.', gaps: [
          { answer: 'weil', hint: 'Ce qui le pousse à travailler est un besoin.' },
          { answer: 'damit', hint: 'Pouvoir acheter le vélo est le résultat qu’il vise.' },
        ] },
        { cue: 'Une classe organise un échange de livres pour que chacun trouve quelque chose à lire. Conjugue finden.', sentence: 'Wir tauschen Bücher, damit jeder etwas zum Lesen ___.', gaps: [
          { answer: 'findet', hint: 'Le sujet jeder est au singulier. Le verbe termine le groupe introduit par damit.' },
        ] },
      ],
    },
  },
  {
    id: 'hilfsaktion',
    menuLabel: 'Solidarité',
    titleDe: 'Kinder helfen Kindern',
    titleFr: 'Comprendre un problème et organiser une action',
    image: `${illustrations}/hilfsaktion.webp`,
    kursbuch: 'ex. 10 p. 78 et ex. 11–12 p. 79',
    arbeitsbuch: 'ex. 9 p. 65 et ex. 10–11 p. 66',
    objective: 'Tu distingues les causes, les conséquences et les actions d’aide, puis tu retrouves le rôle de chaque personne.',
    rule: {
      title: 'Relier le problème à une action précise',
      explanation: 'Regroupe les mots selon les questions Warum? Wo? Was passiert dann? Pour lire le plan d’une action, repère aussi qui fait quoi. Sammeln veut dire réunir de l’argent. Spenden indique qu’on l’offre pour soutenir une cause.',
      examples: [
        { label: 'Comprendre le problème', rows: [
          { label: 'Pourquoi ?', cells: ['Die Familie hat Schulden.'] },
          { label: 'Où ?', cells: ['Das Kind muss in einer Fabrik arbeiten.'] },
          { label: 'Quelle conséquence ?', cells: ['Es hat wenig Zeit für die Schule.'] },
        ] },
        { label: 'Préparer l’action', rows: [
          { label: 'Que fait-on ?', cells: ['Die Klasse verkauft Bücher und sammelt Geld.'] },
          { label: 'Qui s’occupe de l’argent ?', cells: ['Lia organisiert die Kasse.'] },
          { label: 'Dans quel but ?', cells: ['Die Klasse spendet Geld, damit Kinder Schulmaterial kaufen', { text: 'können.', label: 'verbe conjugué', tone: 'verb' }] },
        ] },
      ],
      links: [
        { label: 'Dire le but avec damit', href: '/theorie/syntaxe/damit-wahrend-bevor-nachdem-als-obwohl/' },
      ],
    },
    exercise: {
      title: 'Eine Hilfsaktion an der Schule',
      instruction: 'Lis la situation et les notes de l’action fictive. Complète les phrases.',
      context: [
        { label: 'Die Situation', text: 'Einige Kinder müssen arbeiten, weil ihre Familien Schulden haben. Manche arbeiten lange in einer Fabrik. Dann haben sie wenig Zeit für die Schule.' },
        { label: 'Aktion der Klasse 10B', text: 'Am Freitag verkauft die Klasse selbst gemachte Lesezeichen in der Aula. Sie spendet das Geld an eine Hilfsorganisation für Schulmaterial.' },
        { label: 'Wer macht was?', text: 'Amira macht Plakate. Yunus organisiert die Kasse und zählt das Geld. Mila fragt die Schulleitung nach der Erlaubnis für den Stand.' },
      ],
      items: [
        { cue: 'Quel nom composé désigne le problème étudié ? Donne le mot allemand « travail des enfants ».', sentence: 'Im Unterricht spricht die Klasse über ___.', gaps: [
          { answer: 'Kinderarbeit', hint: 'Assemble Kinder et Arbeit en un mot.' },
        ] },
        { cue: 'Quelle raison du travail est mentionnée ? Complète avec le nom pluriel.', sentence: 'Einige Kinder müssen arbeiten, weil ihre Familien ___ haben.', gaps: [
          { answer: 'Schulden', hint: 'Le texte mentionne de l’argent que les familles doivent rembourser.' },
        ] },
        { cue: 'Dans quel type de lieu travaillent certains enfants de cet exemple ? Écris le lieu complet.', sentence: 'Manche arbeiten ___.', gaps: [
          { answer: 'in einer Fabrik', hint: 'Le premier paragraphe donne le lieu. Pour dire où, utilise in einer.' },
        ] },
        { cue: 'Quelle conséquence le texte indique-t-il ? Pour quoi leur manque-t-il du temps ?', sentence: 'Nach der Arbeit bleibt den Kindern wenig Zeit ___.', gaps: [
          { answer: 'für die Schule', hint: 'Le premier paragraphe lie le travail au manque de temps pour l’école.', variants: ['für den Unterricht'] },
        ] },
        { cue: 'La classe veut soutenir l’accès à l’école. Complète l’action des enfants qu’elle veut favoriser.', sentence: 'Die Klasse sammelt Geld, damit die Kinder wieder ___ können.', gaps: [
          { answer: 'zur Schule gehen', hint: 'Complète avec « aller à l’école ». Le modal est déjà à la fin.', variants: ['in die Schule gehen'] },
        ] },
        { cue: 'Où se déroule la vente ? Donne le lieu complet.', sentence: 'Der Stand ist ___.', gaps: [
          { answer: 'in der Aula', hint: 'Le deuxième paragraphe dit où la classe vend ses objets.' },
        ] },
        { cue: 'Qu’est-ce que la classe vend ? Écris le nom des objets au pluriel.', sentence: 'Die Klasse verkauft selbst gemachte ___.', gaps: [
          { answer: 'Lesezeichen', hint: 'Le mot désigne un objet qu’on glisse dans un livre pour marquer une page.' },
        ] },
        { cue: 'À quoi servira le don ? Écris le nom du matériel.', sentence: 'Die Spende ist für ___.', gaps: [
          { answer: 'Schulmaterial', hint: 'Lis le but du don à la fin de la note sur l’action.', variants: ['Schulsachen', 'das Schulmaterial'] },
        ] },
        { cue: 'Mila demande si le stand peut être installé. Écris le mot « autorisation ».', sentence: 'Mila fragt die Schulleitung nach der ___.', gaps: [
          { answer: 'Erlaubnis', hint: 'Relis la mission de Mila. Sie möchte wissen, ob die Klasse den Stand machen darf.' },
        ] },
        { cue: 'De quoi Yunus s’occupe-t-il ? Ajoute la préposition et le nom au groupe sich kümmern.', sentence: 'Yunus kümmert sich ___.', gaps: [
          { answer: 'um die Kasse', hint: 'Il organise l’endroit où l’argent est encaissé. Sich kümmern s’emploie ici avec um.' },
        ] },
        { cue: 'Amira fait des affiches pour que plus de gens entendent parler de l’action. Conjugue hören.', sentence: 'Amira macht Plakate, damit mehr Leute von der Aktion ___.', gaps: [
          { answer: 'hören', hint: 'Le sujet mehr Leute est au pluriel et le verbe termine le groupe avec damit.' },
        ] },
        { cue: 'La classe donne l’argent récolté à une organisation d’aide. Conjugue spenden.', sentence: 'Nach der Aktion ___ die Klasse das Geld an eine Hilfsorganisation.', gaps: [
          { answer: 'spendet', hint: 'Cherche le verbe qui signifie « donner » dans le sens de faire un don.' },
        ] },
      ],
    },
  },
  {
    id: 'hans',
    menuLabel: 'Conte',
    titleDe: 'Hans im Glück',
    titleFr: 'Suivre les objets échangés dans le conte',
    image: `${illustrations}/hans.webp`,
    kursbuch: 'ex. 13 p. 80',
    arbeitsbuch: 'ex. 12 p. 67 (repères de conte)',
    objective: 'Tu reconstitues les échanges de Hans, les raisons qui le font changer d’avis et ce qu’il lui reste.',
    rule: {
      title: 'Repérer ce que Hans donne et ce qu’il reçoit',
      explanation: 'À chaque rencontre, cherche l’objet que Hans a déjà et celui qu’il reçoit. La tournure etwas gegen etwas tauschen place d’abord ce qu’on donne, puis ce qu’on reçoit après gegen. Garde aussi la raison de l’échange pour comprendre la suite.',
      examples: [
        { rows: [
          { label: 'Ce que j’ai', cells: ['Ich habe einen Ball.'] },
          { label: 'Ce que j’aimerais avoir', cells: ['Ich möchte lieber ein Buch.'] },
          { label: 'L’échange', cells: ['Ich tausche', { text: 'den Ball', label: 'objet donné', tone: 'accusative' }, { text: 'gegen', label: 'préposition', tone: 'preposition' }, { text: 'ein Buch.', label: 'objet reçu', tone: 'accusative' }] },
        ], note: 'Gegen demande l’accusatif. À la fin, repère ce qui arrive au dernier objet de Hans.' },
      ],
      links: [
        { label: 'Les prépositions et l’accusatif', href: '/theorie/grammaire/les-prepositions/' },
      ],
    },
    exercise: {
      title: 'Was hat Hans am Ende noch?',
      instruction: 'Utilise les images et le récit pour retrouver les échanges, dans l’ordre.',
      supportImage: {
        src: `${illustrations}/hans-planche.webp`,
        alt: 'De gauche à droite en haut, A montre un morceau d’or, B un cheval et C une vache. De gauche à droite en bas, D montre un cochon, E une oie et F une pierre ronde à aiguiser sur un support en bois.',
        caption: 'De gauche à droite, A, B et C en haut, D, E et F en bas.',
        width: 960,
        height: 640,
      },
      context: [
        { label: 'Der Lohn', text: 'Nach langer Arbeit bekommt Hans etwas Schweres und Wertvolles. Er will damit zu seiner Mutter nach Hause gehen.' },
        { label: 'Unterwegs', text: 'Zuerst tauscht Hans seinen Lohn gegen ein Tier zum Reiten. Beim Reiten fällt er auf den Boden. Danach möchte er ein Tier haben, das Milch gibt. Aber das Tier ist alt.' },
        { label: 'Weitere Tauschgeschäfte', text: 'Hans bekommt dann ein rosa Tier. Ein Mann warnt ihn: Im Nachbardorf fehlt ein Schwein. Hans hat Angst und nimmt lieber den weissen Vogel. Ein Handwerker bietet Hans den runden Stein von seinem Schleifgerät für den Vogel an.' },
        { label: 'Am Brunnen', text: 'Der Stein ist sehr schwer. Hans will am Brunnen Wasser trinken und legt ihn ab. Der Stein fällt ins Wasser. Hans kann leicht weitergehen und freut sich.' },
      ],
      items: [
        { cue: 'Que reçoit Hans pour son travail ? Utilise l’image A et l’article indéfini.', sentence: 'Als Lohn bekommt Hans ___.', gaps: [
          { answer: 'einen Klumpen Gold', hint: 'C’est un morceau d’or, qu’on appelle ein Klumpen Gold. Après bekommt, le masculin prend einen.', variants: ['einen Goldklumpen', 'ein Stück Gold'] },
        ] },
        { cue: 'Quel animal reçoit-il en échange de l’or ? Écris gegen, l’article et le nom.', sentence: 'Hans tauscht das Gold ___.', gaps: [
          { answer: 'gegen ein Pferd', hint: 'Après gegen, écris le nom allemand de l’animal B avec l’article neutre.' },
        ] },
        { cue: 'Que lui arrive-t-il en essayant de monter à cheval ? Conjugue fallen.', sentence: 'Beim Reiten ___ Hans vom Pferd.', gaps: [
          { answer: 'fällt', hint: 'Hans tombe. À la troisième personne, le verbe fallen prend ä.' },
        ] },
        { cue: 'Quel animal de la planche peut lui donner du lait ? Écris l’article indéfini et le nom.', sentence: 'Hans tauscht das Pferd gegen ___.', gaps: [
          { answer: 'eine Kuh', hint: 'Le nouvel animal occupe la case C. Kuh est féminin.' },
        ] },
        { cue: 'Quelle boisson Hans espère-t-il trouver grâce à cet animal ?', sentence: 'Hans nimmt die Kuh, weil er ___ trinken möchte.', gaps: [
          { answer: 'Milch', hint: 'Le récit indique ce que Hans cherche avec le deuxième animal.' },
        ] },
        { cue: 'L’animal ne donne plus de lait. Complète par « trop vieille ».', sentence: 'Die Kuh ist ___ und gibt keine Milch mehr.', gaps: [
          { answer: 'zu alt', hint: 'Pour « trop », ajoute zu avant l’adjectif.' },
        ] },
        { cue: 'Quel animal obtient-il ensuite ? Ajoute l’article indéfini et le nom.', sentence: 'Hans tauscht die Kuh gegen ___.', gaps: [
          { answer: 'ein Schwein', hint: 'Le nouvel animal est rose. Il est dans la case D.' },
        ] },
        { cue: 'Quel avertissement inquiète Hans ? Utilise fehlen pour dire qu’un cochon manque.', sentence: 'Im Nachbardorf ___ ein Schwein.', gaps: [
          { answer: 'fehlt', hint: 'Ein Schwein est un sujet singulier. Le verbe prend -t.' },
        ] },
        { cue: 'Quel oiseau prend-il à la place du cochon ? Écris l’article et le nom.', sentence: 'Hans tauscht das Schwein gegen ___.', gaps: [
          { answer: 'eine Gans', hint: 'La case E montre une oie. Le nom Gans est féminin.' },
        ] },
        { cue: 'Quel objet rond l’artisan donne-t-il en échange de l’oie ? Écris le mot précis, composé avec Stein.', sentence: 'Der Handwerker gibt Hans einen ___.', gaps: [
          { answer: 'Schleifstein', hint: 'Repère le disque de pierre dans la case F. Le premier élément de son nom est Schleif-.' },
        ] },
        { cue: 'Où tombe l’objet ? Complète le groupe de mots avec le nom du lieu.', sentence: 'Der Schleifstein fällt in den ___.', gaps: [
          { answer: 'Brunnen', hint: 'Le lieu est nommé au début du dernier passage. Hans y voulait de l’eau.' },
        ] },
        { cue: 'Pourquoi Hans poursuit-il sa route plus léger ? Mets le verbe « porter » à l’infinitif.', sentence: 'Hans freut sich, weil er nichts mehr ___ muss.', gaps: [
          { answer: 'tragen', hint: 'Le dernier objet a disparu. Après l’infinitif, le groupe se termine par muss.' },
        ] },
      ],
    },
  },
  {
    id: 'trotzdem',
    menuLabel: 'Échanges',
    titleDe: 'Tauschen und teilen',
    titleFr: 'Échanger, partager et dire « pourtant »',
    image: `${illustrations}/trotzdem.webp`,
    kursbuch: 'ex. 14–16 p. 81 et bilan p. 82',
    arbeitsbuch: 'ex. 13–14 p. 67 et ex. 5 p. 68 (bilan)',
    objective: 'Tu exprimes un résultat surprenant avec trotzdem et tu distingues échanger un objet et l’utiliser en commun.',
    rule: {
      title: 'Trotzdem prend la première place et le verbe suit',
      explanation: 'Trotzdem signifie « pourtant » ou « malgré cela ». Il annonce un résultat qui surprend compte tenu de la première phrase. Quand trotzdem ouvre la deuxième proposition, le verbe conjugué vient juste après, puis le sujet.',
      examples: [
        { label: 'Une suite inattendue', rows: [
          { label: 'Ce qu’on sait', cells: ['Die Lampe ist alt.'] },
          { label: 'Ce qui surprend', cells: [{ text: 'Trotzdem', label: 'première place' }, { text: 'funktioniert', label: 'verbe conjugué', tone: 'verb' }, { text: 'sie', label: 'sujet', tone: 'nominative' }, 'noch.'] },
          { label: 'Avec un verbe séparable', cells: ['Es regnet.', { text: 'Trotzdem', label: 'première place' }, { text: 'findet', label: 'verbe conjugué', tone: 'verb' }, 'der Markt', { text: 'statt.', label: 'particule', tone: 'tail' }] },
        ] },
        { label: 'Échanger ou partager', rows: [
          { label: 'Objet donné et objet reçu', cells: ['Milo tauscht seine Taschenlampe gegen ein Buch.'] },
          { label: 'Un objet utilisé en commun', cells: ['Jara und Lio teilen sich ein Velo.'] },
        ] },
      ],
      links: [
        { label: 'Les connecteurs trotzdem et deshalb', href: '/theorie/syntaxe/trotzdem-deshalb/' },
      ],
    },
    exercise: {
      title: 'Tauschen statt kaufen',
      instruction: 'Lis les notes du marché et complète les phrases.',
      context: [
        { label: 'Milo auf dem Tauschmarkt', text: 'Milo hat wenig Geld und möchte seiner Schwester ein Buch schenken. Er tauscht seine alte Taschenlampe gegen ein Buch. Die Lampe funktioniert noch.' },
        { label: 'Jara und Lio', text: 'Jara und Lio brauchen das Velo an verschiedenen Tagen. Es gehört Jara. Beide benutzen es.' },
        { label: 'Das Geschenk', text: 'Milos Buch ist gebraucht und der Einband ist etwas kaputt. Seine Schwester freut sich, weil es ihr Lieblingsbuch ist.' },
      ],
      items: [
        { cue: 'Milo a peu d’argent. Pourtant, il aimerait offrir un livre. Ajoute le connecteur et möchte.', sentence: 'Milo hat wenig Geld. ___ ___ er seiner Schwester ein Buch schenken.', gaps: [
          { answer: 'Trotzdem', hint: 'Le cadeau arrive malgré le manque d’argent.' },
          { answer: 'möchte', hint: 'Après Trotzdem, place le verbe conjugué avant er.' },
        ] },
        { cue: 'Le livre est d’occasion. Pourtant, la sœur se réjouit. Écris le verbe et le pronom sujet.', sentence: 'Das Buch ist gebraucht. Trotzdem ___ ___ sich.', gaps: [
          { answer: 'freut', hint: 'Place sich freuen après le connecteur, en commençant par le verbe conjugué.' },
          { answer: 'sie', hint: 'Le sujet désigne la sœur. Il vient après le verbe.', variants: ['seine Schwester', 'Milos Schwester'] },
        ] },
        { cue: 'Que reçoit Milo en échange de sa lampe ? Ajoute gegen et le groupe avec l’article indéfini.', sentence: 'Milo tauscht seine Taschenlampe ___.', gaps: [
          { answer: 'gegen ein Buch', hint: 'Milo reçoit le livre. Après gegen, Buch garde le neutre ein.' },
        ] },
        { cue: 'L’ancienne lampe fonctionne encore. Ajoute le verbe et le pronom avant noch.', sentence: 'Die Lampe ist alt. Trotzdem ___ ___ noch.', gaps: [
          { answer: 'funktioniert', hint: 'Cherche le verbe qui signifie fonctionner. Avec die Lampe, il prend -t.' },
          { answer: 'sie', hint: 'Le pronom désigne die Lampe et suit le verbe conjugué.', variants: ['die Lampe'] },
        ] },
        { cue: 'Jara et Lio se servent du même vélo. Conjugue le verbe « partager ».', sentence: 'Jara und Lio ___ sich ein Velo.', gaps: [
          { answer: 'teilen', hint: 'On parle d’un seul vélo utilisé par deux personnes. Le sujet est au pluriel.' },
        ] },
        { cue: 'Il pleut et le marché a tout de même lieu. Sépare stattfinden.', sentence: 'Es regnet. Trotzdem ___ der Tauschmarkt ___.', gaps: [
          { answer: 'findet', hint: 'Le verbe conjugué vient juste après Trotzdem.' },
          { answer: 'statt', hint: 'La particule de stattfinden va à la fin de la proposition.' },
        ] },
        { cue: 'Le livre a une couverture abîmée. Milo l’accepte quand même. Conjugue nehmen.', sentence: 'Der Einband ist kaputt. Trotzdem ___ Milo das Buch.', gaps: [
          { answer: 'nimmt', hint: 'Avec er ou sie, nehmen devient nimmt. Il vient juste après Trotzdem.' },
        ] },
        { cue: 'La lampe est vieille et Milo l’apporte quand même. Sépare mitbringen.', sentence: 'Die Taschenlampe ist alt. Trotzdem ___ Milo sie zum Markt ___.', gaps: [
          { answer: 'bringt', hint: 'Le sujet Milo est à la troisième personne du singulier.' },
          { answer: 'mit', hint: 'La particule séparable va à la fin.' },
        ] },
        { cue: 'Hans rentre sans or. Pourtant, il se réjouit. Complète la deuxième partie avec freuen et le pronom.', sentence: 'Hans kommt ohne Gold nach Hause. Trotzdem ___ er ___.', gaps: [
          { answer: 'freut', hint: 'Place le verbe conjugué juste après Trotzdem.' },
          { answer: 'sich', hint: 'Pour se réjouir avec er, le pronom réflexif est sich.' },
        ] },
        { cue: 'Jara doit utiliser le vélo demain, mais elle le prête aujourd’hui. Conjugue leihen.', sentence: 'Jara braucht das Velo morgen. Trotzdem ___ sie es Lio heute.', gaps: [
          { answer: 'leiht', hint: 'Le verbe de l’action signifie « prêter ».' },
        ] },
        { cue: 'Mira partage ses outils. Complète « avec sa voisine » en utilisant mit et le possessif.', sentence: 'Mira teilt ihre Werkzeuge ___.', gaps: [
          { answer: 'mit ihrer Nachbarin', hint: 'Mira parle de sa propre voisine. Avec mit, le possessif féminin prend -er.' },
        ] },
        { cue: 'Remets ces groupes dans l’ordre en commençant par Trotzdem. Teile · ich · meine Bücher · mit meiner Nachbarin.', sentence: 'Ich lese meine Bücher oft. ___.', gaps: [
          { answer: 'Trotzdem teile ich meine Bücher mit meiner Nachbarin', hint: 'Commence par Trotzdem, puis écris le verbe conjugué et le sujet je.', variants: ['Trotzdem teile ich mit meiner Nachbarin meine Bücher'] },
        ] },
      ],
    },
  },
];
