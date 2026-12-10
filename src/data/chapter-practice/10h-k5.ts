import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/10h-k5';

export const chapterTenFivePractice: ChapterPart[] = [
  {
    id: 'lebensmittel',
    menuLabel: 'Aliments',
    titleDe: 'Was liegt auf dem Buffet?',
    titleFr: 'Reconnaître les aliments et décrire leur goût',
    image: `${illustrations}/lebensmittel.webp`,
    kursbuch: 'ex. 1–2 p. 53',
    arbeitsbuch: 'ex. 1 p. 45',
    objective: 'Tu nommes les aliments d’un buffet, tu les classes et tu décris leur goût à l’aide d’un indice.',
    rule: {
      title: 'Nommer les aliments et décrire leur goût',
      explanation: 'Regroupe les aliments pour retrouver leur nom. Pour décrire un goût, cherche l’indice dans les ingrédients. Après schmeckt, ist ou sind, l’adjectif garde sa forme de base.',
      table: {
        caption: 'Quelques familles d’aliments',
        columns: ['Catégorie', 'Exemples'],
        rows: [
          ['die Getränke', 'der Apfelsaft · das Mineralwasser'],
          ['die Früchte', 'die Birne · die Trauben'],
          ['das Gemüse', 'die Gurke · die Karotte'],
          ['die Süssigkeiten', 'die Schokolade · der Schokokeks'],
        ],
      },
      examples: [
        { rows: [
          { label: 'Beaucoup de piment', cells: ['Die Sauce schmeckt scharf.'] },
          { label: 'Du sel', cells: ['Die Pommes sind salzig.'] },
          { label: 'Du sucre', cells: ['Der Kuchen ist süss.'] },
          { label: 'Du citron', cells: ['Der Zitronensaft schmeckt sauer.'] },
        ] },
      ],
    },
    exercise: {
      title: 'Le buffet à préparer',
      instruction: 'Observe les aliments et lis la note. Complète les phrases.',
      supportImage: {
        src: `${illustrations}/lebensmittel-planche.webp`,
        alt: 'En haut, de gauche à droite, une pomme rouge, un verre de jus avec une tranche d’orange et une carotte. En bas, un morceau de fromage, une tablette de chocolat et un piment rouge.',
        caption: 'Les trois produits du haut sont disponibles pour le pique-nique.',
        width: 840,
        height: 560,
      },
      context: [
        { label: 'Miras Notiz', text: 'Im Käse ist viel Salz. Die Schokolade enthält viel Zucker. Die Sauce für das Buffet enthält viel Chili.' },
      ],
      items: [
        { cue: 'Nomme le fruit en haut à gauche.', sentence: 'Oben links liegt ein ___.', gaps: [
          { answer: 'Apfel', hint: 'C’est une pomme. En allemand, ce fruit est masculin.' },
        ] },
        { cue: 'Quelle boisson est prête pour le pique-nique ? Nomme le jus et précise le fruit.', sentence: 'Noé trinkt ein Glas ___.', gaps: [
          { answer: 'Orangensaft', variants: ['Saft aus Orangen', 'Apfelsinensaft'], hint: 'Observe la tranche d’orange et associe Orange au nom du jus.' },
        ] },
        { cue: 'Quel légume vois-tu dans la rangée du haut ?', sentence: 'Noé nimmt eine ___ mit.', gaps: [
          { answer: 'Karotte', variants: ['Möhre', 'Mohrrübe'], hint: 'C’est le long légume orange, à droite.' },
        ] },
        { cue: 'Classe les carottes et les concombres. Donne le nom qui désigne les légumes.', sentence: 'Karotten und Gurken sind ___.', gaps: [
          { answer: 'Gemüse', hint: 'Regarde le groupe qui contient Gurke dans le rappel.' },
        ] },
        { cue: 'Quel aliment illustré Mira utilise-t-elle pour relever la sauce ?', sentence: 'Mira nimmt ___ für die Sauce.', gaps: [
          { answer: 'Chili', variants: ['eine Chili', 'einen Chili', 'eine Chilischote'], hint: 'Le piment est en bas à droite. Son nom figure à la fin de la note.' },
        ] },
        { cue: 'Quel goût le sel donne-t-il au fromage ? Écris l’adjectif.', sentence: 'Der Käse schmeckt ___.', gaps: [
          { answer: 'salzig', hint: 'Le mot vient de Salz. Après schmeckt, l’adjectif garde sa forme de base.' },
        ] },
        { cue: 'Quel goût le sucre donne-t-il au chocolat ? Écris l’adjectif.', sentence: 'Die Schokolade ist ___.', gaps: [
          { answer: 'süss', hint: 'La note indique viel Zucker. Pense à l’adjectif qui signifie « sucré ».' },
        ] },
        { cue: 'Déduis le goût de la sauce à partir de ce que Mira y a mis.', sentence: 'Die Sauce schmeckt ___.', gaps: [
          { answer: 'scharf', variants: ['pikant'], hint: 'La sauce contient du piment. Cherche l’adjectif qui signifie « piquant ».' },
        ] },
        { cue: 'Classe les raisins et les pommes. Donne le nom de leur groupe au pluriel.', sentence: 'Trauben und Äpfel sind ___.', gaps: [
          { answer: 'Früchte', hint: 'Cherche au pluriel le mot qui signifie « fruits ».' },
        ] },
        { cue: 'À la dégustation, Mira veut goûter le fromage. Écris le verbe à l’infinitif.', sentence: 'Mira möchte den Käse ___.', gaps: [
          { answer: 'probieren', variants: ['kosten', 'verkosten'], hint: 'Le verbe du chapitre commence par pro-. Après möchte, il reste à l’infinitif.' },
        ] },
      ],
    },
  },
  {
    id: 'geschmack',
    menuLabel: 'Goûts',
    titleDe: 'Das schmeckt mir!',
    titleFr: 'Dire ce qu’on aime et ce qu’on trouve trop fort',
    image: `${illustrations}/geschmack.webp`,
    kursbuch: 'ex. 3 p. 54',
    arbeitsbuch: 'ex. 2 p. 46',
    objective: 'Tu exprimes une préférence ou un refus et tu accordes schmeckt ou schmecken avec l’aliment.',
    rule: {
      title: 'Dire ce qu’on aime avec mögen ou schmecken',
      explanation: 'Avec mögen, la personne est le sujet. Avec schmecken, l’aliment est le sujet. Regarde s’il y en a un ou plusieurs pour choisir schmeckt ou schmecken. Mir veut dire « à moi », dir « à toi ».',
      examples: [
        { label: 'Accorder le verbe', rows: [
          { label: 'La personne aime', cells: [
            { text: 'Ich', label: 'Sujet', tone: 'nominative' },
            { text: 'mag', label: 'Verbe', tone: 'verb' },
            'die Suppe.',
          ] },
          { label: 'Un aliment plaît', cells: [
            { text: 'Mir', label: 'À moi', tone: 'dative' },
            { text: 'schmeckt', label: 'Verbe', tone: 'verb' },
            { text: 'die Suppe.', label: 'Sujet singulier', tone: 'nominative' },
          ] },
          { label: 'Plusieurs aliments plaisent', cells: [
            { text: 'Mir', label: 'À moi', tone: 'dative' },
            { text: 'schmecken', label: 'Verbe', tone: 'verb' },
            { text: 'die Tomaten.', label: 'Sujet pluriel', tone: 'nominative' },
          ] },
        ] },
        { label: 'Préciser ses goûts', rows: [
          { label: 'Ce que je préfère manger', cells: ['Am liebsten esse ich Reis.'] },
          { label: 'Ce que je trouve le meilleur', cells: ['Am besten schmeckt mir der Kuchen.'] },
          { label: 'Ce que je n’aime pas du tout', cells: ['Die Sauce schmeckt mir gar nicht.'] },
          { label: 'Trop piquant à mon goût', cells: ['Die Sauce ist mir zu scharf.'] },
          { label: 'Ce que je ne peux pas manger', cells: ['Ich darf keine Nüsse essen.'] },
        ] },
      ],
      links: [{ label: 'Les pronoms mir et dir', href: '/theorie/grammaire/les-pronoms-personnels/' }],
    },
    exercise: {
      title: 'Deux passeports du goût',
      instruction: 'Lis les deux avis. Complète selon la personne qui parle.',
      context: [
        { label: 'Mira', text: 'Nudeln esse ich am liebsten. Das Brot hier mag ich auch. Für mich ist zu viel Chili in der Suppe. Nüsse darf ich wegen meiner Allergie nicht essen.' },
        { label: 'Noé', text: 'Fisch esse ich sehr gern. Gurken mag ich gar nicht. Den Käse finde ich zu salzig.' },
      ],
      items: [
        { cue: 'Mira dit ce qu’elle préfère. Commence par la formule « le plus volontiers ».', sentence: '___ esse ich Nudeln.', gaps: [
          { answer: 'Am liebsten', hint: 'La formule se trouve dans la première phrase de Mira. Elle vient avant esse ich.' },
        ] },
        { cue: 'Décris le goût des pâtes pour Mira avec schmecken.', sentence: 'Nudeln ___ Mira besonders gut.', gaps: [
          { answer: 'schmecken', hint: 'Le verbe s’accorde avec Nudeln, qui est au pluriel.' },
        ] },
        { cue: 'Mira dit que le pain lui plaît. Choisis la forme du verbe d’après Brot.', sentence: 'Mir ___ das Brot hier auch.', gaps: [
          { answer: 'schmeckt', hint: 'Le pain est l’aliment. Das Brot est au singulier.' },
        ] },
        { cue: 'Mira dit que la soupe est trop piquante pour elle. Complète avec le pronom au datif.', sentence: 'Die Suppe ist ___ zu scharf.', gaps: [
          { answer: 'mir', hint: 'Mira parle d’elle-même. Cherche le pronom qui signifie ici « pour moi ».' },
        ] },
        { cue: 'Mira précise ce qu’elle ne peut pas manger. Écris « pas de noix » avec keine.', sentence: 'Ich darf ___ essen.', gaps: [
          { answer: 'keine Nüsse', hint: 'Le nom au pluriel figure dans le passeport de Mira.' },
        ] },
        { cue: 'Noé dit que les concombres ne lui plaisent pas du tout. Reprends sa formule de négation.', sentence: 'Die Gurken schmecken mir ___.', gaps: [
          { answer: 'gar nicht', variants: ['überhaupt nicht'], hint: 'Le petit mot qui renforce nicht est dans l’avis de Noé.' },
        ] },
        { cue: 'Noé trouve le fromage trop salé. Complète avec « trop » et le goût.', sentence: 'Der Käse ist mir ___.', gaps: [
          { answer: 'zu salzig', hint: 'Reprends la fin de la phrase de Noé. Zu précède l’adjectif.' },
        ] },
        { cue: 'Demande à Noé s’il trouve le poisson bon. Tu le tutoies.', sentence: 'Schmeckt ___ der Fisch?', gaps: [
          { answer: 'dir', hint: 'Pour dire « à toi » avec schmeckt, emploie le pronom au datif de du.' },
        ] },
        { cue: 'Noé répond à la première personne avec mögen. Complète le début de sa réponse.', sentence: '___ Fisch.', gaps: [
          { answer: 'Ich mag', hint: 'Noé parle de son goût pour le poisson. Choisis la forme de mögen avec ich.' },
        ] },
        { cue: 'Noé dit que le poisson est ce qu’il trouve le meilleur. Écris le verbe et « à moi ».', sentence: 'Am besten ___ der Fisch.', gaps: [
          { answer: 'schmeckt mir', hint: 'Le verbe vient juste après Am besten. Il s’accorde avec der Fisch. Ajoute ensuite mir.' },
        ] },
      ],
    },
  },
  {
    id: 'essgewohnheiten',
    menuLabel: 'Datif',
    titleDe: 'Bei wem und mit wem?',
    titleFr: 'Choisir le datif pour parler des repas en famille',
    image: `${illustrations}/essgewohnheiten.webp`,
    kursbuch: 'ex. 4 p. 54–55 et ex. 5 p. 55',
    arbeitsbuch: 'ex. 3–4 p. 46, ex. 5–7 p. 47 et ex. 8 p. 48',
    objective: 'Tu repères ce qui demande le datif et tu accordes le déterminant possessif selon le nom qui suit.',
    rule: {
      title: 'Choisir la terminaison du possessif au datif',
      explanation: 'Dans bei meiner Tante, mein indique de quelle tante on parle et -er marque le féminin au datif.',
      steps: [
        { label: 'Repère le datif.', text: 'Il suit aus, bei, mit, nach, seit, von et zu. Avec schmecken, gehören et geben, demande Wem? (« À qui ? »).' },
        { label: 'Choisis le début du possessif.', text: 'Zara dit mein-. Quand tu parles de sa tante, tu dis ihr-.' },
        { label: 'Ajoute la terminaison.', text: 'Cherche dans le tableau le genre ou le pluriel du nom.' },
      ],
      table: {
        caption: 'Exemples avec mit',
        columns: ['Genre ou nombre', 'Forme au datif'],
        rows: [
          [{ text: 'Masculin · -em', lang: 'fr' }, { text: 'mit meinem Bruder', tone: 'dative' }],
          [{ text: 'Neutre · -em', lang: 'fr' }, { text: 'mit meinem Kind', tone: 'dative' }],
          [{ text: 'Féminin · -er', lang: 'fr' }, { text: 'mit meiner Tante', tone: 'dative' }],
          [{ text: 'Pluriel · -en', lang: 'fr' }, { text: 'mit meinen Freunden', tone: 'dative' }],
        ],
      },
      examples: [
        { label: 'Je suis chez elle ou j’y vais', rows: [
          { label: 'Bei · chez qui je suis', cells: ['Ich esse', { text: 'bei meiner Tante.', label: 'Datif', tone: 'dative' }] },
          { label: 'Zu · chez qui je vais', cells: ['Ich gehe', { text: 'zu meiner Tante.', label: 'Datif', tone: 'dative' }] },
        ] },
        { label: 'Changer de possesseur', rows: [
          { label: 'Ma sœur', cells: ['Ich koche mit meiner Schwester.'] },
          { label: 'Sa sœur à lui', cells: ['Samir kocht mit seiner Schwester.'] },
          { label: 'Sa sœur à elle', cells: ['Zara kocht mit ihrer Schwester.'] },
        ], note: 'Avec un pluriel au datif, Freunde devient Freunden. Eltern se termine déjà par -n.' },
      ],
      links: [
        { label: 'Accorder les déterminants possessifs', href: '/theorie/grammaire/les-pronoms-possessifs/' },
        { label: 'Les prépositions qui demandent le datif', href: '/theorie/grammaire/les-prepositions/' },
      ],
    },
    exercise: {
      title: 'Chez qui déjeune-t-on ?',
      instruction: 'Lis les témoignages. Complète avec le groupe qui convient au datif.',
      context: [
        { label: 'Zara', text: 'Meine Tante wohnt in der Nähe der Schule. Ich esse nach dem Unterricht oft bei ihr. Am Freitag koche ich mit meinem Bruder. Er mag die Suppe.' },
        { label: 'Samir', text: 'Meine Grosseltern wohnen gleich neben der Schule. Mittags gehe ich oft zu ihnen. Dort esse ich mit ihnen. Der rote Becher gehört meiner Schwester.' },
      ],
      items: [
        { cue: 'Chez qui Zara mange-t-elle ? Écris « sa tante » en parlant de Zara.', sentence: 'Zara isst oft bei ___.', gaps: [
          { answer: 'ihrer Tante', hint: 'On parle de la tante de Zara, donc ihr-. Après bei, le féminin prend -er.' },
        ] },
        { cue: 'Avec qui Zara cuisine-t-elle ? Écris « son frère » en parlant de Zara.', sentence: 'Zara kocht am Freitag mit ___.', gaps: [
          { answer: 'ihrem Bruder', hint: 'Choisis ihr- pour Zara et la terminaison du masculin au datif.' },
        ] },
        { cue: 'À qui la soupe plaît-elle ? Zara répond elle-même avec « mon frère ».', sentence: 'Die Suppe schmeckt ___.', gaps: [
          { answer: 'meinem Bruder', hint: 'Zara parle de son propre frère. Avec schmeckt, la personne est au datif.' },
        ] },
        { cue: 'Chez qui Samir se rend-il à midi ? Donne la préposition et le groupe avec sein-.', sentence: 'Samir geht mittags ___.', gaps: [
          { answer: 'zu seinen Grosseltern', hint: 'Il va chez eux. Utilise zu et la terminaison -en pour le possessif au pluriel.' },
        ] },
        { cue: 'Chez qui Samir mange-t-il une fois arrivé ? Donne la préposition et le groupe avec sein-.', sentence: 'Samir isst ___.', gaps: [
          { answer: 'bei seinen Grosseltern', hint: 'Il est déjà chez eux. Choisis bei et le possessif au pluriel.' },
        ] },
        { cue: 'À qui appartient le gobelet rouge dont parle Samir ? Écris « à sa sœur » avec le possessif.', sentence: 'Der rote Becher gehört ___.', gaps: [
          { answer: 'seiner Schwester', hint: 'Le propriétaire se met au datif après gehört. Utilise sein- et la terminaison du féminin.' },
        ] },
        { cue: 'Complète « après le cours » avec l’article de der Unterricht.', sentence: 'Ich esse nach ___ bei Oma.', gaps: [
          { answer: 'dem Unterricht', hint: 'Après nach, der devient dem au masculin.' },
        ] },
        { cue: 'Écris « un mois » avec un article pour dire depuis quand le groupe mange à la cantine.', sentence: 'Wir essen seit ___ in der Kantine.', gaps: [
          { answer: 'einem Monat', hint: 'Monat est masculin. Après seit, l’article indéfini prend -em.' },
        ] },
        { cue: 'Noé cuisine avec ses amis. Écris « ses amis » avec sein-.', sentence: 'Noé kocht mit ___.', gaps: [
          { answer: 'seinen Freunden', hint: 'Avec mit et un pluriel, écris seinen et ajoute -n à Freunde.' },
        ] },
        { cue: 'La recette vient de notre tante. Écris « notre tante » après von.', sentence: 'Das Rezept ist von ___.', gaps: [
          { answer: 'unserer Tante', hint: 'Pars de unser-. Après von, Tante prend la forme du féminin au datif.' },
        ] },
        { cue: 'Le fromage vient de Suisse. Écris die Schweiz à la forme demandée par aus.', sentence: 'Der Käse kommt aus ___.', gaps: [
          { answer: 'der Schweiz', hint: 'Après aus, l’article féminin die devient der.' },
        ] },
        { cue: 'Demande à un camarade s’il donne le sel à sa sœur. Écris « à ta sœur ».', sentence: 'Gibst du ___ bitte das Salz?', gaps: [
          { answer: 'deiner Schwester', hint: 'Avec geben, la personne qui reçoit est au datif. Tu t’adresses à du, donc pars de dein-.' },
        ] },
      ],
    },
  },
  {
    id: 'fastfood',
    menuLabel: 'Fastfood',
    titleDe: 'Ist das gesund?',
    titleFr: 'Lire des données sur les aliments',
    image: `${illustrations}/fastfood.webp`,
    kursbuch: 'ex. 6–7 p. 56',
    arbeitsbuch: 'ex. 9 p. 48',
    objective: 'Tu vérifies une affirmation à l’aide des chiffres d’un texte et tu interprètes la légende de la pyramide.',
    rule: {
      title: 'Comparer des aliments à partir de chiffres ou d’une légende',
      explanation: 'Pour comparer des produits, relève la même mesure pour des portions de même taille. Dans la pyramide, retrouve la famille de l’aliment, puis lis la fréquence dans la légende.',
      examples: [
        { label: 'Comparer des portions', rows: [
          { label: 'Les chiffres', cells: ['Die Suppe hat 4 g Fett. Die Quiche hat 11 g Fett.'] },
          { label: 'Plus de … que', cells: ['Die Quiche hat', { text: 'mehr Fett als', label: 'Comparaison' }, 'die Suppe.'] },
          { label: 'Moins de … que', cells: ['Die Suppe hat', { text: 'weniger Fett als', label: 'Comparaison' }, 'die Quiche.'] },
        ], note: 'Pour comparer le sucre, relève de la même façon les deux chiffres du sucre.' },
        { label: 'Lire une fréquence', rows: [
          { label: 'Le groupe', cells: ['Getränke ohne Zucker'] },
          { label: 'Ce que dit la légende', cells: ['regelmässig'] },
          { label: 'Le conseil', cells: ['Man soll regelmässig Getränke ohne Zucker trinken.'] },
        ] },
      ],
      links: [
        { label: 'Comparer avec mehr et weniger', href: '/theorie/grammaire/le-comparatif/' },
        { label: 'Justifier avec weil', href: '/theorie/syntaxe/weil/' },
      ],
    },
    exercise: {
      title: 'Que dit le dossier de la cantine ?',
      instruction: 'Lis le dossier et la légende. Complète ce que les documents disent.',
      context: [
        { label: 'Kantinen-Check', text: 'Heute gibt es zwei Portionen von je 250 Gramm. Das Sandwich mit Käse hat 18 g Fett. Das Reisgericht mit Gemüse hat 7 g Fett. In der Limonade ist Zucker. Im Mineralwasser ist kein Zucker.' },
        { label: 'Iman', text: 'In der Pause habe ich wenig Zeit. Deshalb finde ich das Sandwich praktisch. Zum Essen nehme ich Mineralwasser.' },
      ],
      map: {
        name: 'Drei Stufen der Lebensmittelpyramide',
        note: 'Les trois lignes reprennent des groupes étudiés dans le Kursbuch.',
        columns: ['Stufe', 'Beispiele', 'Wie oft?'],
        rows: [
          ['Unten', 'Wasser und Tee ohne Zucker', 'regelmässig'],
          ['In der Mitte', 'Früchte und Gemüse', 'jeden Tag'],
          ['Oben', 'Limonade und Schokolade', 'seltener und in kleinen Mengen'],
        ],
      },
      items: [
        { cue: 'Vérifie que les portions ont le même poids. Donne le nombre en chiffres.', sentence: 'Die beiden Portionen wiegen je ___ Gramm.', gaps: [
          { answer: '250', hint: 'Cherche le nombre écrit après von je, qui signifie ici « chacune ».' },
        ] },
        { cue: 'Quel plat contient plus de graisse ? Reprends le nom du dossier.', sentence: 'Das ___ hat mehr Fett als das Reisgericht.', gaps: [
          { answer: 'Sandwich mit Käse', variants: ['Käsesandwich'], hint: 'Compare les 18 g et les 7 g. Le nombre le plus élevé correspond à l’autre plat.' },
        ] },
        { cue: 'Fais la comparaison dans l’autre sens. Écris « moins de graisse que ».', sentence: 'Das Reisgericht hat ___ das Sandwich.', gaps: [
          { answer: 'weniger Fett als', hint: 'Indique d’abord la quantité, puis Fett et le mot qui introduit la comparaison.' },
        ] },
        { cue: 'Quelle quantité mesure-t-on avec les 7 g et les 18 g ?', sentence: 'Das Reisgericht hat 7 g ___.', gaps: [
          { answer: 'Fett', hint: 'Relis le mot qui suit l’unité g dans le dossier.' },
        ] },
        { cue: 'Quelle différence le texte signale-t-il entre la limonade et l’eau ?', sentence: 'Limonade hat mehr ___ als Mineralwasser.', gaps: [
          { answer: 'Zucker', hint: 'Cherche le nom de ce qui se trouve dans la limonade.' },
        ] },
        { cue: 'Pourquoi Iman trouve-t-elle le sandwich pratique ? Termine avec wenig Zeit et haben.', sentence: 'Iman findet das Sandwich praktisch, weil sie in der Pause ___.', gaps: [
          { answer: 'wenig Zeit hat', hint: 'Iman dit qu’elle a peu de temps. Accorde haben avec sie et place-le à la fin après weil.' },
        ] },
        { cue: 'Au repas, quelle boisson du groupe du bas Iman choisit-elle ?', sentence: 'Iman trinkt ___ zum Essen.', gaps: [
          { answer: 'Mineralwasser', variants: ['Wasser'], hint: 'Croise la dernière phrase d’Iman avec le groupe indiqué tout en bas.' },
        ] },
        { cue: 'Quels aliments le document place-t-il avec les légumes ? Donne le groupe au pluriel.', sentence: 'In der Mitte stehen Gemüse und ___.', gaps: [
          { answer: 'Früchte', hint: 'Lis le nom qui accompagne Gemüse dans la ligne In der Mitte.' },
        ] },
        { cue: 'Dans la légende, quel mot décrit la fréquence pour la limonade ?', sentence: 'Laut Grafik trinkt man Limonade ___.', gaps: [
          { answer: 'seltener', variants: ['selten', 'nur selten'], hint: 'Prends le mot de fréquence de l’étage du haut, avant und.' },
        ] },
        { cue: 'Pourquoi l’eau figure-t-elle parmi les boissons sans sucre ? Termine avec Zucker et haben.', sentence: 'Mineralwasser passt zur unteren Stufe, weil es ___.', gaps: [
          { answer: 'keinen Zucker hat', hint: 'Utilise la forme de kein pour le complément de hat. Après weil, le verbe va à la fin.' },
        ] },
      ],
    },
  },
  {
    id: 'kantine',
    menuLabel: 'Cantine',
    titleDe: 'Mittagspause in der Schule',
    titleFr: 'Donner un avis et justifier sa réponse',
    image: `${illustrations}/kantine.webp`,
    kursbuch: 'ex. 8 p. 57',
    arbeitsbuch: 'ex. 9 p. 48 et ex. 13 p. 50',
    objective: 'Tu reprends un avis sur la cantine, tu y réponds poliment et tu relies une opinion à sa raison.',
    rule: {
      title: 'Donner un avis, le justifier et réagir',
      explanation: 'Ich finde, dass introduit ton avis. Avec weil, cite un détail concret qui justifie ton choix. Après dass et weil, le verbe conjugué se place à la fin.',
      examples: [
        { label: 'Donner une raison', rows: [
          { label: 'L’avis', cells: [
            'Ich finde, dass die Kantine praktisch',
            { text: 'ist.', label: 'Verbe final', tone: 'verb' },
          ] },
          { label: 'La raison', cells: [
            'Ich esse dort, weil ich mit meinen Freunden',
            { text: 'essen kann.', label: 'Infinitif puis modal', tone: 'verb' },
          ] },
        ] },
        { label: 'Réagir à un avis', rows: [
          { label: 'Je suis d’accord', cells: ['Das finde ich auch.'] },
          { label: 'J’ajoute une réserve', cells: ['Ja, aber ich finde, dass es dort zu laut ist.'] },
          { label: 'Je propose autre chose', cells: ['Eine Alternative ist der Schulhof.'] },
        ] },
      ],
      links: [
        { label: 'Formuler un avis avec dass', href: '/theorie/syntaxe/dass/' },
        { label: 'Donner une raison avec weil', href: '/theorie/syntaxe/weil/' },
      ],
    },
    exercise: {
      title: 'Où manger à midi ?',
      instruction: 'Lis les avis. Complète les réponses de la discussion.',
      context: [
        { label: 'Zara', text: 'Ich esse gern in der Kantine. Dort kann ich mit meinen Freundinnen essen. Das Essen ist manchmal zu salzig.' },
        { label: 'Noé', text: 'Ich esse lieber draussen. In der Kantine ist es laut. Im Hof kann ich in Ruhe essen.' },
        { label: 'Samir', text: 'Ich finde die Kantine praktisch. Dort bin ich gerne mit den anderen zusammen. Aber heute nehme ich ein Sandwich von zu Hause mit.' },
        { label: 'Heute', text: 'Die Mittagspause dauert nur zwanzig Minuten.' },
      ],
      items: [
        { cue: 'Samir donne son avis. Commence par « Je trouve que » en utilisant finden.', sentence: '___ die Kantine praktisch ist.', gaps: [
          { answer: 'Ich finde, dass', hint: 'Écris le sujet et le verbe conjugué, puis une virgule suivie de dass.' },
        ] },
        { cue: 'Rapporte la réserve de Zara. Écris « est trop salé » avec le verbe à la fin.', sentence: 'Zara meint, dass das Essen manchmal ___.', gaps: [
          { answer: 'zu salzig ist', hint: 'Écris le groupe du goût après manchmal et termine par ist.' },
        ] },
        { cue: 'Pourquoi Zara aime-t-elle manger à la cantine ? Termine avec essen et können.', sentence: 'Zara isst gern dort, weil sie dort mit ihren Freundinnen ___.', gaps: [
          { answer: 'essen kann', hint: 'Le modal s’accorde avec sie et termine le groupe avec weil. Essen reste à l’infinitif.' },
        ] },
        { cue: 'Qu’est-ce qui gêne Noé à la cantine ? Reprends son adjectif et le verbe sein.', sentence: 'Noé isst lieber im Hof, weil es in der Kantine ___.', gaps: [
          { answer: 'laut ist', variants: ['zu laut ist'], hint: 'Noé parle du bruit. Après weil, place le verbe après l’adjectif.' },
        ] },
        { cue: 'Tu partages l’avis de Samir. Complète « Moi aussi, je trouve ça » avec finden.', sentence: '___ auch.', gaps: [
          { answer: 'Das finde ich', hint: 'Das reprend tout l’avis de Samir. Mets le verbe conjugué juste après.' },
        ] },
        { cue: 'Noé propose la cour comme autre possibilité. Quel nom du rappel signifie « solution de remplacement » ?', sentence: 'Eine ___ ist der Schulhof.', gaps: [
          { answer: 'Alternative', hint: 'Cherche le mot féminin du chapitre qui ressemble au français.' },
        ] },
        { cue: 'Tu comprends l’avis de Zara et tu ajoutes ta réserve. Complète avec aber et trouver.', sentence: 'Ja, ___, dass es dort zu laut ist.', gaps: [
          { answer: 'aber ich finde', hint: 'Après aber, place le sujet ich puis le verbe finden conjugué.' },
        ] },
        { cue: 'Qu’est-ce que Samir apporte aujourd’hui ? Donne le nom avec son article.', sentence: 'Heute bringt Samir ___ von zu Hause mit.', gaps: [
          { answer: 'ein Sandwich', hint: 'Samir a prévu autre chose que son repas habituel à la cantine.' },
        ] },
        { cue: 'Avec wenig Zeit, explique pourquoi manger quelque chose de rapide peut être pratique aujourd’hui.', sentence: 'Ein Sandwich ist heute praktisch, weil wir ___.', gaps: [
          { answer: 'wenig Zeit haben', hint: 'Aujourd’hui, la pause dure vingt minutes. Place la forme de haben pour wir à la fin.' },
        ] },
        { cue: 'Donne l’avis de quelqu’un qui apprécie de pouvoir manger avec le groupe. Complète avec essen et können.', sentence: 'Ich finde es gut, dass wir in der Kantine zusammen ___.', gaps: [
          { answer: 'essen können', hint: 'Dans le groupe après dass, le modal conjugué avec wir suit l’infinitif.' },
        ] },
      ],
    },
  },
  {
    id: 'einkaufen',
    menuLabel: 'Achats',
    titleDe: 'Das nehme ich!',
    titleFr: 'Accorder l’adjectif après un article défini',
    image: `${illustrations}/einkaufen.webp`,
    kursbuch: 'ex. 9 p. 57',
    arbeitsbuch: 'ex. 10 p. 48 et ex. 11 p. 49',
    objective: 'Tu désignes un produit précis et tu choisis la terminaison de son adjectif au nominatif ou à l’accusatif.',
    rule: {
      title: 'Accorder l’adjectif après der, die ou das',
      explanation: 'Pour accorder l’adjectif devant un nom, regarde l’article et le nombre. Après die, il faut distinguer une chose et plusieurs choses.',
      table: {
        caption: 'Au nominatif et à l’accusatif',
        columns: ['Article dans la phrase', 'Terminaison', 'Exemple'],
        rows: [
          [{ text: 'der, die, das au singulier', lang: 'fr' }, '-e', 'der heisse Tee'],
          [{ text: 'den au masculin', lang: 'fr' }, '-en', { text: 'den heissen Tee', tone: 'accusative' }],
          [{ text: 'die au pluriel', lang: 'fr' }, '-en', 'die roten Tomaten'],
        ],
      },
      examples: [
        { label: 'Der ou den ?', rows: [
          { label: 'Le thé est le sujet', cells: [
            { text: 'Der heisse Tee', label: 'Sujet', tone: 'nominative' },
            'steht auf dem Tisch.',
          ] },
          { label: 'Le thé est ce que j’achète', cells: [
            'Ich nehme',
            { text: 'den heissen Tee.', label: 'Objet', tone: 'accusative' },
          ] },
        ] },
        { label: 'Die au singulier et au pluriel', rows: [
          { label: 'Une tomate', cells: [
            'Ich nehme',
            { text: 'die rote Tomate.', label: 'Féminin singulier', tone: 'accusative' },
          ] },
          { label: 'Plusieurs tomates', cells: [
            'Ich nehme',
            { text: 'die roten Tomaten.', label: 'Pluriel', tone: 'accusative' },
          ] },
          { label: 'Après ist', cells: ['Die Tomate ist rot.'] },
        ], note: 'Quand l’adjectif se trouve après ist ou sind, il garde la forme de base.' },
      ],
      links: [{ label: 'Les tableaux de l’accord des adjectifs', href: '/theorie/grammaire/les-adjectifs/' }],
    },
    exercise: {
      title: 'Deux versions sur chaque étal',
      instruction: 'Observe les produits. Complète l’adjectif ou le groupe entier selon la consigne.',
      supportImage: {
        src: `${illustrations}/einkauf-planche.webp`,
        alt: 'Rangée du haut, de gauche à droite, un bol de riz blanc, un pain clair et deux pommes vertes. Rangée du bas, un bol de riz rouge, un pain foncé et deux pommes rouges.',
        caption: 'En haut, riz blanc, pain clair et pommes vertes. En bas, riz rouge, pain foncé et pommes rouges.',
        width: 840,
        height: 560,
      },
      context: [{ label: 'Am anderen Stand', text: 'Auf Zaras Liste stehen auch Tee (schwarz), Milch (frisch), Nudeln (gelb) und ein Brötchen (warm).' }],
      items: [
        { cue: 'Nomme le riz en haut à gauche avec son article défini et sa couleur.', sentence: '___ steht oben links.', gaps: [
          { answer: 'Der weisse Reis', hint: 'Le riz est le sujet. Pars de der Reis et ajoute -e à l’adjectif de couleur.' },
        ] },
        { cue: 'Tu choisis le riz du bas. Écris le groupe complet avec l’article défini et sa couleur.', sentence: 'Ich nehme ___.', gaps: [
          { answer: 'den roten Reis', hint: 'Le riz rouge est ce que tu prends. Au masculin, utilise den et la terminaison -en.' },
        ] },
        { cue: 'Le pain de la rangée du haut est clair. Complète avec hell.', sentence: 'Das ___ Brot liegt oben in der Mitte.', gaps: [
          { answer: 'helle', hint: 'Brot est neutre. Avec das au nominatif, l’adjectif prend -e.' },
        ] },
        { cue: 'Tu achètes le pain du bas. Écris le groupe complet avec l’article défini et dunkel.', sentence: 'Wir kaufen ___.', gaps: [
          { answer: 'das dunkle Brot', hint: 'Das garde sa forme à l’accusatif. La base dunkl- prend -e.' },
        ] },
        { cue: 'Nomme les pommes en haut à droite avec leur article et leur couleur.', sentence: '___ liegen oben rechts.', gaps: [
          { answer: 'Die grünen Äpfel', hint: 'Le groupe est au pluriel. L’adjectif prend -en après die.' },
        ] },
        { cue: 'Tu préfères les pommes du bas. Écris le groupe complet avec l’article défini et la couleur.', sentence: 'Ich kaufe lieber ___.', gaps: [
          { answer: 'die roten Äpfel', hint: 'Même à l’accusatif, die au pluriel est suivi d’un adjectif en -en.' },
        ] },
        { cue: 'Décris le lait de la liste. Écris frisch après ist.', sentence: 'Die Milch auf der Liste ist ___.', gaps: [
          { answer: 'frisch', hint: 'Après ist, écris la forme de base de l’adjectif.' },
        ] },
        { cue: 'Zara désigne le lait qu’elle achète. Complète avec frisch dans le groupe nominal.', sentence: 'Ich nehme die ___ Milch.', gaps: [
          { answer: 'frische', hint: 'L’adjectif est avant le nom. Après die au féminin singulier, il prend -e.' },
        ] },
        { cue: 'À l’autre étal, Zara achète le thé de sa liste. Écris l’adjectif de couleur.', sentence: 'Zara kauft den ___ Tee.', gaps: [
          { answer: 'schwarzen', hint: 'La liste indique schwarz. Après den au singulier, ajoute -en.' },
        ] },
        { cue: 'Localise le même thé. Quelle forme prend schwarz après der ?', sentence: 'Der ___ Tee steht neben dem Zucker.', gaps: [
          { answer: 'schwarze', hint: 'Le thé est maintenant sujet. Der est suivi d’un adjectif en -e.' },
        ] },
        { cue: 'Zara utilise les pâtes choisies sur sa liste. Écris l’adjectif de couleur qui convient.', sentence: 'Die ___ Nudeln sind für den Salat.', gaps: [
          { answer: 'gelben', hint: 'Nudeln est au pluriel. Ajoute -en à la couleur entre parenthèses.' },
        ] },
        { cue: 'Zara prend le petit pain chaud et le thé noir. Accorde warm et schwarz.', sentence: 'Sie kauft das ___ Brötchen und den ___ Tee.', gaps: [
          { answer: 'warme', hint: 'Brötchen est neutre. Après das, l’adjectif garde -e à l’accusatif.' },
          { answer: 'schwarzen', hint: 'Tee est masculin. Après den, l’adjectif prend -en.' },
        ] },
      ],
    },
  },
  {
    id: 'fruehstueck',
    menuLabel: 'Matin',
    titleDe: 'Was gibt es zum Frühstück?',
    titleFr: 'Comparer quatre petits-déjeuners',
    image: `${illustrations}/fruehstueck.webp`,
    kursbuch: 'ex. 10 p. 58',
    arbeitsbuch: 'ex. 12 p. 49 et ex. 13 p. 50',
    objective: 'Tu identifies qui mange quoi le matin et tu utilises zum Frühstück et bei uns gibt es pour rapporter une habitude.',
    rule: {
      title: 'Présenter les habitudes du petit-déjeuner',
      explanation: 'Dans un témoignage, associe la personne, le moment et les aliments. Utilise bei uns gibt es pour dire ce qu’on sert chez soi. Avec zum Frühstück au début, place le verbe juste après.',
      examples: [
        { label: 'Parler de son petit-déjeuner', rows: [
          { label: 'Ce qu’on sert chez nous', cells: ['Bei uns gibt es oft Brot mit Käse.'] },
          { label: 'Ce que je mange', cells: [
            { text: 'Zum Frühstück', label: 'Moment', tone: 'time' },
            { text: 'esse', label: 'Verbe', tone: 'verb' },
            { text: 'ich', label: 'Sujet', tone: 'nominative' },
            'Brot.',
          ] },
          { label: 'Ce qu’une autre personne boit', cells: [
            { text: 'Zum Frühstück', label: 'Moment', tone: 'time' },
            { text: 'trinkt', label: 'Verbe', tone: 'verb' },
            { text: 'Lina', label: 'Sujet', tone: 'nominative' },
            'Kakao.',
          ] },
        ] },
        { label: 'Lire le lieu et la fréquence', rows: [
          { label: 'Le pays sans article', cells: ['Luca wohnt in Italien.'] },
          { label: 'Le pays avec article', cells: ['Elif wohnt in der Türkei.'] },
          { label: 'Fréquence', cells: ['Ich frühstücke oft früh. Meistens esse ich Brot.'] },
        ] },
      ],
      links: [{ label: 'La place du verbe conjugué', href: '/theorie/syntaxe/la-place-du-verbe-principal/' }],
    },
    exercise: {
      title: 'Le carnet des petits-déjeuners',
      instruction: 'Lis les quatre témoignages. Complète les informations et les phrases.',
      context: [
        { label: 'Luca · Italien', text: 'Bei uns in Turin gibt es oft ein Croissant. Dazu trinke ich Kakao. Mein Vater trinkt Espresso.' },
        { label: 'Linh · Vietnam', text: 'Meine Familie in Hanoi frühstückt oft warm. Bei uns gibt es morgens Reisnudelsuppe mit Huhn. Ich trinke dazu Tee.' },
        { label: 'Elif · Türkei', text: 'Bei uns in Izmir gibt es zum Frühstück Brot, Käse, Oliven und Tee. Ich esse gern Gurken dazu.' },
        { label: 'Maya · Kanada', text: 'Am Sonntag macht meine Familie Pfannkuchen. Dazu gibt es Ahornsirup. An Schultagen frühstücke ich früh und esse meistens Brot.' },
      ],
      items: [
        { cue: 'Qui prend souvent un petit-déjeuner chaud ? Donne le prénom.', sentence: '___ isst zum Frühstück oft etwas Warmes.', gaps: [
          { answer: 'Linh', hint: 'Cherche la famille qui commence la journée avec une soupe.' },
        ] },
        { cue: 'À Hanoï, quel est le plat du matin ? Donne le type de soupe et ce qu’il y a dedans.', sentence: 'Bei Linh gibt es morgens ___.', gaps: [
          { answer: 'Reisnudelsuppe mit Huhn', variants: ['eine Reisnudelsuppe mit Huhn'], hint: 'Le nom composé commence par Reisnudel-. La viande suit mit.' },
        ] },
        { cue: 'Dans quel pays Elif vit-elle ? Écris le groupe entier avec in et l’article du pays.', sentence: 'Elif wohnt ___.', gaps: [
          { answer: 'in der Türkei', hint: 'On écrit die Türkei. Pour répondre à « où ? » après in, l’article devient der.' },
        ] },
        { cue: 'Quelle boisson trouve-t-on sur la table de la famille d’Elif ?', sentence: 'Bei Elif gibt es Brot, Käse, Oliven und ___.', gaps: [
          { answer: 'Tee', hint: 'Regarde le dernier aliment de la première phrase d’Elif.' },
        ] },
        { cue: 'Que boit Luca avec son croissant ?', sentence: 'Luca trinkt zum Frühstück ___.', gaps: [
          { answer: 'Kakao', hint: 'Repère ce que Luca boit lui-même. Son père choisit l’espresso.' },
        ] },
        { cue: 'Rapporte ce qu’Elif mange volontiers. Écris le verbe essen et le sujet dans le bon ordre.', sentence: 'Zum Frühstück ___ gerne Gurken.', gaps: [
          { answer: 'isst Elif', hint: 'Zum Frühstück vient en premier. Mets ensuite la forme de essen pour Elif, puis son prénom.' },
        ] },
        { cue: 'Maya présente ce qu’il y a chez elle le dimanche. Complète la formule avec es.', sentence: 'Bei uns ___ am Sonntag Pfannkuchen.', gaps: [
          { answer: 'gibt es', hint: 'Maya commence par Chez nous. Le verbe de es gibt vient en deuxième position.' },
        ] },
        { cue: 'Qu’est-ce qui accompagne les crêpes de Maya ?', sentence: 'Zu den Pfannkuchen gibt es ___.', gaps: [
          { answer: 'Ahornsirup', hint: 'Le mot qui suit gibt es dans la deuxième phrase de Maya signifie « sirop d’érable ».' },
        ] },
        { cue: 'Les jours de classe, à quelle fréquence Maya mange-t-elle du pain ?', sentence: 'Maya isst an Schultagen ___ Brot.', gaps: [
          { answer: 'meistens', variants: ['meist'], hint: 'Reprends le mot qui veut dire « la plupart du temps » dans son témoignage.' },
        ] },
        { cue: 'Quel plat des fiches pourrait goûter quelqu’un qui aime les soupes ? Donne le nom de la soupe.', sentence: 'Ich möchte die ___ probieren, weil ich Suppen mag.', gaps: [
          { answer: 'Reisnudelsuppe', variants: ['Reisnudelsuppe mit Huhn'], hint: 'Cherche le plat chaud du témoignage de Linh.' },
        ] },
      ],
    },
  },
  {
    id: 'rezept',
    menuLabel: 'Recette',
    titleDe: 'Apfelpfannkuchen für alle',
    titleFr: 'Lire les quantités et suivre une recette',
    image: `${illustrations}/rezept.webp`,
    kursbuch: 'ex. 11–12 p. 59',
    arbeitsbuch: 'ex. 14 p. 50 et ex. 15 p. 51',
    objective: 'Tu vérifies les ingrédients et leurs quantités, puis tu identifies et reformules les étapes de préparation.',
    rule: {
      title: 'Lire une recette et reconnaître les verbes d’action',
      explanation: 'Dans Zutaten, relève ensemble l’aliment, la quantité et l’unité. Dans Zubereitung, cherche zuerst et dann pour l’ordre, puis wenn pour savoir à quel moment passer à l’étape suivante.',
      examples: [
        { label: 'Quantités et étapes', rows: [
          { label: 'Les quantités', cells: ['150 g Mehl · 200 ml Milch · eine Prise Salz'] },
          { label: 'L’ordre', cells: ['Zuerst Mehl und Salz mischen. Dann die Milch dazugeben.'] },
          { label: 'Le signal pour continuer', cells: [
            'Wenn das Öl heiss',
            { text: 'ist,', label: 'Verbe de la condition', tone: 'verb' },
            'kommt der Teig in die Pfanne.',
          ] },
        ], note: 'Avec wenn, le verbe conjugué termine le groupe qui donne la condition.' },
        { label: 'Infinitif ou verbe conjugué ?', rows: [
          { label: 'Dans la recette', cells: ['Die Milch', { text: 'dazugeben.', label: 'Infinitif en un mot', tone: 'verb' }] },
          { label: 'Je décris mon action', cells: [
            'Ich',
            { text: 'gebe', label: 'Verbe conjugué', tone: 'verb' },
            'die Milch',
            { text: 'dazu.', label: 'Particule finale', tone: 'verb' },
          ] },
          { label: 'Je dis ce qu’il faut faire', cells: [
            'Ich muss die Milch',
            { text: 'dazugeben.', label: 'Infinitif en un mot', tone: 'verb' },
          ] },
        ], note: 'Umdrehen suit le même modèle. Compare Ich drehe den Pfannkuchen um et Ich muss den Pfannkuchen umdrehen.' },
      ],
      links: [
        { label: 'La place du verbe avec wenn', href: '/theorie/syntaxe/wenn/' },
        { label: 'Construire une phrase avec un modal', href: '/theorie/syntaxe/les-phrases-avec-verbe-de-modalite/' },
      ],
    },
    exercise: {
      title: 'Vérifie la recette de Noé',
      instruction: 'Lis la recette et la note. Complète les quantités et les actions.',
      context: [
        { label: 'Zutaten', text: '180 g Mehl, 250 ml Milch, zwei Eier, ein Apfel, eine Prise Salz und etwas Öl.' },
        { label: 'Zuerst', text: 'Mehl, Eier und Salz in eine Schüssel geben und mischen. Dann die Milch langsam dazugeben. Den Apfel in kleine Stücke schneiden und unter den Teig mischen.' },
        { label: 'In der Pfanne', text: 'Etwas Öl in der Pfanne heiss machen. Für jeden Pfannkuchen etwas Teig in die Pfanne geben. Wenn die Unterseite goldbraun ist, den Pfannkuchen umdrehen und auch die zweite Seite backen.' },
        { label: 'Noé', text: 'Ich habe alle Zutaten auf den Tisch gelegt. Im Karton ist nur ein Ei.' },
      ],
      items: [
        { cue: 'Quelle masse de farine faut-il ? Donne le nombre en chiffres.', sentence: 'Für den Teig braucht man ___ Gramm Mehl.', gaps: [
          { answer: '180', hint: 'Regarde le nombre écrit devant g Mehl dans la liste.' },
        ] },
        { cue: 'Combien de lait faut-il ? Écris le nombre et l’unité.', sentence: 'Man braucht ___ Milch.', gaps: [
          { answer: '250 ml', variants: ['250ml', '250 Milliliter'], hint: 'Regarde l’unité utilisée pour le lait. La farine, elle, se mesure en grammes.' },
        ] },
        { cue: 'Quelle petite quantité de sel faut-il ? Écris le groupe avec son article.', sentence: 'Man braucht nur ___ Salz.', gaps: [
          { answer: 'eine Prise', hint: 'La recette indique une pincée. Le mot est dans la liste et dans le rappel.' },
        ] },
        { cue: 'Quelle action réunit la farine, les œufs et le sel avant d’ajouter le lait ? Conjugue le verbe.', sentence: 'Zuerst ___ man Mehl, Eier und Salz.', gaps: [
          { answer: 'mischt', variants: ['vermischt'], hint: 'Cherche le verbe qui veut dire « mélanger » dans la première étape et conjugue-le avec man.' },
        ] },
        { cue: 'Que faut-il faire du lait à la deuxième étape ? Reprends le verbe en un mot.', sentence: 'Dann die Milch langsam ___.', gaps: [
          { answer: 'dazugeben', variants: ['hinzugeben', 'zugeben', 'hinzufügen'], hint: 'La recette demande d’ajouter le lait au mélange. Reprends l’infinitif écrit après langsam.' },
        ] },
        { cue: 'Noé décrit cette même action avec ich. Complète le début du verbe dont dazu est à la fin.', sentence: 'Ich ___ die Milch dazu.', gaps: [
          { answer: 'gebe', hint: 'Avec ich, le verbe principal de dazugeben devient gebe. Dazu est déjà à sa place.' },
        ] },
        { cue: 'Sous quelle forme faut-il ajouter la pomme à la pâte ?', sentence: 'Den Apfel in kleine ___ schneiden.', gaps: [
          { answer: 'Stücke', hint: 'Reprends le nom qui signifie « morceaux », au pluriel.' },
        ] },
        { cue: 'Dans quel ustensile chauffe-t-on l’huile ?', sentence: 'Das Öl kommt in die ___.', gaps: [
          { answer: 'Pfanne', variants: ['Bratpfanne'], hint: 'C’est la poêle. Elle apparaît dans le titre et la première phrase de l’étape de cuisson.' },
        ] },
        { cue: 'À quoi voit-on qu’il faut retourner la crêpe ? Écris le groupe « est doré » en allemand.', sentence: 'Wenn die Unterseite ___, dreht man den Pfannkuchen um.', gaps: [
          { answer: 'goldbraun ist', variants: ['braun ist'], hint: 'Reprends la couleur de l’étape de cuisson et place ist à la fin après wenn.' },
        ] },
        { cue: 'Avant de cuire le second côté, que doit-on faire ? Écris le verbe à l’infinitif.', sentence: 'Man muss den Pfannkuchen ___.', gaps: [
          { answer: 'umdrehen', variants: ['wenden', 'umwenden'], hint: 'Le verbe du texte signifie « retourner ». Après muss, garde son infinitif en un mot.' },
        ] },
        { cue: 'Noé annonce qu’il retourne la crêpe. Complète avec la particule séparée de umdrehen.', sentence: 'Ich drehe den Pfannkuchen ___.', gaps: [
          { answer: 'um', hint: 'Umdrehen se sépare ici. La première partie de l’infinitif va en fin de phrase.' },
        ] },
        { cue: 'Compare la liste et ce que Noé a posé sur la table. Qu’est-ce qui manque encore ?', sentence: 'Für den Teig fehlt Noé noch ___.', gaps: [
          { answer: 'ein Ei', variants: ['1 Ei'], hint: 'La liste demande deux œufs. Combien y en a-t-il dans la boîte ?' },
        ] },
      ],
    },
  },
  {
    id: 'traditionen',
    menuLabel: 'Fêtes',
    titleDe: 'Essen mit Tradition',
    titleFr: 'Relier une fête, un plat et une tradition',
    image: `${illustrations}/traditionen.webp`,
    kursbuch: 'ex. 13 p. 60',
    arbeitsbuch: 'ex. 16–17 p. 51',
    objective: 'Tu relies un témoignage à un moment et à un plat, puis tu utilises le contexte pour comprendre des mots régionaux.',
    rule: {
      title: 'Comprendre des mots régionaux grâce au contexte',
      explanation: 'Repère la fête ou le moment, puis relève un indice près du mot inconnu. Un verbe indique parfois le type de repas. Une description ou un autre nom peut préciser l’aliment.',
      examples: [
        { label: 'Relier une occasion à un plat', rows: [
          { label: 'La phrase', cells: ['Am Neujahrstag kommt meine Familie zusammen. Zum Essen gibt es Suppe.'] },
          { label: 'Le moment', cells: [{ text: 'Am Neujahrstag', label: 'Quand ?', tone: 'time' }] },
          { label: 'Le repas', cells: [{ text: 'Suppe', label: 'Qu’est-ce qu’on mange ?' }] },
        ] },
        { label: 'Passer à l’allemand standard', rows: [
          { label: 'Le contexte', cells: ['Am Morgen frühstücken wir. Zum Zmorge gibt es ein Gipfeli.'] },
          { label: 'Le repas', cells: [{ text: 'Zmorge → Frühstück', label: 'Indice · frühstücken' }] },
          { label: 'L’aliment', cells: [{ text: 'Gipfeli → Croissant', label: 'Mot régional et équivalent' }] },
        ], note: 'Le verbe frühstücken permet d’identifier le repas. Pour un aliment, cherche aussi un ingrédient, une description ou un autre nom.' },
      ],
    },
    exercise: {
      title: 'Carnet de fêtes et de spécialités',
      instruction: 'Lis les témoignages. Relie chaque tradition à ses indices.',
      context: [
        { label: 'Vor Weihnachten', text: 'Im Advent backen wir Guetzli. Die Kekse haben bei uns Sternform. Zum Dekorieren schmelzen wir dunkle Schokolade. Meine Schwester sagt dazu Schoggi.' },
        { label: 'Ein Brunch im Frühling', text: 'Am Ostersonntag gibt es bei uns einen Brunch. Beim Eiertütschen stossen zwei Personen ihre gekochten Eier mit der Spitze aneinander.' },
        { label: 'Bei Oma', text: 'An der Fasnacht gibt es bei Oma Fasnachtschüechli. Das Gebäck ist ganz dünn. Zum Schluss kommt Puderzucker darauf.' },
        { label: 'Bei Nils in Deutschland', text: 'Sonntags um 15 Uhr kommen oft Gäste. Bei Nils gibt es dann Kaffee und Apfelkuchen.' },
      ],
      items: [
        { cue: 'Le texte donne le nom standard des Guetzli. Écris-le au pluriel.', sentence: 'Auf Hochdeutsch heissen Guetzli ___.', gaps: [
          { answer: 'Kekse', variants: ['Plätzchen'], hint: 'Le même aliment est repris dans la phrase qui décrit la forme d’étoile.' },
        ] },
        { cue: 'Que désigne Schoggi dans le témoignage ? Donne le nom standard de l’ingrédient.', sentence: 'Zum Dekorieren nimmt die Familie ___.', gaps: [
          { answer: 'Schokolade', variants: ['dunkle Schokolade'], hint: 'Repère l’ingrédient que la famille fait fondre avant de décorer les biscuits.' },
        ] },
        { cue: 'À quelle fête est associé le brunch de printemps ? Donne le nom de la fête.', sentence: 'Diesen Brunch gibt es bei der Familie an ___.', gaps: [
          { answer: 'Ostern', hint: 'Le jour est Ostersonntag. Garde seulement le nom de la fête.' },
        ] },
        { cue: 'Avec quoi joue-t-on à Eiertütschen ? Donne le nom au pluriel.', sentence: 'Die beiden Personen stossen ihre ___ aneinander.', gaps: [
          { answer: 'Eier', variants: ['gekochten Eier'], hint: 'Le nom de l’aliment se trouve au début du mot Eiertütschen.' },
        ] },
        { cue: 'Quelle pâtisserie fine mange-t-on chez la grand-mère ? Reprends le nom donné dans sa fiche.', sentence: 'Bei Oma gibt es an der Fasnacht ___.', gaps: [
          { answer: 'Fasnachtschüechli', variants: ['Fasnachtsküchlein', 'Fastnachtsküchlein'], hint: 'Le nom de la pâtisserie commence par le nom de la fête.' },
        ] },
        { cue: 'Chez Nils, à quel moment de la journée les invités arrivent-ils ? Écris le groupe entier.', sentence: '___ kommen bei Nils die Gäste.', gaps: [
          { answer: 'Am Nachmittag', variants: ['Am Sonntagnachmittag', 'Sonntagnachmittags', 'Nachmittags'], hint: 'Il est 15 heures. En allemand, Nachmittag désigne ce moment.' },
        ] },
        { cue: 'Quel gâteau sert-on avec le café chez Nils ? Donne le nom précis.', sentence: 'Zum Kaffee gibt es ___.', gaps: [
          { answer: 'Apfelkuchen', variants: ['einen Apfelkuchen'], hint: 'Le nom du gâteau est composé d’un fruit et du mot Kuchen.' },
        ] },
        { cue: 'Retrouve le nom de cette spécialité suisse à partir de sa description.', sentence: 'Man taucht Brot in warmen Käse. Das Gericht heisst ___.', gaps: [
          { answer: 'Käsefondue', variants: ['Fondue'], hint: 'Le plat porte le même nom en français. Käse précise le type de fondue.' },
        ] },
        { cue: 'Noé a noté « Zum Zmorge essen wir Gipfeli ». Complète en allemand standard.', sentence: 'Zum ___ essen wir Croissants.', gaps: [
          { answer: 'Frühstück', hint: 'Zmorge est le repas du matin montré dans le rappel.' },
        ] },
        { cue: 'Sur une liste de marché, Rüebli désigne les longues racines orange. Écris leur nom standard au pluriel.', sentence: 'Auf Hochdeutsch sagt man ___.', gaps: [
          { answer: 'Karotten', variants: ['Möhren', 'Mohrrüben'], hint: 'Retrouve le légume orange du buffet de la première partie.' },
        ] },
      ],
    },
  },
  {
    id: 'plakat',
    menuLabel: 'Affiche',
    titleDe: 'Kann man das Plakat gut lesen?',
    titleFr: 'Revoir un brouillon d’affiche',
    image: `${illustrations}/plakat.webp`,
    kursbuch: 'ex. 14 p. 61',
    arbeitsbuch: 'ex. 3 et 5 p. 52 (réinvestissement)',
    objective: 'Tu examines un brouillon et tu relies chaque amélioration à la lisibilité, au thème ou à l’ordre des informations.',
    rule: {
      title: 'Relire une affiche comme son lecteur',
      explanation: 'À distance, vérifie si on comprend le sujet. De près, vérifie que les titres, les textes et les images vont ensemble. Une esquisse permet de les déplacer facilement avant de coller.',
      examples: [
        { label: 'Faire ressortir le sujet', rows: [
          { label: 'Repérer le thème', cells: [
            'Der Titel steht oben und ist gross.',
            { text: 'Le titre annonce le sujet d’un coup d’œil.', lang: 'fr' },
          ] },
          { label: 'Vérifier que le texte se lit', cells: ['Auf hellem Papier liest man dunkle Schrift gut.'] },
          { label: 'Relier le texte et l’image', cells: ['Zum Foto vom Frühstück passt die Überschrift «Brot und Tee».'] },
        ] },
        { label: 'Mettre les idées en ordre', rows: [
          { label: 'Nommer les rubriques', cells: ['Zuerst: Das Fest. Danach: Das Gebäck.'] },
          { label: 'Reconnaître les rubriques', cells: ['Eine Farbe pro Aspekt.'] },
          { label: 'Avant de coller', cells: ['Die Gruppe macht eine Skizze.'] },
        ], note: 'Dans une Skizze, place les titres et les images sur un brouillon. Quand tout se lit dans l’ordre, tu peux les placer sur l’affiche.' },
      ],
    },
    exercise: {
      title: 'Le brouillon « Essen an der Fasnacht »',
      instruction: 'Examine le brouillon et son plan. Complète les remarques pour l’améliorer.',
      context: [
        { label: 'Plan der Gruppe', text: 'Unser Thema ist Essen an der Fasnacht. Zuerst erklären wir das Fest. Danach stellen wir das Gebäck vor. Wir zeichnen die Plätze für alle Texte und Bilder zuerst auf ein Blatt. Erst danach kleben wir.' },
      ],
      map: {
        name: 'Entwurf der Gruppe',
        note: 'Compare les éléments numérotés avec le plan annoncé par la classe.',
        columns: ['Was sieht man?'],
        rows: [
          ['Der Titel steht unten und ist sehr klein.'],
          ['Ein Foto zeigt Fasnachtschüechli neben der Liste der Zutaten.'],
          ['Ein langer Text erklärt die Regeln für ein Fussballspiel.'],
          ['Die Kästen „Das Fest“ und „Das Gebäck“ sind beide rot.'],
          ['Die Schrift ist schwarz. Das Papier ist weiss.'],
        ],
      },
      items: [
        { cue: 'Le titre est trop petit pour être lu de loin. Écris l’adjectif contraire de klein.', sentence: 'Der Titel soll ___ sein.', gaps: [
          { answer: 'gross', variants: ['grösser'], hint: 'Pense au mot qui signifie « grand ». Après sein, garde l’adjectif seul.' },
        ] },
        { cue: 'Dans le rappel, quel emplacement permet de voir le titre en premier ?', sentence: 'Der Titel steht gut sichtbar ___.', gaps: [
          { answer: 'oben', variants: ['ganz oben', 'oben auf dem Plakat'], hint: 'Prends le contraire de unten, l’emplacement choisi dans le brouillon.' },
        ] },
        { cue: 'Quel aliment voit-on sur la photo que le groupe peut garder pour son thème ?', sentence: 'Das passende Foto zeigt ___.', gaps: [
          { answer: 'Fasnachtschüechli', variants: ['Fasnachtsküchlein', 'Fastnachtsküchlein'], hint: 'Garde le visuel qui montre le plat présenté dans le brouillon.' },
        ] },
        { cue: 'Quel élément du brouillon va avec la photo du plat ? Donne le nom de la liste.', sentence: 'Das Bild und die ___ gehören zusammen.', gaps: [
          { answer: 'Zutatenliste', variants: ['Liste der Zutaten', 'Liste mit den Zutaten', 'Liste mit Zutaten'], hint: 'Ce document dit de quoi on a besoin pour faire la pâtisserie.' },
        ] },
        { cue: 'De quoi parle le texte qui s’éloigne du thème ? Reprends le groupe qui suit erklärt die.', sentence: 'Der lange Text über die ___ passt nicht zum Thema.', gaps: [
          { answer: 'Regeln für ein Fussballspiel', variants: ['Fussballregeln', 'Regeln eines Fussballspiels'], hint: 'Regarde l’élément 3. Il concerne les règles d’un sport.' },
        ] },
        { cue: 'Une couleur par idée aide à lire les rubriques. Quel mot du rappel désigne chaque aspect ?', sentence: 'Eine Farbe passt zu einem ___.', gaps: [
          { answer: 'Aspekt', hint: 'Relis l’exemple « Une couleur par idée » pour retrouver le nom.' },
        ] },
        { cue: 'La fête occupe la première rubrique. Introduis la seconde avec le mot du plan pour « ensuite ».', sentence: '___ stellen wir das Gebäck vor.', gaps: [
          { answer: 'Danach', variants: ['Dann', 'Erst danach'], hint: 'Dans le plan, regarde le premier mot qui suit Zuerst erklären wir das Fest.' },
        ] },
        { cue: 'Qu’est-ce qui est facile à lire grâce au papier blanc et à la couleur noire ?', sentence: 'Auf hellem Papier kann man die schwarze ___ gut lesen.', gaps: [
          { answer: 'Schrift', hint: 'Le mot qui désigne l’écriture se trouve dans l’élément 5.' },
        ] },
        { cue: 'Comment s’appelle le dessin préparatoire que le groupe fait avant de coller ?', sentence: 'Die Gruppe macht zuerst eine ___.', gaps: [
          { answer: 'Skizze', variants: ['Entwurfsskizze', 'Vorzeichnung'], hint: 'Le mot est dans l’onglet sur l’ordre des idées, dans la ligne « Avant de coller ».' },
        ] },
        { cue: 'Dans quelle rubrique places-tu « Es ist dünn und süss » ? Écris le titre qui convient.', sentence: 'Die passende Überschrift ist ___.', gaps: [
          { answer: 'Das Gebäck', variants: ['„Das Gebäck“', '« Das Gebäck »'], hint: 'La phrase décrit le plat. Cherche son titre dans l’élément 4 du brouillon.' },
        ] },
      ],
    },
  },
];
