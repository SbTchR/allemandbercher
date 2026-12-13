import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/11h-k1';

export const chapterElevenOnePractice: ChapterPart[] = [
  {
    id: 'eigenschaften',
    menuLabel: 'Qualités',
    titleDe: 'Eigenschaften, Stärken und Schwächen',
    titleFr: 'Décrire une personne à partir de ce qu’elle fait',
    image: `${illustrations}/eigenschaften.webp`,
    kursbuch: 'ex. 1 p. 7 et ex. 3 p. 8',
    arbeitsbuch: 'ex. 1 p. 7 et ex. 1 p. 14 (bilan)',
    objective: 'Tu reconnais une qualité à partir d’une situation et distingues ce que quelqu’un sait faire, ce qu’il est et ce qu’il a.',
    rule: {
      title: 'Choisir le bon mot à partir d’un comportement',
      explanation: 'Cherche d’abord ce que la personne fait concrètement. Elle collabore facilement, elle aide quelqu’un ou elle continue malgré la fatigue. À partir de cet indice, choisis une qualité et formule-la avec ich bin, ich kann ou ich habe.',
      examples: [
        { label: 'Décrire une qualité', rows: [
          { label: 'Comment je suis', cells: ['Ich bin hilfsbereit.'] },
          { label: 'Ce que je sais faire', cells: ['Ich kann gut mit anderen zusammenarbeiten.'] },
          { label: 'Ce que j’ai', cells: ['Ich habe viel Geduld.'] },
        ], note: 'Manchmal, ein bisschen et nicht besonders permettent de nuancer. Ich bin manchmal ein bisschen schüchtern.' },
        { label: 'Apprendre par familles', rows: [
          { label: 'Coopérer', cells: ['teamfähig → die Teamfähigkeit'] },
          { label: 'Aider', cells: ['hilfsbereit → die Hilfsbereitschaft'] },
          { label: 'Persévérer', cells: ['ausdauernd → die Ausdauer'] },
        ], note: 'Les noms en -heit, -keit et -schaft sont féminins dans ces familles de mots.' },
      ],
    },
    exercise: {
      title: 'Drei Szenen, drei Profile',
      instruction: 'Observe les scènes et lis les témoignages. Complète avec la qualité ou la tournure qui convient.',
      supportImage: {
        src: `${illustrations}/eigenschaften-planche.webp`,
        alt: 'De gauche à droite, A montre trois élèves qui travaillent ensemble sur un pont en carton. B montre un élève qui aide une camarade à ramasser ses cahiers près d’un sac ouvert. C montre une jeune qui court sur une piste sous la pluie.',
        caption: 'De gauche à droite, A, B et C.',
        width: 960,
        height: 640,
      },
      context: [
        { label: 'Iris', text: 'Beim Projekt haben wir gemeinsam eine Brücke aus Karton gebaut. Ich habe gut mit den anderen zusammengearbeitet. In Mathe bin ich gut. Vor der ganzen Klasse rede ich aber nicht gern.' },
        { label: 'Samir', text: 'Einer neuen Schülerin sind Bücher aus der Tasche gefallen. Ich habe ihr beim Einsammeln geholfen. Wenn ich lange warten muss, verliere ich aber schnell die Geduld.' },
        { label: 'Lina', text: 'Ich trainiere für einen langen Lauf. Wenn ich müde werde oder wenn es regnet, laufe ich weiter. Ich möchte beim Wettbewerb diesmal unter die ersten fünf kommen.' },
      ],
      items: [
        { cue: 'Relie A au témoignage d’Iris. Quel adjectif signifie qu’elle travaille bien avec les autres ?', sentence: 'Iris ist ___.', gaps: [
          { answer: 'teamfähig', hint: 'Le premier élément du mot est Team.' },
        ] },
        { cue: 'Relie B au geste de Samir. Quel adjectif dit qu’il est prêt à aider ?', sentence: 'Samir ist ___.', gaps: [
          { answer: 'hilfsbereit', hint: 'Le mot commence comme Hilfe et finit par -bereit.' },
        ] },
        { cue: 'Relie C à Lina. Quel adjectif exprime sa capacité à continuer malgré la fatigue ?', sentence: 'Lina ist ___.', gaps: [
          { answer: 'ausdauernd', hint: 'Cherche l’adjectif de la famille de Ausdauer.' },
        ] },
        { cue: 'Dans quelle matière Iris est-elle à l’aise ? Complète après gut.', sentence: 'Ich bin gut ___.', gaps: [
          { answer: 'in Mathe', hint: 'Iris mentionne sa matière forte après in.', variants: ['in Mathematik'] },
        ] },
        { cue: 'Iris parle rarement devant la classe. Écris « un peu timide ».', sentence: 'Vor der ganzen Klasse bin ich ___.', gaps: [
          { answer: 'ein bisschen schüchtern', hint: 'Utilise le groupe qui atténue l’adjectif.', variants: ['etwas schüchtern'] },
        ] },
        { cue: 'Samir agit volontiers pour les autres. Conjugue helfen à la première personne.', sentence: 'Ich ___ anderen gern.', gaps: [
          { answer: 'helfe', hint: 'Le sujet est ich. Le verbe se termine par -e.' },
        ] },
        { cue: 'Quel nom complète « j’ai peu de patience » ?', sentence: 'Wenn ich lange warten muss, habe ich wenig ___.', gaps: [
          { answer: 'Geduld', hint: 'Pars de geduldig. Retire la terminaison -ig et pense à la majuscule du nom.' },
        ] },
        { cue: 'Une équipe apprécie la capacité d’Iris à collaborer. Écris le nom de la famille de teamfähig.', sentence: 'Iris zeigt bei dem Projekt viel ___.', gaps: [
          { answer: 'Teamfähigkeit', hint: 'Assemble Teamfähig- et -keit.' },
        ] },
        { cue: 'Passe de l’adjectif ausdauernd au nom. Complète le constat sur Lina.', sentence: 'Lina hat viel ___.', gaps: [
          { answer: 'Ausdauer', hint: 'Après viel, il faut le nom féminin de la même famille.' },
        ] },
        { cue: 'Miro pose beaucoup de questions pour comprendre comment tout fonctionne. Écris « curieux ».', sentence: 'Miro ist sehr ___.', gaps: [
          { answer: 'neugierig', hint: 'Il veut tout savoir et pose des questions sur ce qui est nouveau.' },
        ] },
        { cue: 'Nila admet sa propre erreur alors que personne ne l’a vue. Écris l’adjectif « honnête ».', sentence: 'Nila sagt die Wahrheit. Sie ist ___.', gaps: [
          { answer: 'ehrlich', hint: 'L’adjectif appartient à la famille de Ehrlichkeit.' },
        ] },
        { cue: 'Lina veut se classer parmi les cinq premiers. Quel adjectif décrit cette ambition ?', sentence: 'Lina hat ein hohes Ziel. Sie ist ___.', gaps: [
          { answer: 'ehrgeizig', hint: 'Le nom Ehrgeiz signifie « ambition ». Transforme-le en adjectif.' },
        ] },
      ],
    },
  },
  {
    id: 'vorbilder',
    menuLabel: 'Modèles',
    titleDe: 'Das ist mein Vorbild!',
    titleFr: 'Relever les informations et expliquer une admiration',
    image: `${illustrations}/vorbilder.webp`,
    kursbuch: 'ex. 2 p. 8',
    arbeitsbuch: 'ex. 2 p. 8',
    objective: 'Tu notes les informations essentielles sur un modèle et identifies le détail qui explique l’admiration.',
    rule: {
      title: 'Séparer les faits et la raison de l’admiration dans ses notes',
      explanation: 'Pendant une écoute, note quelques mots par rubrique. Prépare le nom, le lieu de naissance, la formation, le métier et la raison de l’admiration. Garde une place pour ajouter les détails. Dans l’exercice, la même méthode t’aide à lire les témoignages.',
      examples: [
        { label: 'Prendre des notes', rows: [
          { label: 'Identité et métier', cells: ['Robin · Sportlerin'] },
          { label: 'Un fait', cells: ['trainiert eine Jugendgruppe'] },
          { label: 'La raison', cells: ['hilft Anfängern · geduldig'] },
        ], note: 'Tu peux abréger le prénom, écrire + pour und et tracer une flèche vers une conséquence.' },
        { label: 'Reconstituer la phrase', rows: [
          { label: 'Le modèle', cells: ['Robin ist mein Vorbild.'] },
          { label: 'L’admiration', cells: ['Ich bewundere sie, weil sie Anfängern geduldig', { text: 'hilft.', label: 'verbe conjugué', tone: 'verb' }] },
        ] },
      ],
      links: [
        { label: 'Les phrases avec weil', href: '/theorie/syntaxe/weil/' },
      ],
    },
    exercise: {
      title: 'Warum sind Lea und Mika Vorbilder?',
      instruction: 'Lis les deux témoignages fictifs. Complète la fiche et les raisons.',
      context: [
        { label: 'Nora über Lea', text: 'Lea ist in Bern geboren. Sie hat in Lausanne Biologie studiert. Heute ist sie Wissenschaftlerin. Jeden Monat organisiert sie einen Experimentiertag für Jugendliche. Ich bewundere sie, weil sie schwierige Dinge geduldig erklärt.' },
        { label: 'Enis über Mika', text: 'Mika ist in Biel geboren. Nach seiner Ausbildung zum Schauspieler arbeitet er am Theater in Freiburg. Er spricht vor jungen Schauspielern offen über seine Erfahrungen. Ich bewundere ihn, weil er auch von seiner Angst vor dem ersten Auftritt erzählt.' },
      ],
      items: [
        { cue: 'Où Lea est-elle née ? Distingue le lieu de naissance de celui des études.', sentence: 'Lea ist ___ geboren.', gaps: [
          { answer: 'in Bern', hint: 'Cherche la ville qui accompagne geboren.' },
        ] },
        { cue: 'Qu’a étudié Lea à Lausanne ? Écris la matière.', sentence: 'In Lausanne hat Lea ___ studiert.', gaps: [
          { answer: 'Biologie', hint: 'Associe la ville des études au sujet étudié.' },
        ] },
        { cue: 'Quel métier exerce Lea ? Donne le nom féminin.', sentence: 'Von Beruf ist Lea ___.', gaps: [
          { answer: 'Wissenschaftlerin', hint: 'Le mot est construit sur Wissenschaft. Le féminin se termine par -in.' },
        ] },
        { cue: 'Quelle action Lea fait-elle chaque mois ? Conjugue le verbe « organiser ».', sentence: 'Jeden Monat ___ Lea einen Experimentiertag.', gaps: [
          { answer: 'organisiert', hint: 'Il s’agit d’un fait régulier, avec Lea comme sujet.' },
        ] },
        { cue: 'Qu’est-ce que Nora admire quand Lea explique une difficulté ? Écris « explique avec patience » après schwierige Dinge.', sentence: 'Nora bewundert Lea, weil sie schwierige Dinge ___.', gaps: [
          { answer: 'geduldig erklärt', hint: 'Décris sa manière d’expliquer avant le verbe conjugué.' },
        ] },
        { cue: 'Où Mika est-il né ? Écris la préposition et la ville.', sentence: 'Mika ist ___ geboren.', gaps: [
          { answer: 'in Biel', hint: 'Biel est le lieu de naissance du deuxième témoignage.', variants: ['in Bienne'] },
        ] },
        { cue: 'À quel métier Mika s’est-il formé ? Écris le nom après zum.', sentence: 'Mika hat eine Ausbildung zum ___ gemacht.', gaps: [
          { answer: 'Schauspieler', hint: 'Son métier consiste à jouer des rôles sur scène.' },
        ] },
        { cue: 'Dans quel type de lieu travaille-t-il maintenant ? Écris le groupe prépositionnel.', sentence: 'Mika arbeitet ___ in Freiburg.', gaps: [
          { answer: 'am Theater', hint: 'La fiche de Mika distingue le nom de l’institution de celui de la ville.', variants: ['im Theater', 'an einem Theater'] },
        ] },
        { cue: 'De quoi parle Mika avec les jeunes comédiens ? Écris le nom pluriel après seine.', sentence: 'Mika spricht offen über seine ___.', gaps: [
          { answer: 'Erfahrungen', hint: 'Il raconte ce qu’il a lui-même vécu.' },
        ] },
        { cue: 'Enis apprécie que Mika parle aussi de ses difficultés. Quel nom indique son sentiment avant de monter sur scène ?', sentence: 'Vor dem ersten Auftritt hatte Mika ___.', gaps: [
          { answer: 'Angst', hint: 'Le dernier passage parle de la peur qu’il ressentait avant sa première prestation.' },
        ] },
        { cue: 'Quel nom indique le rôle de Lea pour Nora ?', sentence: 'Lea ist Noras ___.', gaps: [
          { answer: 'Vorbild', hint: 'C’est le nom neutre de la personne que l’on admire et dont on s’inspire.' },
        ] },
        { cue: 'Enis explique son admiration. Conjugue bewundern et sprechen dans la phrase.', sentence: 'Ich ___ Mika, weil er offen über seine Erfahrungen ___.', gaps: [
          { answer: 'bewundere', hint: 'Après ich, le verbe prend -e.' },
          { answer: 'spricht', hint: 'Avec er, le e de sprechen devient i. Le verbe vient à la fin du groupe avec weil.' },
        ] },
      ],
    },
  },
  {
    id: 'relativsaetze',
    menuLabel: 'Relatives',
    titleDe: 'Ist das der Sänger, den du magst?',
    titleFr: 'Préciser de qui ou de quoi on parle',
    image: `${illustrations}/relativsaetze.webp`,
    kursbuch: 'ex. 4 p. 9',
    arbeitsbuch: 'ex. 3–4 p. 9 et ex. 2 p. 14 (bilan)',
    objective: 'Tu choisis le pronom relatif selon son rôle dans la relative, puis tu places le verbe à la fin.',
    rule: {
      title: 'Trouver le nom repris, puis le rôle du pronom',
      explanation: 'Prends le genre et le nombre du nom que tu précises. Dans la relative, regarde qui fait l’action. Si c’est le pronom, il est au nominatif. S’il est le complément direct du verbe (CVD), il est à l’accusatif. Le verbe conjugué va à la fin de la relative.',
      table: {
        caption: 'Les formes travaillées dans ce chapitre',
        columns: ['Nom repris', 'Sujet', 'CVD'],
        rows: [
          [{ text: 'Masculin', lang: 'fr' }, { text: 'der', tone: 'nominative' }, { text: 'den', tone: 'accusative' }],
          [{ text: 'Neutre', lang: 'fr' }, { text: 'das', tone: 'nominative' }, { text: 'das', tone: 'accusative' }],
          [{ text: 'Féminin', lang: 'fr' }, { text: 'die', tone: 'nominative' }, { text: 'die', tone: 'accusative' }],
          [{ text: 'Pluriel', lang: 'fr' }, { text: 'die', tone: 'nominative' }, { text: 'die', tone: 'accusative' }],
        ],
      },
      examples: [
        { label: 'Le chanteur agit', rows: [
          { label: 'Deux informations', cells: ['Ich kenne einen Sänger. Der Sänger hilft jungen Musikern.'] },
          { label: 'Une relative', cells: ['Ich kenne einen Sänger,', { text: 'der', label: 'sujet de la relative', tone: 'nominative' }, 'jungen Musikern', { text: 'hilft.', label: 'verbe à la fin', tone: 'verb' }] },
        ] },
        { label: 'Quelqu’un l’admire', rows: [
          { label: 'Deux informations', cells: ['Das ist ein Sänger. Meine Freundin bewundert den Sänger.'] },
          { label: 'Une relative', cells: ['Das ist ein Sänger,', { text: 'den', label: 'complément direct', tone: 'accusative' }, 'meine Freundin', { text: 'bewundert.', label: 'verbe à la fin', tone: 'verb' }] },
        ], note: 'Dans la relative, meine Freundin est le sujet de bewundert.' },
      ],
      links: [
        { label: 'Les subordonnées relatives', href: '/theorie/syntaxe/les-subordonnees-relatives/' },
        { label: 'Sujet, complément direct et cas', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
      ],
    },
    exercise: {
      title: 'Wer ist das genau?',
      instruction: 'Combine les informations. Choisis le pronom et complète la relative.',
      items: [
        { cue: 'Je connais un entraîneur. Cet entraîneur écoute les jeunes. Relie les deux phrases avec zuhören.', sentence: 'Ich kenne einen Trainer, ___ den Jugendlichen ___.', gaps: [
          { answer: 'der', hint: 'Dans la relative, c’est l’entraîneur qui écoute. Il est sujet masculin.' },
          { answer: 'zuhört', hint: 'À la fin de la relative, écris zuhören en un mot conjugué.' },
        ] },
        { cue: 'C’est l’entraîneur. Beaucoup de jeunes admirent cet entraîneur.', sentence: 'Das ist der Trainer, ___ viele Jugendliche ___.', gaps: [
          { answer: 'den', hint: 'Viele Jugendliche est déjà sujet. Le pronom reprend l’entraîneur admiré.' },
          { answer: 'bewundern', hint: 'Accorde le verbe avec viele Jugendliche et place-le à la fin.' },
        ] },
        { cue: 'Nous avons vu un film. Ce film montre de jeunes musiciens. Choisis le pronom et conjugue zeigen.', sentence: 'Wir haben einen Film gesehen, ___ junge Musiker ___.', gaps: [
          { answer: 'der', hint: 'Film est masculin. Ici c’est le film qui montre les musiciens.' },
          { answer: 'zeigt', hint: 'Le sujet de la relative est singulier. Le verbe se place à la fin.' },
        ] },
        { cue: 'C’est une chanson. La classe aime cette chanson. Complète avec mögen.', sentence: 'Das ist ein Lied, ___ die Klasse ___.', gaps: [
          { answer: 'das', hint: 'Lied est neutre. Dans la relative, le sujet est die Klasse.' },
          { answer: 'mag', hint: 'Mögen devient mag avec die Klasse.' },
        ] },
        { cue: 'Lea est scientifique. Elle organise une journée pour les jeunes. Relie les deux informations.', sentence: 'Lea ist eine Wissenschaftlerin, ___ einen Tag für Jugendliche ___.', gaps: [
          { answer: 'die', hint: 'Wissenschaftlerin est féminin. La scientifique est celle qui organise.' },
          { answer: 'organisiert', hint: 'Place le verbe « organiser » conjugué après le complément.' },
        ] },
        { cue: 'Voici une actrice. Mes amis admirent cette actrice. Ajoute le pronom et le verbe.', sentence: 'Das ist eine Schauspielerin, ___ meine Freunde sehr ___.', gaps: [
          { answer: 'die', hint: 'Le pronom reprend une personne féminine, complément de bewundern.' },
          { answer: 'bewundern', hint: 'Meine Freunde est le sujet pluriel du verbe à la fin.' },
        ] },
        { cue: 'Ce jeu m’aide à parler. Quel pronom reprend Spiel ? Termine avec helfen.', sentence: 'Das ist ein Spiel, ___ mir beim Sprechen ___.', gaps: [
          { answer: 'das', hint: 'Spiel est neutre et il fait l’action d’aider dans la relative.' },
          { answer: 'hilft', hint: 'Conjugue helfen au singulier. Le e devient i.' },
        ] },
        { cue: 'J’admire des personnes. Ces personnes s’engagent pour les autres.', sentence: 'Ich bewundere Personen, ___ sich für andere ___.', gaps: [
          { answer: 'die', hint: 'Personen est au pluriel et fait l’action de s’engager.' },
          { answer: 'engagieren', hint: 'Le verbe garde la forme plurielle et se place en fin de relative.' },
        ] },
        { cue: 'Ce sont des livres. Je lis volontiers ces livres. Écris le pronom puis lesen.', sentence: 'Das sind Bücher, ___ ich gern ___.', gaps: [
          { answer: 'die', hint: 'Bücher est pluriel. Ich est sujet dans la relative.' },
          { answer: 'lese', hint: 'Conjugue lesen avec ich et mets-le à la fin.' },
        ] },
        { cue: 'L’élève revient aujourd’hui. Nous avons rencontré cet élève hier. Utilise kennenlernen au parfait.', sentence: 'Der Schüler, ___ wir gestern ___, kommt heute wieder.', gaps: [
          { answer: 'den', hint: 'Wir fait l’action de rencontrer. Le pronom masculin est son complément direct.' },
          { answer: 'kennengelernt haben', hint: 'Termine la relative par le participe puis l’auxiliaire conjugué.', variants: ['kennen gelernt haben'] },
        ] },
        { cue: 'L’acteur joue dans la série de l’école. Rattache cette information à Schauspieler avec mitspielen.', sentence: 'Ich kenne einen Schauspieler, ___ in unserer Schulserie ___.', gaps: [
          { answer: 'der', hint: 'L’acteur joue. C’est le sujet masculin de la relative.' },
          { answer: 'mitspielt', hint: 'Le verbe séparable s’écrit en un mot conjugué à la fin.' },
        ] },
        { cue: 'Assemble la relative complète. Der Film läuft heute. Viele finden den Film spannend.', sentence: 'Der Film, ___, läuft heute.', gaps: [
          { answer: 'den viele spannend finden', hint: 'Le film est ce que beaucoup de gens trouvent captivant. Termine la relative avec finden.' },
        ] },
      ],
    },
  },
  {
    id: 'werte',
    menuLabel: 'Valeurs',
    titleDe: 'Was mir wichtig ist',
    titleFr: 'Lire un classement et comparer des valeurs',
    image: `${illustrations}/werte.webp`,
    kursbuch: 'ex. 5 p. 10',
    arbeitsbuch: 'ex. 5 p. 10',
    objective: 'Tu lis les résultats d’un sondage et utilises les expressions du chapitre pour dire ce qui compte davantage ou autant.',
    rule: {
      title: 'Comparer des valeurs et dire ce qui compte',
      explanation: 'Dans un sondage, repère combien de voix chaque valeur obtient et vérifie ce sur quoi les élèves ont voté. An der ersten Stelle indique la première place. Pour exprimer un avis, utilise wichtiger als, so wichtig wie ou Mir ist es wichtig, dass …',
      examples: [
        { label: 'Les familles de mots', rows: [
          { label: 'Sincère', cells: ['ehrlich → die Ehrlichkeit'] },
          { label: 'Autonome', cells: ['selbstständig → die Selbstständigkeit'] },
          { label: 'Aimable', cells: ['freundlich → die Freundlichkeit'] },
        ], note: 'Les noms qui se terminent par -keit sont féminins.' },
        { label: 'Comparer et préciser', rows: [
          { label: 'Plus important', cells: ['Mut finde ich wichtiger als Erfolg.'] },
          { label: 'Aussi important', cells: ['Freiheit ist für mich so wichtig wie Freundschaft.'] },
          { label: 'Ce qui compte', cells: ['Mir ist es wichtig, dass wir die Wahrheit', { text: 'sagen.', label: 'verbe à la fin', tone: 'verb' }] },
        ] },
      ],
      links: [
        { label: 'Le comparatif', href: '/theorie/grammaire/le-comparatif/' },
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
      ],
    },
    exercise: {
      title: 'Eine Umfrage in der Klasse 11B',
      instruction: 'Lis les résultats fictifs et les deux avis. Complète les comparaisons.',
      context: [
        { label: 'Die Stimmen', text: '25 Jugendliche geben je eine Stimme für ihren wichtigsten Wert ab. Ehrlichkeit 8 · Selbstständigkeit 4 · Hilfsbereitschaft 5 · Freundlichkeit 6 · Selbstbewusstsein 2.' },
        { label: 'Mila', text: 'Freiheit und gute Freundschaften sind für mich gleich wichtig. Ich will selbst entscheiden können. Ich möchte auch Freunde haben, die mir helfen.' },
        { label: 'Deniz', text: 'Mir ist es wichtig, dass man die Wahrheit sagt. Hilfsbereitschaft finde ich wichtiger als Erfolg.' },
      ],
      items: [
        { cue: 'Quelle valeur arrive en tête du sondage ? Écris le nom sans article.', sentence: '___ steht an der ersten Stelle.', gaps: [
          { answer: 'Ehrlichkeit', hint: 'Repère la valeur qui a le plus de voix.' },
        ] },
        { cue: 'À quelle place la gentillesse arrive-t-elle ? Écris l’ordinal après der.', sentence: 'Freundlichkeit steht an der ___ Stelle.', gaps: [
          { answer: 'zweiten', hint: 'Six voix donnent la deuxième place. Après der, l’ordinal a la terminaison -en.' },
        ] },
        { cue: 'Quelle valeur est en troisième place ? Écris le nom au complet.', sentence: 'An der dritten Stelle steht ___.', gaps: [
          { answer: 'Hilfsbereitschaft', hint: 'Dans le sondage, cherche la valeur qui obtient cinq voix.' },
        ] },
        { cue: 'L’autonomie reçoit plus de voix que la confiance en soi. Complète « plus importante que ».', sentence: 'In der Umfrage ist Selbstständigkeit ___ Selbstbewusstsein.', gaps: [
          { answer: 'wichtiger als', hint: 'Ajoute -er à wichtig, puis le mot qui introduit ce qu’on compare.' },
        ] },
        { cue: 'Pour Mila, liberté et amitiés comptent autant. Complète les deux mots autour de wichtig.', sentence: 'Freiheit ist für Mila ___ wichtig ___ gute Freundschaften.', gaps: [
          { answer: 'so', hint: 'Pour « aussi », commence le groupe de comparaison par so.' },
          { answer: 'wie', hint: 'Après l’adjectif, l’égalité se complète par wie.' },
        ] },
        { cue: 'Deniz tient à ce qu’on dise la vérité. Conjugue sagen après die Wahrheit.', sentence: 'Mir ist es wichtig, dass man die Wahrheit ___.', gaps: [
          { answer: 'sagt', hint: 'Dans le groupe avec dass, place le verbe au singulier à la fin.' },
        ] },
        { cue: 'Au sens du texte, quel adjectif décrit une personne qui peut décider seule ?', sentence: 'Wer ohne Hilfe entscheiden kann, ist ___.', gaps: [
          { answer: 'selbstständig', hint: 'Cherche l’adjectif de la famille de Selbstständigkeit.', variants: ['selbständig'] },
        ] },
        { cue: 'Quelle valeur Deniz place-t-il devant le succès ? Écris son nom.', sentence: 'Für Deniz ist ___ wichtiger als Erfolg.', gaps: [
          { answer: 'Hilfsbereitschaft', hint: 'Deniz préfère la disposition à aider les autres.' },
        ] },
        { cue: 'Avec deux voix, la confiance en soi ferme le classement. Écris « dernière ».', sentence: 'Selbstbewusstsein steht an der ___ Stelle.', gaps: [
          { answer: 'letzten', hint: 'Dans le groupe an der … Stelle, ajoute -en à letzt-.' },
        ] },
        { cue: 'Mila formule en une phrase que ses amitiés comptent pour elle. Conjugue sein.', sentence: 'Mir ___ gute Freundschaften wichtig.', gaps: [
          { answer: 'sind', hint: 'Le sujet est gute Freundschaften, au pluriel.' },
        ] },
        { cue: 'Tu passes de l’adjectif freundlich au nom qui désigne la valeur. Donne le nom.', sentence: 'Wer freundlich ist, zeigt ___.', gaps: [
          { answer: 'Freundlichkeit', hint: 'Construis un nom féminin avec -keit.' },
        ] },
        { cue: 'Deniz reformule son avis avec « pas aussi important que ». Complète les deux groupes.', sentence: 'Erfolg ist für Deniz ___ wichtig ___ Hilfsbereitschaft.', gaps: [
          { answer: 'nicht so', hint: 'Place la négation avant so dans la comparaison.' },
          { answer: 'wie', hint: 'La formule est nicht so wichtig wie.' },
        ] },
      ],
    },
  },
  {
    id: 'ziele',
    menuLabel: 'Objectifs',
    titleDe: 'Ziele erreichen',
    titleFr: 'Parler d’un objectif et de la façon de l’atteindre',
    image: `${illustrations}/ziele.webp`,
    kursbuch: 'ex. 6–7 p. 11',
    arbeitsbuch: 'ex. 6 p. 10, ex. 7 p. 11 et ex. 3 p. 14 (bilan)',
    objective: 'Tu distingues un objectif d’une stratégie et construis le groupe infinitif avec zu, même quand le verbe est séparable.',
    rule: {
      title: 'Placer zu dans une action à l’infinitif',
      explanation: 'Apprends une expression avec un exemple complet. Après ich versuche, ich habe vor, es hilft mir ou ich habe Angst, le groupe infinitif de ces phrases vient après une virgule. Avec un verbe simple, zu se place juste devant l’infinitif. Avec un verbe séparable, il s’insère après la particule.',
      examples: [
        { label: 'Un verbe simple', rows: [
          { label: 'Un objectif', cells: ['Ich habe vor, besser Deutsch', { text: 'zu sprechen.', label: 'infinitif', tone: 'tail' }] },
          { label: 'Une stratégie', cells: ['Es hilft mir, jeden Tag kurz', { text: 'zu üben.', label: 'infinitif', tone: 'tail' }] },
        ] },
        { label: 'Un verbe séparable', rows: [
          { label: 'La forme de base', cells: ['mit · spielen'] },
          { label: 'La forme avec zu', cells: ['mit · zu · spielen'] },
          { label: 'Dans la phrase', cells: ['Ich habe vor, bei der Probe', { text: 'mitzuspielen.', label: 'en un mot', tone: 'tail' }] },
        ] },
        { label: 'Avec un pronom', rows: [
          { label: 'L’expression', cells: ['sich anstrengen'] },
          { label: 'Avec ich', cells: ['Ich versuche,', { text: 'mich', label: 'pronom', tone: 'accusative' }, { text: 'anzustrengen.', label: 'infinitif', tone: 'tail' }] },
        ], note: 'Le pronom s’adapte à la personne. La place de zu dépend du verbe.' },
      ],
      links: [
        { label: 'Les infinitifs avec zu', href: '/theorie/syntaxe/les-infinitives/' },
      ],
    },
    exercise: {
      title: 'Ein Ziel und ein Plan',
      instruction: 'Lis les plans, puis complète les objectifs et les stratégies avec zu.',
      context: [
        { label: 'Alex', text: 'Ich möchte im Juni in der Schulband mitspielen. Ich übe dreimal pro Woche. Ich spiele schwierige Stellen vor der Probe immer langsam.' },
        { label: 'Selin', text: 'Ich möchte am Wettbewerb teilnehmen. Ich schreibe mir die Trainingstage auf. Wenn ich sehr müde bin, mache ich zuerst eine kurze Pause.' },
        { label: 'Younes', text: 'Vor Präsentationen bin ich oft nervös. Ich probiere zu Hause verschiedene Anfänge aus. Das macht mir Spass. Auf der Bühne möchte ich ruhig bleiben.' },
      ],
      items: [
        { cue: 'Quel est le projet d’Alex ? Mets mitspielen avec zu.', sentence: 'Ich habe vor, im Juni in der Schulband ___.', gaps: [
          { answer: 'mitzuspielen', hint: 'Le préfixe mit- est séparable. Insère zu et écris un seul mot.' },
        ] },
        { cue: 'Alex s’entraîne trois fois par semaine. Complète avec üben et zu.', sentence: 'Ich versuche, dreimal pro Woche ___.', gaps: [
          { answer: 'zu üben', hint: 'Üben est un verbe simple. Écris zu juste avant l’infinitif.' },
        ] },
        { cue: 'Quelle stratégie aide Alex avec les passages difficiles ? Écris « jouer lentement » avec zu.', sentence: 'Es hilft mir, die schwierigen Stellen ___.', gaps: [
          { answer: 'langsam zu spielen', hint: 'L’adverbe vient avant le petit groupe zu spielen.' },
        ] },
        { cue: 'Quel est le projet de Selin ? Mets teilnehmen avec zu.', sentence: 'Ich habe das Ziel, am Wettbewerb ___.', gaps: [
          { answer: 'teilzunehmen', hint: 'Insère zu entre teil- et nehmen.' },
        ] },
        { cue: 'Comment Selin garde-t-elle les jours d’entraînement en tête ? Utilise aufschreiben avec zu.', sentence: 'Es hilft mir, die Trainingstage ___.', gaps: [
          { answer: 'aufzuschreiben', hint: 'Auf- et schreiben encadrent zu dans un seul mot.' },
        ] },
        { cue: 'Selin fait d’abord une courte pause quand elle est trop fatiguée. Complète le verbe de l’action avec zu.', sentence: 'Wenn ich sehr müde bin, ist es gut, zuerst eine kurze Pause ___.', gaps: [
          { answer: 'zu machen', hint: 'L’expression est eine Pause machen. Place zu avant l’infinitif.' },
        ] },
        { cue: 'Sur scène, Younes cherche à rester calme. Ajoute bleiben avec zu.', sentence: 'Ich versuche, auf der Bühne ruhig ___.', gaps: [
          { answer: 'zu bleiben', hint: 'Ruhig décrit son état. Le verbe simple reste à l’infinitif après zu.' },
        ] },
        { cue: 'Younes prend plaisir à tester plusieurs débuts. Mets ausprobieren avec zu.', sentence: 'Es macht mir Spass, verschiedene Anfänge ___.', gaps: [
          { answer: 'auszuprobieren', hint: 'Insère zu entre aus- et probieren, en un seul mot.' },
        ] },
        { cue: 'J’essaie de faire des efforts. Écris le pronom qui va avec ich et la forme de sich anstrengen.', sentence: 'Ich versuche, ___.', gaps: [
          { answer: 'mich anzustrengen', hint: 'Avec ich, on utilise mich. Insère zu après an-.' },
        ] },
        { cue: 'Selin a peur de ne pas y arriver. Complète avec es, nicht et schaffen.', sentence: 'Manchmal hat Selin Angst, ___.', gaps: [
          { answer: 'es nicht zu schaffen', hint: 'Écris d’abord es et nicht, puis zu devant l’infinitif.' },
        ] },
        { cue: 'J’ai réussi à présenter mon projet. Donne le groupe verbal avec präsentieren et zu.', sentence: 'Ich habe es geschafft, mein Projekt ___.', gaps: [
          { answer: 'zu präsentieren', hint: 'Place zu juste avant l’infinitif präsentieren.' },
        ] },
        { cue: 'Alex prévoit d’aller à un concert avec Selin vendredi. Complète avec besuchen et zu.', sentence: 'Ich habe vor, am Freitag mit Selin ein Konzert ___.', gaps: [
          { answer: 'zu besuchen', hint: 'Be- ne se sépare pas dans besuchen. Écris donc zu avant le verbe entier.' },
        ] },
      ],
    },
  },
  {
    id: 'sprachen',
    menuLabel: 'Langues',
    titleDe: 'Unsere Sprachen',
    titleFr: 'Comprendre un portrait plurilingue',
    image: `${illustrations}/sprachen.webp`,
    kursbuch: 'ex. 8 p. 12',
    arbeitsbuch: 'ex. 8–9 p. 12',
    objective: 'Tu identifies une langue selon la personne, le lieu et l’usage, puis tu distingues parler, comprendre, lire et écrire.',
    rule: {
      title: 'Noter une langue avec la situation où on l’utilise',
      explanation: 'Pour comprendre un portrait, note la langue, avec qui ou où elle est utilisée, puis ce que la personne sait faire. Quelqu’un peut comprendre une chanson, lire un message ou parler en famille avec des niveaux différents.',
      examples: [
        { label: 'Parler avec quelqu’un', rows: [
          { label: 'La langue', cells: ['Meine Muttersprache ist Kroatisch.'] },
          { label: 'La personne', cells: ['Mit meinem Nachbarn spreche ich Französisch.'] },
        ] },
        { label: 'Comprendre ou écrire', rows: [
          { label: 'Comprendre', cells: ['Ich verstehe ein bisschen Spanisch.'] },
          { label: 'Écrire', cells: ['Ich schreibe Nachrichten auf Deutsch.'] },
        ], note: 'Dans un message qui mélange les langues, repère d’abord les mots que tu reconnais.' },
      ],
    },
    exercise: {
      title: 'Leilas Sprachenporträt',
      instruction: 'Relie chaque scène au témoignage de Leila. Complète les langues et la façon de les utiliser.',
      supportImage: {
        src: `${illustrations}/sprachen-planche.webp`,
        alt: 'A, en haut à gauche, une adolescente parle avec sa grand-mère. B, en haut à droite, un casque audio couvre une oreille. C, en bas à gauche, deux mains tiennent un téléphone où s’affichent des bulles de messages. D, en bas à droite, un cahier ouvert et un crayon sont sur une table d’école.',
        caption: 'En haut, A et B de gauche à droite. En bas, C et D.',
        width: 960,
        height: 640,
      },
      context: [
        { label: 'Familie', text: 'Mit meiner Grossmutter spreche ich Bosnisch. Das ist meine Muttersprache. Mit meinen Eltern spreche ich auch Französisch.' },
        { label: 'Musik', text: 'Musik höre ich gern auf Englisch. Ich verstehe viele Liedtexte, aber ich spreche Englisch nicht so gut.' },
        { label: 'Nachrichten', text: 'Mit meinen Cousins in Bellinzona schreibe ich auf Italienisch. In unserem Chat stehen manchmal verschiedene Sprachen, zum Beispiel «Ciao! Ich komme am Samstag. A presto!»' },
        { label: 'Schule', text: 'Deutsch lerne ich seit drei Jahren. Ich möchte es besser sprechen. Zu Hause rede ich selten Deutsch.' },
      ],
      items: [
        { cue: 'Quelle langue Leila parle-t-elle avec la personne de l’image A ?', sentence: 'Wenn Leila mit ihrer Grossmutter spricht, spricht sie ___.', gaps: [
          { answer: 'Bosnisch', hint: 'Dans la rubrique Familie, cherche sa première langue.' },
        ] },
        { cue: 'Avec qui Leila parle-t-elle bosnien ? Écris le groupe qui commence par mit.', sentence: 'Leila spricht ___ Bosnisch.', gaps: [
          { answer: 'mit ihrer Grossmutter', hint: 'Utilise le possessif de Leila et la forme du datif après mit.', variants: ['mit ihrer Oma'] },
        ] },
        { cue: 'Quelle autre langue parle-t-elle avec ses parents ? Écris seulement le nom de la langue.', sentence: 'Mit ihren Eltern spricht Leila auch ___.', gaps: [
          { answer: 'Französisch', hint: 'Relis la dernière phrase de la rubrique Familie.' },
        ] },
        { cue: 'Dans quelle langue écoute-t-elle la musique de l’image B ? Réponds avec auf.', sentence: 'Leila hört gern Musik ___.', gaps: [
          { answer: 'auf Englisch', hint: 'L’écoute concerne des chansons anglophones.' },
        ] },
        { cue: 'Qu’est-ce qu’elle comprend dans les chansons ? Écris le nom au pluriel.', sentence: 'Leila versteht viele ___.', gaps: [
          { answer: 'Liedtexte', hint: 'Assemble Lied et le pluriel Texte.', variants: ['Songtexte'] },
        ] },
        { cue: 'Leila distingue ce qu’elle comprend et son niveau à l’oral. Écris « pas si bien ».', sentence: 'Die Liedtexte versteht Leila gut, aber sie spricht Englisch ___.', gaps: [
          { answer: 'nicht so gut', hint: 'La négation précède le groupe so gut.', variants: ['nicht sehr gut'] },
        ] },
        { cue: 'À partir de l’image C, retrouve la langue des messages aux cousins. Réponds avec auf.', sentence: 'Mit ihren Cousins schreibt sie ___.', gaps: [
          { answer: 'auf Italienisch', hint: 'Cherche la langue dans la rubrique Nachrichten.' },
        ] },
        { cue: 'Le message mêle deux langues. En plus de l’italien, quelle langue reconnais-tu ?', sentence: '«Ich komme am Samstag» ist ___.', gaps: [
          { answer: 'Deutsch', hint: 'Ciao et A presto sont en italien. Identifie la langue de la phrase entre les deux.' },
        ] },
        { cue: 'Quelle langue correspond à l’image D ? Écris le nom de la langue.', sentence: 'In der Schule lernt Leila ___.', gaps: [
          { answer: 'Deutsch', hint: 'La rubrique Schule donne la langue et la durée.' },
        ] },
        { cue: 'Depuis combien d’années ? Écris le groupe en toutes lettres avec seit.', sentence: 'Leila lernt ___ Deutsch.', gaps: [
          { answer: 'seit drei Jahren', hint: 'Après seit, écris le nombre puis Jahren au datif pluriel.' },
        ] },
        { cue: 'Quel adjectif signifie qu’elle utilise plusieurs langues au quotidien ?', sentence: 'Leila ist ___. Zu Hause, in der Schule und im Chat benutzt sie verschiedene Sprachen.', gaps: [
          { answer: 'mehrsprachig', hint: 'L’adjectif commence par mehr- et se termine par -sprachig.' },
        ] },
        { cue: 'Leila explique qu’elle veut mieux parler l’allemand. Mets le verbe de l’action à l’infinitif.', sentence: 'Ich möchte Deutsch besser ___.', gaps: [
          { answer: 'sprechen', hint: 'Son objectif concerne la parole. Après möchte, termine avec l’infinitif.' },
        ] },
      ],
    },
  },
  {
    id: 'gruende',
    menuLabel: 'Raisons',
    titleDe: 'Warum lernen wir Sprachen?',
    titleFr: 'Relier une raison à sa conséquence',
    image: `${illustrations}/gruende.webp`,
    kursbuch: 'ex. 9 p. 13',
    arbeitsbuch: 'ex. 10 p. 13 et ex. 4b p. 14 (bilan)',
    objective: 'Tu retrouves la motivation d’une personne et places le verbe après deshalb ou deswegen pour exprimer ce qu’elle fait en conséquence.',
    rule: {
      title: 'Partir de la raison et annoncer la conséquence',
      explanation: 'Deshalb et deswegen signifient ici « c’est pourquoi ». Donne d’abord la raison, puis ce que la personne fait en conséquence. Quand le connecteur ouvre la deuxième proposition, place le verbe conjugué juste après, puis le sujet.',
      examples: [
        { label: 'Avec deshalb ou deswegen', rows: [
          { label: 'La raison', cells: ['Ich möchte die Lieder meiner Lieblingsband besser verstehen.'] },
          { label: 'La conséquence', cells: [{ text: 'Deshalb', label: 'première place' }, { text: 'lerne', label: 'verbe conjugué', tone: 'verb' }, { text: 'ich', label: 'sujet', tone: 'nominative' }, 'Englisch.'] },
          { label: 'Avec un modal', cells: [{ text: 'Deswegen', label: 'première place' }, { text: 'will', label: 'verbe conjugué', tone: 'verb' }, 'ich Englisch besser', { text: 'verstehen.', label: 'infinitif', tone: 'tail' }] },
        ] },
        { label: 'Avec weil', rows: [
          { label: 'Ce que je fais', cells: ['Ich lerne Englisch,'] },
          { label: 'La raison', cells: ['weil ich die Lieder meiner Lieblingsband besser verstehen', { text: 'möchte.', label: 'verbe à la fin', tone: 'verb' }] },
        ], note: 'Weil introduit la raison. Deshalb et deswegen introduisent la conséquence.' },
      ],
      links: [
        { label: 'Les connecteurs deshalb et deswegen', href: '/theorie/syntaxe/trotzdem-deshalb/' },
        { label: 'Les phrases avec weil', href: '/theorie/syntaxe/weil/' },
      ],
    },
    exercise: {
      title: 'Drei Nachrichten im Sprachforum',
      instruction: 'Lis les messages. Complète les motivations et les conséquences.',
      context: [
        { label: 'Liv', text: 'Beim Schüleraustausch in Köln möchte ich mit meiner Gastfamilie sprechen können. Deswegen lerne ich Deutsch. Jede Woche höre ich einen kurzen Podcast auf Deutsch.' },
        { label: 'Rami', text: 'Ich mag italienische Filme. Die Dialoge verstehe ich oft nur mit Untertiteln. Deshalb lerne ich Italienisch.' },
        { label: 'Zoé', text: 'Später möchte ich in einem Hotel arbeiten und Gäste aus vielen Ländern begrüssen. Deshalb möchte ich besser Englisch sprechen.' },
      ],
      items: [
        { cue: 'Qui apprend l’allemand pour parler avec une famille d’accueil ? Écris son prénom.', sentence: '___ möchte mit der Gastfamilie sprechen.', gaps: [
          { answer: 'Liv', hint: 'Le projet d’échange à Cologne va avec cette motivation.' },
        ] },
        { cue: 'Rami a une raison liée à ce qu’il entend dans les films. Écris « les dialogues ».', sentence: 'Rami möchte ___ in italienischen Filmen besser verstehen.', gaps: [
          { answer: 'die Dialoge', hint: 'Dans le message de Rami, cherche ce qu’il comprend parfois avec les sous-titres.' },
        ] },
        { cue: 'Où Zoé aimerait-elle travailler plus tard ? Donne le groupe complet avec in.', sentence: 'Zoé möchte später ___ arbeiten.', gaps: [
          { answer: 'in einem Hotel', hint: 'Hotel est neutre. Pour dire où, utilise in einem.' },
        ] },
        { cue: 'Liv veut parler avec sa famille d’accueil. Indique ce qu’elle fait en conséquence avec lernen et sie.', sentence: 'Liv möchte mit der Gastfamilie sprechen. Deshalb ___ ___.', gaps: [
          { answer: 'lernt', hint: 'Après Deshalb, place le verbe conjugué avec sie.' },
          { answer: 'sie Deutsch', hint: 'Écris le pronom sujet, puis le nom de la langue.' },
        ] },
        { cue: 'Rami comprend encore mal les dialogues. Ajoute un connecteur de conséquence et le verbe lernen.', sentence: 'Rami versteht die Dialoge noch nicht gut. ___ ___ er Italienisch.', gaps: [
          { answer: 'Deshalb', hint: 'Utilise le connecteur qui signifie « c’est pourquoi ».', variants: ['Deswegen'] },
          { answer: 'lernt', hint: 'Le verbe conjugué avec er prend -t et vient avant le sujet.' },
        ] },
        { cue: 'Zoé veut mieux parler anglais en conséquence. Complète avec wollen et sprechen.', sentence: 'Zoé möchte in einem Hotel arbeiten. Deswegen ___ sie besser Englisch ___.', gaps: [
          { answer: 'will', hint: 'Le modal conjugué est juste après Deswegen.' },
          { answer: 'sprechen', hint: 'Avec will, l’action se trouve à l’infinitif à la fin.' },
        ] },
        { cue: 'Liv reformule sa motivation avec weil. Mets sprechen et möchten dans le bon ordre.', sentence: 'Ich lerne Deutsch, weil ich mit meiner Gastfamilie ___.', gaps: [
          { answer: 'sprechen möchte', hint: 'Avec weil, place l’infinitif avant le modal conjugué.' },
        ] },
        { cue: 'Zoé souhaite parler aux clients de l’hôtel. Avec deshalb ou deswegen, dis qu’elle apprend l’anglais.', sentence: 'Ich möchte mit Hotelgästen sprechen. ___.', gaps: [
          { answer: 'Deshalb lerne ich Englisch', hint: 'Place le connecteur, puis le verbe et le sujet ich.', variants: ['Deswegen lerne ich Englisch'] },
        ] },
        { cue: 'Quelle activité Liv pratique-t-elle toutes les semaines ? Écris « un court podcast ».', sentence: 'Liv hört jede Woche ___ auf Deutsch.', gaps: [
          { answer: 'einen kurzen Podcast', hint: 'Podcast est masculin. Avec hören, utilise l’accusatif.' },
        ] },
        { cue: 'Qu’est-ce qui aide Rami à comprendre les dialogues ? Écris le nom pluriel après mit.', sentence: 'Rami versteht die Dialoge oft nur mit ___.', gaps: [
          { answer: 'Untertiteln', hint: 'Le texte nomme les sous-titres. Après mit, utilise le datif pluriel.' },
        ] },
        { cue: 'Rami commence à regarder de courts extraits chaque soir. Conjugue le verbe séparable anschauen.', sentence: 'Die Dialoge sind oft schwierig. Deshalb ___ ich jeden Abend kurze Szenen ___.', gaps: [
          { answer: 'schaue', hint: 'Le verbe conjugué avec ich garde la deuxième position.' },
          { answer: 'an', hint: 'Place la particule de anschauen à la fin.' },
        ] },
        { cue: 'Une élève est curieuse. Elle teste donc de nouveaux mots. Complète avec ausprobieren.', sentence: 'Ich bin neugierig auf neue Wörter. Deswegen ___ ich neue Wörter ___.', gaps: [
          { answer: 'probiere', hint: 'Après Deswegen, écris la partie conjuguée du verbe.' },
          { answer: 'aus', hint: 'La particule aus- termine la proposition.' },
        ] },
      ],
    },
  },
  {
    id: 'plakat',
    menuLabel: 'Affiches',
    titleDe: 'Werbung für eine Sprache',
    titleFr: 'Choisir un argument pour une affiche',
    image: `${illustrations}/plakat.webp`,
    kursbuch: 'ex. 10 p. 13 et bilan p. 14',
    arbeitsbuch: 'ex. 10 p. 13 et ex. 4 p. 14 (bilan)',
    objective: 'Tu repères le public d’une affiche, choisis un avantage concret et reconstruis une phrase qui encourage à pratiquer la langue.',
    rule: {
      title: 'Relier l’argument à une situation précise',
      explanation: 'Un argument est utile quand il correspond à ce que les élèves veulent faire. Repère le public et la situation, puis choisis un exemple concret. Avec Mit … kannst du …, indique ce que la langue permet de faire. Ajoute une idée simple pour s’entraîner.',
      examples: [
        { label: 'Donner envie', rows: [
          { label: 'Ce qui me plaît', cells: ['Ich finde den Klang schön.'] },
          { label: 'Ce que la langue permet', cells: ['Mit Französisch kannst du mit deiner Gastfamilie sprechen.'] },
          { label: 'Une idée pour commencer', cells: ['Probier einen kurzen Dialog aus!'] },
        ] },
        { label: 'Vérifier son argument', rows: [
          { label: 'Pour qui ?', cells: ['für die Schüler vor dem Austausch'] },
          { label: 'Dans quelle situation ?', cells: ['bei der Gastfamilie'] },
          { label: 'Pourquoi apprendre ?', cells: ['Ich möchte mehr verstehen. Deshalb lerne ich Französisch.'] },
        ], note: 'Sur une affiche, choisis un avantage qu’on peut comprendre en une seule lecture.' },
      ],
      links: [
        { label: 'Les connecteurs de conséquence', href: '/theorie/syntaxe/trotzdem-deshalb/' },
        { label: 'Les infinitifs avec zu', href: '/theorie/syntaxe/les-infinitives/' },
      ],
    },
    exercise: {
      title: 'Zwei Plakate für die Schule',
      instruction: 'Lis les notes des deux affiches. Complète leurs arguments et les phrases pour s’entraîner.',
      context: [
        { label: 'Plakat A · Bellinzona', text: 'Für die Klasse vor der Reise. Mit Italienisch kann man im Café bestellen und mit Leuten ins Gespräch kommen. Vielen gefällt der Klang der Sprache. Üben: kurze Dialoge zu zweit.' },
        { label: 'Plakat B · Bern', text: 'Für die 11H vor dem Schüleraustausch. Mit Deutsch kann man sich der Gastfamilie vorstellen und neue Leute kennenlernen. Üben: Fragen zur Freizeit aufschreiben und beantworten.' },
      ],
      items: [
        { cue: 'Quelle langue présente l’affiche pour le séjour à Bellinzona ?', sentence: 'Das Plakat über die Reise nach Bellinzona wirbt für ___.', gaps: [
          { answer: 'Italienisch', hint: 'Repère la langue qui accompagne les situations du café et des rencontres.' },
        ] },
        { cue: 'Quel premier avantage l’affiche A évoque-t-elle ? Écris l’infinitif « commander ».', sentence: 'Mit Italienisch kannst du im Café ___.', gaps: [
          { answer: 'bestellen', hint: 'Le verbe concerne une commande au café et reste à l’infinitif.' },
        ] },
        { cue: 'Pour qui l’affiche B a-t-elle été préparée ? Écris le groupe « pour la 11H ».', sentence: 'Das Plakat zum Schüleraustausch ist ___.', gaps: [
          { answer: 'für die 11H', hint: 'L’en-tête précise la classe. Mets für avant le groupe.', variants: ['für die Klasse 11H'] },
        ] },
        { cue: 'Que peut-on faire en allemand au moment de rencontrer la famille d’accueil ? Écris « se présenter ».', sentence: 'Mit Deutsch kannst du dich der Gastfamilie ___.', gaps: [
          { answer: 'vorstellen', hint: 'Le pronom dich est déjà donné. Reprends le verbe de l’affiche B à l’infinitif, avec sa particule.' },
        ] },
        { cue: 'Quel détail plaît à beaucoup d’élèves dans l’italien ? Écris le nom qui signifie « sonorité ».', sentence: 'Vielen gefällt der ___ des Italienischen.', gaps: [
          { answer: 'Klang', hint: 'Ce qui plaît est la façon dont la langue sonne.' },
        ] },
        { cue: 'Reprends l’idée de l’affiche A. Après versuchen, ajoute üben avec zu.', sentence: 'Wir versuchen, kurze Dialoge zu zweit ___.', gaps: [
          { answer: 'zu üben', hint: 'Üben est simple. Mets zu avant l’infinitif.' },
        ] },
        { cue: 'Vous voulez vous présenter en allemand avant le séjour. Écris vorstellen avec zu.', sentence: 'Wir haben vor, uns auf Deutsch ___.', gaps: [
          { answer: 'vorzustellen', hint: 'Insère zu entre vor- et stellen, en un mot.' },
        ] },
        { cue: 'La personne veut faire de nouvelles rencontres. Complète la conséquence avec lernen et ich.', sentence: 'Ich möchte beim Austausch neue Leute kennenlernen. Deshalb ___ ___ Deutsch.', gaps: [
          { answer: 'lerne', hint: 'Le verbe conjugué vient après Deshalb.' },
          { answer: 'ich', hint: 'Place le pronom sujet après le verbe.' },
        ] },
        { cue: 'Relie « Italienisch ist eine Sprache » à « Wir können sie auf der Reise gut brauchen ».', sentence: 'Italienisch ist eine Sprache, ___ wir auf der Reise gut ___.', gaps: [
          { answer: 'die', hint: 'Sprache est féminin. Wir est sujet de la relative.' },
          { answer: 'brauchen können', hint: 'L’infinitif précède le modal conjugué à la fin.' },
        ] },
        { cue: 'Le groupe répète le dialogue à deux. Ajoute le pronom relatif et le verbe üben.', sentence: 'Das ist der Dialog, ___ wir zu zweit ___.', gaps: [
          { answer: 'den', hint: 'Wir fait l’action. Le pronom masculin reprend le dialogue, complément direct.' },
          { answer: 'üben', hint: 'Conjugue üben avec wir et place-le à la fin de la relative.' },
        ] },
        { cue: 'Pour l’affiche B, vous notez des questions sur les loisirs. Insère zu dans aufschreiben.', sentence: 'Es hilft uns, Fragen zur Freizeit ___.', gaps: [
          { answer: 'aufzuschreiben', hint: 'Avec le verbe séparable aufschreiben, zu s’insère après auf-.' },
        ] },
        { cue: 'Pour conclure, complète « je veux absolument apprendre l’italien ».', sentence: 'Ich will ___ Italienisch lernen.', gaps: [
          { answer: 'unbedingt', hint: 'Cet adverbe exprime une forte envie liée à un projet.' },
        ] },
      ],
    },
  },
];
