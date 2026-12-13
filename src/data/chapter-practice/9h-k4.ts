import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/9h-k4';

export const chapterFourPractice: ChapterPart[] = [
  {
    id: 'wuensche',
    menuLabel: 'Vœux',
    titleDe: 'Gute Wünsche',
    titleFr: 'Des vœux pour chaque occasion',
    image: `${illustrations}/wuensche.webp`,
    kursbuch: 'ex. 1 p. 31',
    arbeitsbuch: 'ex. 1 p. 31',
    objective: 'Tu choisis et écris le vœu qui correspond à la situation.',
    rule: {
      title: 'Choisir le bon vœu pour chaque occasion',
      explanation: 'Pour choisir une formule, repère d’abord ce qui arrive à l’autre personne. Apprends chaque souhait entier avec la situation où tu peux le dire.',
      examples: [
        { label: 'Fêter ou féliciter', rows: [
          { label: 'Un anniversaire', cells: ['Herzlichen Glückwunsch zum Geburtstag!', 'Alles Gute!'] },
          { label: 'Pâques', cells: ['Frohe Ostern!'] },
          { label: 'Noël', cells: ['Frohe Weihnachten!'] },
        ] },
        { label: 'Encourager ou souhaiter du bien', rows: [
          { label: 'Avant un test', cells: ['Viel Glück!'] },
          { label: 'À une personne malade', cells: ['Gute Besserung!'] },
          { label: 'Au début d’un repas', cells: ['Guten Appetit!'] },
          { label: 'Avant un départ', cells: ['Gute Reise!'] },
        ] },
      ],
    },
    exercise: {
      title: 'Le bon mot au bon moment',
      instruction: 'Observe l’image ou lis la situation. Écris une formule courte en allemand.',
      supportImage: {
        src: `${illustrations}/wunsch-szenen.webp`,
        alt: 'De gauche à droite, un jeune devant un gâteau aux bougies allumées et un cadeau, un jeune au lit avec un thermomètre, puis un jeune avec une valise et un pictogramme d’avion.',
        caption: 'Les trois premières phrases suivent les scènes de gauche à droite.',
        width: 900,
        height: 300,
      },
      items: [
        { cue: 'Observe la scène de gauche. Adresse un vœu à la personne et nomme l’occasion.', sentence: '___!', gaps: [
          { answer: 'Herzlichen Glückwunsch zum Geburtstag', variants: [
            'Alles Gute zum Geburtstag', 'Alles Liebe zum Geburtstag', 'Ich wünsche dir alles Gute zum Geburtstag',
            'Ich gratuliere dir zum Geburtstag', 'Herzliche Glückwünsche zum Geburtstag', 'Einen schönen Geburtstag',
          ], hint: 'Pour préciser l’occasion, ajoute zum Geburtstag à un vœu de félicitations.' },
        ] },
        { cue: 'Observe la scène du milieu. Écris le vœu propre à cette situation.', sentence: '___!', gaps: [
          { answer: 'Gute Besserung', variants: [
            'Ich wünsche dir gute Besserung', 'Werd bald wieder gesund', 'Werde bald wieder gesund', 'Gute Genesung',
          ], hint: 'Cherche le nom qui vient de besser et qui signifie « rétablissement ».' },
        ] },
        { cue: 'Observe la scène de droite. Formule un vœu pour le trajet.', sentence: '___!', gaps: [
          { answer: 'Gute Reise', variants: ['Eine gute Reise', 'Schöne Reise', 'Ich wünsche dir eine gute Reise', 'Guten Flug',
            'Einen guten Flug', 'Ich wünsche dir einen guten Flug'],
            hint: 'Reise est féminin. Quel adjectif dit que tu lui souhaites un bon voyage ?' },
        ] },
        { cue: 'Ton amie attend le début de son épreuve. Souhaite-lui de la chance ou de la réussite.', sentence: 'Ich habe gleich eine Klassenarbeit. – ___!', gaps: [
          { answer: 'Viel Glück', variants: ['Viel Erfolg', 'Viel Glück bei der Klassenarbeit', 'Viel Erfolg bei der Klassenarbeit',
            'Viel Glück beim Test', 'Viel Erfolg beim Test', 'Ich wünsche dir viel Glück'],
            hint: 'La Klassenarbeit n’a pas commencé. Ton vœu commence par Viel.' },
        ] },
        { cue: 'Les plats sont sur la table. Tu dis « bon appétit » à tout le monde.', sentence: 'Das Essen ist fertig. – ___!', gaps: [
          { answer: 'Guten Appetit', variants: ['Guten Appetit zusammen', 'Ich wünsche euch guten Appetit', 'Ich wünsche euch einen guten Appetit'],
            hint: 'Associe le nom Appetit à l’adjectif de cette formule. Il se termine par -en.' },
        ] },
        { cue: 'Nous sommes le 24 décembre. Écris le vœu propre à cette fête.', sentence: 'Heute ist der 24. Dezember. – ___!', gaps: [
          { answer: 'Frohe Weihnachten', variants: ['Fröhliche Weihnachten', 'Ein frohes Weihnachtsfest', 'Frohes Weihnachtsfest',
            'Ich wünsche dir frohe Weihnachten'], hint: 'Il s’agit de Noël. Le mot est Weihnachten.' },
        ] },
        { cue: 'Au printemps, les enfants cherchent les œufs cachés. Écris le vœu propre à cette fête.', sentence: 'Die Kinder suchen Eier im Garten. – ___!', gaps: [
          { answer: 'Frohe Ostern', variants: ['Fröhliche Ostern', 'Ein frohes Osterfest', 'Frohes Osterfest',
            'Ich wünsche dir frohe Ostern'], hint: 'Le mot allemand pour Pâques est Ostern.' },
        ] },
        { cue: 'Tu termines une carte avec la formule suisse « tout de bon ». Écris le vœu allemand en deux mots.', sentence: 'Herzliche Grüsse und ___!', gaps: [
          { answer: 'alles Gute', hint: 'Associe « tout » et « le bien » dans la formule du chapitre.' },
        ] },
      ],
    },
  },
  {
    id: 'geburtstagskalender',
    menuLabel: 'Dates',
    titleDe: 'Wann hast du Geburtstag?',
    titleFr: 'Les anniversaires et les dates',
    image: `${illustrations}/geburtstagskalender.webp`,
    kursbuch: 'ex. 2–3 p. 32',
    arbeitsbuch: 'ex. 2–4 p. 32',
    objective: 'Tu lis un calendrier et tu dis quand et comment on fête un anniversaire.',
    rule: {
      title: 'Donner une date avec am et un mois avec im',
      explanation: 'Pour un jour précis, écris am, puis le numéro du jour suivi d’un point et le mois. Si tu donnes seulement le mois ou la saison, commence par im.',
      examples: [{
        rows: [
          { label: 'Une date précise', cells: [{ text: 'am 7. Juni', tone: 'time', label: 'Jour + mois' }] },
          { label: 'Le mois', cells: [{ text: 'im Juni', tone: 'time' }] },
          { label: 'La saison', cells: [{ text: 'im Sommer', tone: 'time' }] },
        ],
        note: 'Dans une date écrite en chiffres, le point après le jour marque le nombre ordinal.',
      }],
      links: [{ label: 'Les dates et les rangs', href: '/theorie/grammaire/dates-et-rangs/' }],
    },
    exercise: {
      title: 'Le calendrier du groupe',
      instruction: 'Consulte les fiches et complète. Écris les jours du mois en chiffres.',
      context: [
        { label: 'Nora', text: '3. Mai · zu Hause mit ihrer Familie · Kuchen essen' },
        { label: 'Enis', text: '21. Juli · im Schwimmbad mit seinen Freunden · Saft und Eistee trinken' },
        { label: 'Lina', text: '12. Oktober · im Kino mit ihrer Cousine · zwei Geschenke bekommen' },
        { label: 'Sami', text: '9. Februar · bei seinem Onkel · mit seinen Eltern feiern' },
      ],
      items: [
        { cue: 'Nora donne la date de son anniversaire. Ajoute le petit mot devant la date.', sentence: 'Ich habe ___ Geburtstag.', gaps: [
          { answer: 'am 3. Mai', hint: 'Lis la fiche de Nora. Écris am, le jour avec son point, puis le mois.' },
        ] },
        { cue: 'Donne uniquement le mois de l’anniversaire d’Enis, avec le petit mot de temps.', sentence: 'Enis feiert ___ Geburtstag.', gaps: [
          { answer: 'im Juli', hint: 'Cherche le mois d’Enis. Avec le mois seul, utilise im.' },
        ] },
        { cue: 'Pour Lina, donne la date complète puis le lieu avec im.', sentence: '___ feiert Lina ___.', gaps: [
          { answer: 'Am 12. Oktober', hint: 'Reprends la date de Lina en ajoutant am.' },
          { answer: 'im Kino', hint: 'La fiche indique où Lina se retrouve avec sa cousine.' },
        ] },
        { cue: 'Donne la saison de l’anniversaire de Sami, avec le petit mot de temps.', sentence: 'Sami hat ___ Geburtstag.', gaps: [
          { answer: 'im Winter', hint: 'Februar fait partie de la même saison que Januar.' },
        ] },
        { cue: 'Qui fête son anniversaire au printemps ?', sentence: '___ hat im Frühling Geburtstag.', gaps: [
          { answer: 'Nora', hint: 'Cherche la fête qui tombe en mai.' },
        ] },
        { cue: 'Qui fête son anniversaire en été avec des amis, et où ?', sentence: '___ feiert im Sommer mit Freunden im ___.', gaps: [
          { answer: 'Enis', hint: 'La fête qui a lieu en juillet réunit ses amis.' },
          { answer: 'Schwimmbad', hint: 'Reprends le lieu de la fête d’Enis. Le petit mot im est déjà dans la phrase.' },
        ] },
        { cue: 'Qui partage le gâteau avec sa famille ? Complète la phrase sur Nora.', sentence: 'Bei Nora isst die ___ zusammen Kuchen.', gaps: [
          { answer: 'Familie', hint: 'Les proches qui fêtent avec Nora sont regroupés sous un seul nom féminin.' },
        ] },
        { cue: 'Qu’est-ce que Lina reçoit en double ?', sentence: 'Zum Geburtstag bekommt Lina zwei ___.', gaps: [
          { answer: 'Geschenke', variants: ['Geburtstagsgeschenke'], hint: 'Le verbe bekommen indique ce qu’elle reçoit.' },
        ] },
        { cue: 'Chez Enis, que boit-on en plus du jus ?', sentence: 'Bei Enis trinken die Gäste Saft und ___.', gaps: [
          { answer: 'Eistee', hint: 'Cherche dans la fiche la boisson à base de thé.' },
        ] },
        { cue: 'Donne cette fois la date précise de la fête chez l’oncle de Sami.', sentence: 'Sami feiert ___ bei seinem Onkel.', gaps: [
          { answer: 'am 9. Februar', hint: 'Reprends le jour et le mois de la dernière fiche, avec am.' },
        ] },
      ],
    },
  },
  {
    id: 'einladung',
    menuLabel: 'Invitations',
    titleDe: 'Kommst du zur Party?',
    titleFr: 'Inviter et répondre',
    image: `${illustrations}/einladung.webp`,
    kursbuch: 'ex. 4–5 p. 33',
    arbeitsbuch: 'ex. 5–6 p. 33',
    objective: 'Tu complètes une invitation et tu adaptes ta réponse selon que tu peux venir ou non.',
    rule: {
      title: 'Inviter, accepter ou décliner',
      explanation: 'Donne le jour, l’heure et le lieu quand tu invites. Pour répondre, remercie d’abord, puis dis clairement si tu peux venir.',
      examples: [
        { label: 'Écrire le message', rows: [
          { label: 'Inviter', cells: ['Ich lade dich zu meiner Party ein. Kommst du am Mittwoch um vier zu mir?'] },
          { label: 'Accepter', cells: ['Danke für die Einladung! Ja, ich komme gern.'] },
          { label: 'Décliner avec une raison', cells: ['Danke für die Einladung, aber ich kann leider nicht kommen. Ich muss lernen.'] },
          { label: 'Proposer une autre heure', cells: ['Kann ich auch um fünf kommen?'] },
        ] },
        { label: 'Utiliser einladen et anfangen', rows: [
          { label: 'Inviter', cells: [
            'Ich',
            { text: 'lade', label: 'Verbe', tone: 'verb' },
            'dich zu meiner Party',
            { text: 'ein.', label: 'Particule', tone: 'tail' },
          ] },
          { label: 'Donner l’heure du début', cells: [
            'Die Feier',
            { text: 'fängt', label: 'Verbe', tone: 'verb' },
            'um vier',
            { text: 'an.', label: 'Particule', tone: 'tail' },
          ] },
        ], note: 'Dans ces phrases au présent, le verbe conjugué vient en deuxième position et la particule à la fin.' },
      ],
      links: [{ label: 'Les verbes à particule séparable', href: '/theorie/conjugaison/verbes-separables/' }, { label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' }],
    },
    exercise: {
      title: 'Les messages d’Amira',
      instruction: 'Lis les notes et complète les échanges.',
      context: [
        { label: 'Amira', text: 'Geburtstag am Freitag, 17. Mai · Jugendzentrum · 17 bis 21 Uhr' },
        { label: 'Ben', text: 'kommt gern · bringt Eistee mit' },
        { label: 'Leni', text: 'muss bis 18 Uhr babysitten · kann ab halb sieben kommen' },
        { label: 'Tom', text: 'am Freitag ein Klassenkonzert · kann nicht kommen' },
      ],
      items: [
        { cue: 'Amira invite Ben. Utilise les deux parties du verbe einladen.', sentence: 'Ich ___ dich zu meiner Party ___.', gaps: [
          { answer: 'lade', hint: 'Conjugue laden à la première personne.' },
          { answer: 'ein', hint: 'Remets la particule d’einladen à la fin.' },
        ] },
        { cue: 'Donne l’heure du début sur 24 h, puis termine le verbe anfangen.', sentence: 'Die Party fängt um ___ Uhr ___.', gaps: [
          { answer: '17', variants: ['siebzehn'], hint: 'Cherche la première heure dans la note d’Amira.' },
          { answer: 'an', hint: 'Fängt est déjà conjugué. Il manque la particule.' },
        ] },
        { cue: 'Amira précise le lieu de la fête.', sentence: 'Wir feiern im ___.', gaps: [
          { answer: 'Jugendzentrum', hint: 'Repère le lieu dans la note d’Amira.' },
        ] },
        { cue: 'Amira demande à Ben s’il vient. Écris le verbe kommen et le sujet du.', sentence: '___ zur Party?', gaps: [
          { answer: 'Kommst du', hint: 'Pour une question à laquelle on répond par oui ou non, commence par le verbe.' },
        ] },
        { cue: 'Ben remercie Amira. Écris le possessif du tutoiement et le nom de ce qu’elle lui a envoyé.', sentence: 'Danke für ___.', gaps: [
          { answer: 'deine Einladung', variants: ['deine Geburtstagseinladung', 'deine nette Einladung'],
            hint: 'Ajoute le possessif de du devant Einladung.' },
        ] },
        { cue: 'Ben accepte et dit qu’il vient volontiers.', sentence: 'Ja, ich ___ gern.', gaps: [
          { answer: 'komme', hint: 'Utilise kommen à la première personne.' },
        ] },
        { cue: 'Ben indique ce qu’il apporte. Utilise mitbringen.', sentence: 'Ich ___ Eistee ___.', gaps: [
          { answer: 'bringe', hint: 'Avec ich, le verbe prend ici la terminaison -e.' },
          { answer: 'mit', hint: 'La particule de mitbringen va à la fin.' },
        ] },
        { cue: 'Leni explique son obligation jusqu’à 18 h. Place müssen et ich.', sentence: 'Ich kann erst später kommen. Bis 18 Uhr ___ babysitten.', gaps: [
          { answer: 'muss ich', hint: 'Le groupe Bis 18 Uhr occupe la première place. Place le modal conjugué avant ich.' },
        ] },
        { cue: 'Amira propose à Leni de venir plus tard. Utilise l’impératif de kommen.', sentence: '___ doch später!', gaps: [
          { answer: 'Komm', variants: ['Komme'], hint: 'Amira tutoie Leni. Pars du radical komm-.' },
        ] },
        { cue: 'Tom répond qu’il ne peut malheureusement pas venir.', sentence: 'Ich kann ___ kommen. Ich habe ein Konzert.', gaps: [
          { answer: 'leider nicht', hint: 'Écris d’abord le mot pour « malheureusement », puis celui qui nie venir.' },
        ] },
        { cue: 'Amira conclut son message à Ben. Écris uniquement le jour de la fête.', sentence: 'Bis ___, Ben!', gaps: [
          { answer: 'Freitag', hint: 'Vérifie quel jour Amira fête son anniversaire.' },
        ] },
      ],
    },
  },
  {
    id: 'partygeschichte',
    menuLabel: 'Récit',
    titleDe: 'Auf der Geburtstagsparty',
    titleFr: 'Suivre un récit de fête',
    image: `${illustrations}/partygeschichte.webp`,
    kursbuch: 'ex. 6 p. 34',
    arbeitsbuch: 'ex. 7 p. 34',
    objective: 'Tu remets les événements racontés en ordre et tu repères comment les personnages s’en sortent.',
    rule: {
      title: 'Suivre les étapes grâce aux mots du récit',
      explanation: 'Repère un lieu et une action par étape. Zuerst annonce le début, dann et danach la suite. Après zum Glück, cherche ce qui aide les personnages.',
      examples: [
        { rows: [
          { label: 'Au début', cells: [{ text: 'Zuerst', label: 'D’abord', tone: 'time' }, 'waren wir am Bahnhof.'] },
          { label: 'Le problème', cells: [{ text: 'Dann', label: 'Puis', tone: 'time' }, 'hatten wir kein Ticket.'] },
          { label: 'Ce qui aide', cells: [{ text: 'Zum Glück', label: 'Heureusement' }, 'war der Schalter offen.'] },
        ] },
      ],
    },
    exercise: {
      title: 'Comment sont-ils arrivés à la fête ?',
      instruction: 'Suis le récit de Mira et Sami et complète les étapes.',
      context: [
        { label: 'Mira', text: 'Am Samstag war ich mit Sami auf dem Sportplatz. Wir waren mit dem Fahrrad da. Zuerst war das Wetter schön. Dann kam der Regen und mein Rucksack war ganz nass.' },
        { label: 'Sami', text: 'Danach waren wir am Kiosk. Wir hatten kein Handy dabei. Zum Glück war Miras Tante auch am Kiosk. Sie fuhr uns zu Aylins Geburtstag.' },
        { label: 'Mira', text: 'Bei Aylin waren wir im Garten. Wir hatten viel Spass. Es gab Kuchen und Musik zum Tanzen.' },
      ],
      items: [
        { cue: 'Retrouve le jour et le lieu du début de leur récit.', sentence: 'Am ___ waren Mira und Sami auf dem ___.', gaps: [
          { answer: 'Samstag', variants: ['Sonnabend'], hint: 'Repère le jour avant que le temps change.' },
          { answer: 'Sportplatz', hint: 'Quel lieu Mira cite-t-elle avant le kiosque ?' },
        ] },
        { cue: 'Comment s’étaient-ils déplacés au début, avant l’aide de la tante ?', sentence: 'Am Anfang waren die beiden mit dem ___ unterwegs.', gaps: [
          { answer: 'Fahrrad', variants: ['Velo', 'Rad'], hint: 'Regarde la deuxième phrase de Mira. La tante arrive plus tard.' },
        ] },
        { cue: 'Quel temps faisait-il avant la pluie ?', sentence: 'Am Anfang war das Wetter ___. Dann kam der Regen.', gaps: [
          { answer: 'schön', variants: ['gut', 'sonnig'], hint: 'Relis la phrase qui commence par Zuerst.' },
        ] },
        { cue: 'Quelle affaire de Mira a été mouillée ?', sentence: 'Miras ___ war nach dem Regen ganz nass.', gaps: [
          { answer: 'Rucksack', variants: ['Schulrucksack'], hint: 'Suis le récit de Mira jusqu’au premier problème.' },
        ] },
        { cue: 'Où vont-ils juste après la pluie ?', sentence: 'Danach waren sie am ___.', gaps: [
          { answer: 'Kiosk', hint: 'Sami commence sa partie du récit par Danach.' },
        ] },
        { cue: 'Qu’est-ce qui leur manque pour passer un appel ? Reprends le verbe au passé et l’objet cité.', sentence: 'Am Kiosk ___ sie kein ___ dabei.', gaps: [
          { answer: 'hatten', hint: 'Dans le récit, Sami dit wir. Pour parler des deux, sie au pluriel prend la même forme.' },
          { answer: 'Handy', hint: 'Relis ce que Sami n’a pas avec lui au kiosque.' },
        ] },
        { cue: 'Quel groupe de mots avec Glück annonce une bonne nouvelle ?', sentence: '___ war Miras Tante auch am Kiosk.', gaps: [
          { answer: 'Zum Glück', variants: ['Zum guten Glück'], hint: 'Cette expression veut dire « heureusement » parce qu’un obstacle a été surmonté.' },
        ] },
        { cue: 'À qui renvoie Sie dans la dernière phrase de Sami ?', sentence: 'Miras ___ nahm beide mit zur Party.', gaps: [
          { answer: 'Tante', hint: 'Cherche la personne qui était aussi au kiosque.' },
        ] },
        { cue: 'À la fin, où sont les deux amis chez Aylin ? Utilise sein au passé et indique le lieu.', sentence: 'Bei Aylin ___ die beiden im ___.', gaps: [
          { answer: 'waren', hint: 'Die beiden désigne deux personnes. Utilise sein au prétérit pluriel.' },
          { answer: 'Garten', hint: 'Relis le dernier passage raconté par Mira.' },
        ] },
        { cue: 'Finalement, est-ce qu’ils se sont amusés ? Complète « ils se sont bien amusés ».', sentence: 'Auf der Party hatten Mira und Sami viel ___.', gaps: [
          { answer: 'Spass', variants: ['Freude', 'Vergnügen'], hint: 'Reprends l’expression haben + le mot qui signifie « plaisir ».' },
        ] },
      ],
    },
  },
  {
    id: 'gesundheit',
    menuLabel: 'Santé',
    titleDe: 'Was war los?',
    titleFr: 'Dire où on était et comment on allait',
    image: `${illustrations}/gesundheit.webp`,
    kursbuch: 'ex. 7–9 p. 35',
    arbeitsbuch: 'ex. 8–9 p. 35',
    objective: 'Tu expliques une absence en employant sein ou haben au passé et tu dis comment tu vas aujourd’hui.',
    rule: {
      title: 'Raconter ce qui s’est passé avec war et hatte',
      explanation: 'Pour dire où tu étais ou comment tu te sentais, utilise sein au prétérit. Pour dire ce que tu avais, utilise haben. Compare Ich war krank avec Ich hatte Fieber.',
      table: {
        caption: 'Sein et haben au prétérit',
        columns: ['Sujet', 'sein', 'haben'],
        rows: [
          ['ich', { text: 'war', tone: 'verb' }, { text: 'hatte', tone: 'verb' }],
          ['du', 'warst', 'hattest'],
          ['er / sie / es', 'war', 'hatte'],
          ['wir', 'waren', 'hatten'],
          ['ihr', 'wart', 'hattet'],
          ['sie / Sie', 'waren', 'hatten'],
        ],
      },
      examples: [{
        rows: [
          { label: 'Où j’étais', cells: ['Ich', { text: 'war', tone: 'verb', label: 'sein' }, 'beim Arzt.'] },
          { label: 'Ce que j’avais', cells: ['Ich', { text: 'hatte', tone: 'verb', label: 'haben' }, 'Halsweh.'] },
        ],
        note: 'Pour demander comment la personne va aujourd’hui, tu peux dire Wie geht es dir jetzt?',
      }],
      links: [{ label: 'Le prétérit', href: '/theorie/conjugaison/preterit/' }],
    },
    exercise: {
      title: 'Des nouvelles des absents',
      instruction: 'Complète les échanges avec les formes et les mots qui conviennent.',
      items: [
        { cue: 'Hier, j’étais malade et j’avais mal à la tête. Complète les deux verbes.', sentence: 'Gestern ___ ich krank und ___ Kopfweh.', gaps: [
          { answer: 'war', hint: 'Krank décrit un état. Conjugue sein avec ich.' },
          { answer: 'hatte', hint: 'On a mal à la tête. Conjugue haben avec ich.' },
        ] },
        { cue: 'Demande à un ami où il était hier.', sentence: 'Wo ___ du gestern?', gaps: [
          { answer: 'warst', hint: 'Tu demandes un lieu. Choisis la forme au prétérit de sein avec du.' },
        ] },
        { cue: 'Demande à ton ami s’il avait de la fièvre.', sentence: '___ du Fieber?', gaps: [
          { answer: 'Hattest', hint: 'Il s’agit de ce que ton ami avait. Utilise haben avec du.' },
        ] },
        { cue: 'Sami explique pourquoi Léa était absente. Elle avait mal au ventre.', sentence: 'Léa ___ gestern ___.', gaps: [
          { answer: 'hatte', hint: 'Léa correspond à sie au singulier. Conjugue haben au prétérit.' },
          { answer: 'Bauchweh', variants: ['Bauchschmerzen'], hint: 'Le nom de la partie du corps est Bauch.' },
        ] },
        { cue: 'Amir et Nora étaient tous les deux chez le médecin.', sentence: 'Amir und Nora ___ beide beim Arzt.', gaps: [
          { answer: 'waren', hint: 'Le lieu demande sein. Amir und Nora correspond à sie au pluriel.' },
        ] },
        { cue: 'Demande aux deux amis s’ils avaient tous les deux mal à la tête.', sentence: '___ ihr beide Kopfweh?', gaps: [
          { answer: 'Hattet', hint: 'Tu parles directement à plusieurs personnes. Regarde haben dans la ligne de ihr.' },
        ] },
        { cue: 'Les deux élèves répondent ensemble. Ils disent qu’ils étaient à la maison.', sentence: 'Wir ___ zu Hause.', gaps: [
          { answer: 'waren', hint: 'Zu Hause indique un lieu. Prends la forme de sein pour wir.' },
        ] },
        { cue: 'Ils disent qu’ils avaient un rendez-vous chez le médecin.', sentence: 'Wir ___ einen Termin beim Arzt.', gaps: [
          { answer: 'hatten', hint: 'Pour ce qu’ils avaient, choisis haben. Le sujet est wir.' },
        ] },
        { cue: 'Tu rassures ton ami. Complète avec le mot qui signifie « mieux ».', sentence: 'Heute geht es mir ___.', gaps: [
          { answer: 'besser', variants: ['viel besser', 'schon besser', 'wieder besser', 'etwas besser'],
            hint: 'Pour dire « aller mieux », utilise le comparatif de gut.' },
        ] },
        { cue: 'Tu étais à l’hôpital. Écris le groupe qui indique le lieu.', sentence: 'Wo warst du? – Ich war ___.', gaps: [
          { answer: 'im Krankenhaus', variants: ['im Spital', 'in dem Krankenhaus', 'in dem Spital'],
            hint: 'Utilise im avec le nom de l’hôpital.' },
        ] },
        { cue: 'Tu parles à deux amis. Vous étiez sur le terrain de sport hier. Place sein au passé et ihr.', sentence: 'Gestern ___ auf dem Sportplatz.', gaps: [
          { answer: 'wart ihr', hint: 'Après Gestern, place le verbe avant le sujet. Vérifie la forme de sein avec ihr.' },
        ] },
      ],
    },
  },
  {
    id: 'modalverben',
    menuLabel: 'Modaux',
    titleDe: 'Was darf ich?',
    titleFr: 'Permission, obligation et capacité',
    image: `${illustrations}/modalverben.webp`,
    kursbuch: 'ex. 10–11 p. 36',
    arbeitsbuch: 'ex. 10–11 p. 36',
    objective: 'Tu choisis le bon verbe de modalité et tu le places avec l’infinitif.',
    rule: {
      title: 'Distinguer permission, obligation et capacité',
      explanation: 'Dürfen dit ce qui est permis, müssen ce qui est obligatoire et können ce qu’on sait ou peut faire. Dans une phrase comme Ihr müsst helfen, le modal change avec le sujet. L’infinitif va à la fin.',
      table: {
        caption: 'Les formes au présent',
        columns: ['Sujet', 'dürfen', 'müssen', 'können'],
        rows: [
          ['ich', 'darf', 'muss', 'kann'],
          ['du', 'darfst', 'musst', 'kannst'],
          ['er / sie / es', 'darf', 'muss', 'kann'],
          ['wir', 'dürfen', 'müssen', 'können'],
          ['ihr', 'dürft', 'müsst', 'könnt'],
          ['sie / Sie', 'dürfen', 'müssen', 'können'],
        ],
      },
      examples: [
        { label: 'Choisir le sens', rows: [
          { label: 'Permission', cells: ['Ihr', { text: 'dürft', tone: 'verb' }, 'draussen', { text: 'spielen.', tone: 'verb' }] },
          { label: 'Obligation', cells: ['Ihr', { text: 'müsst', tone: 'verb' }, 'heute', { text: 'helfen.', tone: 'verb' }] },
          { label: 'Interdiction', cells: ['Ihr', { text: 'dürft', tone: 'verb' }, 'heute nicht', { text: 'helfen.', tone: 'verb' }] },
          { label: 'Pas d’obligation', cells: ['Ihr', { text: 'müsst', tone: 'verb' }, 'heute nicht', { text: 'helfen.', tone: 'verb' }] },
        ] },
        { label: 'Placer les verbes', rows: [
          { label: 'Ordre des mots', cells: [
            { text: 'Am Abend', label: '1 · Temps', tone: 'time' }, { text: 'kann', label: '2 · Modal', tone: 'verb' },
            { text: 'ich', label: 'Sujet', tone: 'nominative' }, 'Musik', { text: 'hören.', label: 'Fin · Infinitif', tone: 'verb' },
          ] },
          { label: 'Verbe à particule', cells: ['Am Feiertag', { text: 'muss', tone: 'verb' }, 'ich nicht früh',
            { text: 'aufstehen.', label: 'Infinitif', tone: 'tail' }] },
        ], note: 'À l’infinitif, la particule de aufstehen reste attachée.' },
      ],
      links: [
        { label: 'Les verbes de modalité', href: '/theorie/conjugaison/verbes-de-modalite/' },
        { label: 'La place du modal et de l’infinitif', href: '/theorie/syntaxe/les-phrases-avec-verbe-de-modalite/' },
      ],
    },
    exercise: {
      title: 'Qui peut faire quoi ?',
      instruction: 'Repère le sens et le sujet, puis complète avec les verbes qui conviennent.',
      items: [
        { cue: 'Giulia a la permission de faire la fête dans le jardin.', sentence: 'Giulia ___ im Garten feiern.', gaps: [
          { answer: 'darf', hint: 'Il s’agit d’une autorisation. Conjugue dürfen avec sie au singulier.' },
        ] },
        { cue: 'Après l’école, tu dois aider à la cuisine.', sentence: 'Du ___ nach der Schule in der Küche helfen.', gaps: [
          { answer: 'musst', hint: 'L’action est obligatoire. Conjugue müssen avec du.' },
        ] },
        { cue: 'Aujourd’hui tu n’as pas besoin de rentrer tôt. Écris le modal et la négation.', sentence: 'Heute ___ du ___ früh zu Hause sein.', gaps: [
          { answer: 'musst', hint: 'Pars du verbe qui exprime l’obligation, puis vérifie le sujet du.' },
          { answer: 'nicht', hint: 'Ajoute le mot qui enlève l’obligation.' },
        ] },
        { cue: 'Nous avons le droit de rester plus longtemps au parc.', sentence: 'Wir ___ länger im Park bleiben.', gaps: [
          { answer: 'dürfen', hint: 'Exprime une permission pour wir.' },
        ] },
        { cue: 'Vous savez bien jouer du piano. Écris le modal et le verbe de l’activité.', sentence: 'Ihr ___ gut Klavier ___.', gaps: [
          { answer: 'könnt', hint: 'C’est un savoir-faire. Conjugue können pour ihr.' },
          { answer: 'spielen', hint: 'Le verbe de l’activité reste à l’infinitif en fin de phrase.' },
        ] },
        { cue: 'À neuf heures, Noor est obligé de réviser pour le test.', sentence: 'Um neun Uhr ___ Noor für den Test lernen.', gaps: [
          { answer: 'muss', hint: 'Noor désigne une seule personne. Choisis le modal d’obligation.' },
        ] },
        { cue: 'Pour mon anniversaire, je n’ai pas à ranger ma chambre. Utilise aufräumen.', sentence: 'An meinem Geburtstag ___ ich mein Zimmer nicht ___.', gaps: [
          { answer: 'muss', hint: 'Le mot nicht est déjà dans la phrase. Choisis le modal qui signifie « devoir » avec ich.' },
          { answer: 'aufräumen', hint: 'Après un modal, l’infinitif se met à la fin et garde sa particule.' },
        ] },
        { cue: 'Léa et Milan ont la permission d’inviter leurs amis. Utilise einladen.', sentence: 'Léa und Milan ___ ihre Freunde ___.', gaps: [
          { answer: 'dürfen', hint: 'Exprime l’autorisation pour plusieurs personnes.' },
          { answer: 'einladen', hint: 'Écris le verbe de l’invitation à l’infinitif, en un mot.' },
        ] },
        { cue: 'Au centre de jeunesse, nous avons le droit de rester jusqu’à dix heures. Place dürfen et wir.', sentence: 'Im Jugendzentrum ___ bis zehn Uhr bleiben.', gaps: [
          { answer: 'dürfen wir', hint: 'Le lieu est au début. Place le modal avant le sujet et laisse bleiben à la fin.' },
        ] },
        { cue: 'Vous devez vous lever tôt demain. Utilise aufstehen.', sentence: 'Morgen ___ ihr früh ___.', gaps: [
          { answer: 'müsst', hint: 'Choisis le modal d’obligation pour ihr.' },
          { answer: 'aufstehen', hint: 'Le verbe de l’action garde sa forme d’infinitif.' },
        ] },
        { cue: 'Eli sait bien jouer au baby-foot. C’est une capacité.', sentence: 'Eli ___ gut Tischfussball spielen.', gaps: [
          { answer: 'kann', hint: 'Emploie können à la troisième personne du singulier.' },
        ] },
      ],
    },
  },
  {
    id: 'festplan',
    menuLabel: 'Programme',
    titleDe: 'Wer? Wo? Was? Wann?',
    titleFr: 'Poser les bonnes questions sur une fête',
    image: `${illustrations}/festplan.webp`,
    kursbuch: 'ex. 12–13 p. 37',
    arbeitsbuch: 'ex. 12–13 p. 37',
    objective: 'Tu poses des questions précises sur une fête et tu retrouves les réponses dans le programme.',
    rule: {
      title: 'Choisir la question d’après la réponse attendue',
      explanation: 'Pour lire un programme, pose une question par information. Demande Wann pour le moment, Wo pour le lieu, Wer pour la personne et Was pour l’activité ou l’objet. Avec un verbe séparable, la particule reste à la fin de la question.',
      table: {
        caption: 'Qu’est-ce que je veux savoir ?',
        columns: ['Information', 'Mot interrogatif'],
        rows: [
          [{ text: 'Le moment', lang: 'fr' }, 'Wann?'],
          [{ text: 'Le lieu', lang: 'fr' }, 'Wo?'],
          [{ text: 'La personne', lang: 'fr' }, 'Wer?'],
          [{ text: 'La chose ou l’activité', lang: 'fr' }, 'Was?'],
        ],
      },
      examples: [{
        rows: [
          { label: 'L’heure du début', cells: [
            { text: 'Wann', label: 'Mot interrogatif', tone: 'time' }, { text: 'fängt', label: 'Verbe', tone: 'verb' },
            'der Film', { text: 'an?', label: 'Particule', tone: 'tail' },
          ] },
          { label: 'Qui ?', cells: [
            { text: 'Wer', label: 'Mot interrogatif et sujet', tone: 'nominative' }, { text: 'kommt', label: 'Verbe', tone: 'verb' }, 'ins Kino?',
          ] },
        ],
      }],
      links: [{ label: 'Les questions en allemand', href: '/theorie/syntaxe/les-questions/' }],
    },
    exercise: {
      title: 'Le programme de la fête d’Eli',
      instruction: 'Lis le message. Complète les questions et les réponses.',
      context: [
        { label: 'Eli', text: 'Am 14. September habe ich Geburtstag. Das ist ein Samstag. Die Party fängt um 15 Uhr an und hört um 18 Uhr auf. Bei schönem Wetter feiern wir im Garten. Bei Regen sind wir im Jugendzentrum.' },
        { label: 'Gäste', text: 'Lea, Sami und Nora kommen. Sami bringt Eistee mit und Nora bringt Kuchen mit. Zuerst spielen wir Tischfussball, danach packe ich die Geschenke aus. Zum Schluss essen wir Pizza.' },
      ],
      items: [
        { cue: 'Demande où ils fêtent avec ihr et feiern. Place les deux mots après Wo.', sentence: 'Wo ___?', gaps: [
          { answer: 'feiert ihr', hint: 'Après le mot interrogatif, écris le verbe conjugué, puis le sujet.' },
        ] },
        { cue: 'Demande l’heure du début. Utilise anfangen et complète ses deux parties.', sentence: '___ die Party ___?', gaps: [
          { answer: 'Wann fängt', variants: ['Um wie viel Uhr fängt', 'Um wieviel Uhr fängt', 'Um welche Uhrzeit fängt'],
            hint: 'Choisis une expression interrogative de temps, puis conjugue fangen avec die Party.' },
          { answer: 'an', hint: 'L’infinitif est anfangen. La particule va à la fin.' },
        ] },
        { cue: 'Complète la question sur la fin puis indique l’heure en chiffres.', sentence: '___ hört die Party auf? Um ___ Uhr.', gaps: [
          { answer: 'Wann', variants: ['Um wie viel Uhr', 'Um wieviel Uhr', 'Um welche Uhrzeit'],
            hint: 'Écris le mot ou le groupe de mots qui sert à demander l’heure.' },
          { answer: '18', hint: 'Repère l’heure du verbe aufhören dans le message.' },
        ] },
        { cue: 'Demande qui vient. Écris le mot interrogatif et le verbe kommen.', sentence: '___ zur Party?', gaps: [
          { answer: 'Wer kommt', hint: 'Le mot interrogatif indique une personne et sert de sujet au verbe.' },
        ] },
        { cue: 'Demande qui apporte le gâteau. Utilise mitbringen.', sentence: '___ den Kuchen ___?', gaps: [
          { answer: 'Wer bringt', hint: 'Commence par le mot qui demande une personne, puis conjugue le verbe au singulier.' },
          { answer: 'mit', hint: 'Remets la particule à la fin.' },
        ] },
        { cue: 'Demande ce que Sami apporte. Utilise mitbringen.', sentence: '___ Sami ___?', gaps: [
          { answer: 'Was bringt', hint: 'Quel mot sert à demander une chose ? Place le verbe conjugué juste après.' },
          { answer: 'mit', hint: 'La particule du verbe d’apport se place à la fin.' },
        ] },
        { cue: 'Réponds à la dernière question. Quelle boisson Sami apporte-t-il ?', sentence: 'Sami bringt ___ mit.', gaps: [
          { answer: 'Eistee', hint: 'Dans le message, Sami apporte une boisson et Nora apporte le gâteau.' },
        ] },
        { cue: 'Où la fête se passe-t-elle s’il pleut ?', sentence: 'Bei Regen ist die Party im ___.', gaps: [
          { answer: 'Jugendzentrum', hint: 'Le jardin est réservé au beau temps.' },
        ] },
        { cue: 'Demande quelle activité est prévue en premier. Place machen et wir.', sentence: 'Was ___ zuerst?', gaps: [
          { answer: 'machen wir', hint: 'Après Was, mets le verbe avant le sujet.' },
        ] },
        { cue: 'Après le baby-foot, indique ce qu’Eli fait avec les cadeaux. Utilise auspacken.', sentence: 'Danach ___ Eli die Geschenke ___.', gaps: [
          { answer: 'packt', hint: 'Conjugue packen avec Eli et place-le après Danach.' },
          { answer: 'aus', hint: 'La particule de auspacken termine la phrase.' },
        ] },
        { cue: 'Le gâteau est apporté par Nora. Qu’est-ce qu’on mange à la dernière étape ?', sentence: 'Zum Schluss gibt es ___.', gaps: [
          { answer: 'Pizza', hint: 'Repère ce que le groupe mange après les cadeaux.' },
        ] },
      ],
    },
  },
];
