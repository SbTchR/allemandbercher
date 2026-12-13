export type TheoryCategory = 'grammaire' | 'syntaxe' | 'conjugaison';

type Lesson = {
  slug: string;
  title: string;
  note: string;
  firstYear: 9 | 10 | 11;
  objectivesFromYear?: 10 | 11;
  focus?: Partial<Record<number, string>>;
  lang?: 'de';
  firstYearPreview?: { title: string; note: string };
};

type Topic = {
  id: string;
  title: string;
  lessons: Lesson[];
};

type Demo = {
  title: string;
  question: string;
  options: {
    label: string;
    before?: string;
    highlight: string;
    after: string;
    role: 'nominative' | 'accusative' | 'verb';
    translation: string;
    note: string;
  }[];
};

// L’année indique le premier niveau où la fiche sert. Les années suivantes la retrouvent pour réviser.
// Repères du cours dans docs/genial-klick/structures-grammaticales.md.
export const theoryCategoryGuides: Record<TheoryCategory, { topics: Topic[]; demo: Demo }> = {
  grammaire: {
    topics: [
      {
        id: 'grammar-group-les-cas-theorie-de-base',
        title: 'Les cas',
        lessons: [
          { slug: 'les-cas-theorie-de-base', title: 'Nominatif, accusatif, datif', note: 'Repérer le rôle d’un groupe.', firstYear: 9,
            focus: { 9: 'Distingue le sujet, l’objet direct et le destinataire.', 10: 'Au chapitre 5, repère aussi les verbes suivis du datif.', 11: 'Au chapitre 5, repère les deux compléments de geben ou schenken.' } },
          { slug: 'les-prepositions', title: 'Les prépositions', note: 'Choisir le cas après une préposition.', firstYear: 9,
            focus: { 9: 'Aux chapitres 2, 5 et 8, distingue le lieu (wo?) et la destination (wohin?).', 10: 'Au chapitre 5, révise aussi les prépositions suivies du datif.' } },
          { slug: 'verbes-a-preposition', title: 'Les verbes à préposition', note: 'Distinguer woran, daran et an wen.', firstYear: 11,
            focus: { 11: 'Au chapitre 6, retiens le verbe avec sa préposition. Au chapitre 8, pose la question avec wo(r)- ou la préposition et un pronom.' } },
          { slug: 'tableaux-de-declinaisons', title: 'Les tableaux de déclinaisons', note: 'Retrouver une terminaison.', firstYear: 9,
            focus: { 9: 'Retrouve les articles et les pronoms au nominatif, à l’accusatif et au datif.', 10: 'Ajoute les terminaisons de l’adjectif, puis le datif au chapitre 8.', 11: 'Au chapitre 3, ajoute le génitif pour exprimer la possession.' } },
          { slug: 'le-genitif', title: 'Le génitif', note: 'Indiquer à qui appartient quelque chose.', firstYear: 11,
            focus: { 11: 'Au chapitre 3, commence par les articles des et der. Passe ensuite aux possessifs.' } },
        ],
      },
      {
        id: 'grammar-group-les-pronoms-personnels',
        title: 'Pronoms et possessifs',
        lessons: [
          { slug: 'les-pronoms-personnels', title: 'Les pronoms personnels', note: 'Remplacer un nom ou un groupe de mots.', firstYear: 9,
            focus: { 9: 'Commence par les pronoms à l’accusatif au chapitre 6, puis au datif au chapitre 7.' } },
          { slug: 'les-pronoms-possessifs', title: 'Les déterminants possessifs', note: 'Dire à qui appartient un objet.', firstYear: 9,
            focus: { 9: 'Au chapitre 3, commence par mein et meine, puis repère les objets à l’accusatif.', 10: 'Au chapitre 5, ajoute le datif après mit ou helfen.' } },
        ],
      },
      {
        id: 'grammar-group-les-adjectifs',
        title: 'Décrire et comparer',
        lessons: [
          { slug: 'dates-et-rangs', title: 'Les dates et les rangs', note: 'Lire une date et indiquer une place dans un classement.', firstYear: 9,
            focus: { 9: 'Au chapitre 4, annonce ton anniversaire avec im ou am.', 10: 'Au chapitre 2, ajoute les places dans un classement aux dates.', 11: 'Au chapitre 7, distingue la date du jour et celle d’un événement.' },
            firstYearPreview: { title: 'Les dates', note: 'Donner le jour ou le mois de ton anniversaire.' } },
          { slug: 'les-adjectifs', title: 'Les adjectifs', note: 'Accorder un adjectif.', firstYear: 10,
            focus: { 10: 'Commence avec ein au chapitre 4, puis der au chapitre 5. Ajoute le datif au chapitre 8.' } },
          { slug: 'le-comparatif', title: 'Le comparatif', note: 'Comparer deux personnes ou deux choses.', firstYear: 10,
            focus: { 10: 'Au chapitre 2, compare deux résultats avec als ou so … wie.' } },
          { slug: 'le-superlatif', title: 'Le superlatif', note: 'Dire qui est le plus grand, le plus rapide…', firstYear: 10,
            focus: { 10: 'Au chapitre 2, annonce un record avec am ou précise le nom.' } },
        ],
      },
    ],
    demo: {
      title: 'Observe le chien',
      question: 'Que devient l’article ?',
      options: [
        { label: 'Sujet', highlight: 'Der Hund', after: ' schläft.', role: 'nominative', translation: 'Le chien dort.', note: 'Le chien est celui qui dort.' },
        { label: 'Complément', before: 'Ich sehe ', highlight: 'den Hund', after: '.', role: 'accusative', translation: 'Je vois le chien.', note: 'Je vois qui ? Le chien.' },
      ],
    },
  },
  syntaxe: {
    topics: [
      {
        id: 'syntax-group-1',
        title: 'Construire une phrase',
        lessons: [
          { slug: 'la-place-du-verbe-principal', title: 'Phrase affirmative', note: 'Placer le verbe en deuxième position.', firstYear: 9,
            focus: { 9: 'Commence par un moment ou un lieu. Où places-tu le verbe ?' } },
          { slug: 'les-questions', title: 'Questions', note: 'Poser une question avec ou sans mot interrogatif.', firstYear: 9,
            focus: { 9: 'Au chapitre 1, pose une question avec ou sans mot interrogatif.', 10: 'Révise les questions directes avant de les intégrer à une phrase au chapitre 8.' } },
          { slug: 'les-phrases-avec-verbe-de-modalite', title: 'Phrase avec un verbe de modalité', note: 'Placer le verbe conjugué et l’infinitif.', firstYear: 9,
            focus: { 9: 'Place le modal conjugué et l’infinitif. Revois dürfen aux chapitres 4 et 6.', 10: 'Ajoute sollen au chapitre 3. Observe aussi la place du modal après weil.' } },
          { slug: 'les-phrases-au-passe-compose', title: 'Phrase au passé composé', note: 'Placer l’auxiliaire et le participe passé.', firstYear: 9,
            focus: { 9: 'Aux chapitres 6 et 7, encadre les compléments avec l’auxiliaire et le participe.' } },
          { slug: 'le-passif', title: 'Le passif au présent', note: 'Dire ce qui arrive à une personne ou à un objet.', firstYear: 11,
            focus: { 11: 'Au chapitre 2, repère ce qui change quand l’objet devient sujet.' } },
        ],
      },
      {
        id: 'syntax-group-2',
        title: 'Relier deux idées',
        lessons: [
          { slug: 'und-oder-aber-denn-also', title: 'und · oder · aber · denn', note: 'Relier deux phrases en gardant leur ordre.', firstYear: 9,
            focus: { 9: 'Garde l’ordre de la phrase après und, oder, aber et denn.', 10: 'Compare la place du verbe après denn et weil.', 11: 'Compare une raison avec denn et sa conséquence avec deshalb.' }, lang: 'de' },
          {
            slug: 'trotzdem-deshalb', title: 'trotzdem · deshalb · also', note: 'Mettre le verbe juste après le connecteur.', firstYear: 10,
            focus: { 10: 'Au chapitre 7, exprime un résultat inattendu avec trotzdem.', 11: 'Au chapitre 1, distingue la conséquence avec deshalb et le contraste avec trotzdem.' }, lang: 'de',
            firstYearPreview: { title: 'trotzdem', note: 'Relier deux idées avec « pourtant ».' },
          },
        ],
      },
      {
        id: 'syntax-group-3',
        title: 'Verbe à la fin',
        lessons: [
          { slug: 'weil', title: 'weil', note: 'Donner une raison avec « parce que ».', firstYear: 10,
            focus: { 10: 'Au chapitre 1, explique pourquoi et place le verbe de la raison à la fin.' }, lang: 'de' },
          { slug: 'wenn', title: 'wenn', note: 'Exprimer une condition ou une habitude.', firstYear: 10,
            focus: { 10: 'Au chapitre 3, exprime une condition ou une habitude avec wenn.', 11: 'Au chapitre 7, compare une habitude avec wenn et un moment unique du passé avec als.' }, lang: 'de' },
          { slug: 'dass', title: 'dass', note: 'Dire ce que tu penses ou ce que quelqu’un dit.', firstYear: 10,
            focus: { 10: 'Au chapitre 4, rapporte une opinion avec dass.' }, lang: 'de' },
          {
            slug: 'damit-wahrend-bevor-nachdem-als-obwohl', title: 'damit · während · bevor · nachdem · als · obwohl',
            note: 'Exprimer un but, un moment ou une opposition.', firstYear: 10,
            focus: { 10: 'Au chapitre 7, indique le but avec damit. Qui doit faire quoi ?', 11: 'Revois damit, puis ajoute le temps et l’opposition, notamment obwohl au chapitre 5 et als au chapitre 7.' }, lang: 'de',
            firstYearPreview: { title: 'damit', note: 'Exprimer un but avec « pour que ».' },
          },
        ],
      },
      {
        id: 'syntax-group-4',
        title: 'Autres constructions',
        lessons: [
          { slug: 'les-infinitives', title: 'zu · um … zu · anstatt … zu', note: 'Construire une phrase avec un infinitif.', firstYear: 11,
            focus: { 11: 'Commence par zu au chapitre 1. Ajoute anstatt … zu au chapitre 2 et um … zu au chapitre 3.' }, lang: 'de' },
          { slug: 'les-subordonnees-relatives', title: 'Les relatives', note: 'Préciser de qui ou de quoi tu parles.', firstYear: 11,
            focus: { 11: 'Au chapitre 1, travaille le nominatif et l’accusatif. Au chapitre 8, ajoute les relatives avec préposition.' } },
          { slug: 'les-questions-indirectes', title: 'Questions indirectes', note: 'Intégrer une question dans une autre phrase.', firstYear: 10,
            focus: { 10: 'Au chapitre 8, choisis entre ob et un mot interrogatif.' } },
        ],
      },
    ],
    demo: {
      title: 'Déplace le verbe',
      question: 'Où se place-t-il dans une question ?',
      options: [
        { label: 'Affirmation', before: 'Du ', highlight: 'spielst', after: ' Tennis.', role: 'verb', translation: 'Tu joues au tennis.', note: 'Le verbe vient après le sujet.' },
        { label: 'Question', highlight: 'Spielst', after: ' du Tennis?', role: 'verb', translation: 'Est-ce que tu joues au tennis ?', note: 'Dans cette question, le verbe vient en premier.' },
      ],
    },
  },
  conjugaison: {
    topics: [
      {
        id: 'conjugation-group-1',
        title: 'Présent et types de verbes',
        lessons: [
          { slug: 'present', title: 'Präsens', note: 'Réviser le présent appris en 7–8H.', firstYear: 9,
            focus: { 9: 'Revois les terminaisons, puis les verbes irréguliers du chapitre 3.' }, lang: 'de' },
          { slug: 'verbes-separables', title: 'Trennbare Verben', note: 'Placer la particule d’un verbe séparable.', firstYear: 9,
            focus: { 9: 'Repère la particule dans les consignes et les questions, puis avec un modal.' }, lang: 'de' },
          { slug: 'imperatif', title: 'Imperativ', note: 'Donner une consigne.', firstYear: 9,
            focus: { 9: 'Au chapitre 1, donne une consigne à plusieurs camarades (ihr). Au chapitre 2, adresse-toi à un seul (du).' }, lang: 'de' },
          { slug: 'verbes-de-modalite', title: 'Modalverben', note: 'Dire ce que tu peux, dois ou veux faire.', firstYear: 9, objectivesFromYear: 10,
            focus: { 9: 'Aux chapitres 4 et 6, distingue ne pas avoir le droit et ne pas être obligé.', 10: 'Ajoute sollen au chapitre 3. Au chapitre 6, repère les modaux au prétérit.' }, lang: 'de' },
          { slug: 'les-verbes-reflexifs', title: 'Reflexive Verben', note: 'Utiliser les verbes avec un pronom réfléchi.', firstYear: 10,
            focus: { 10: 'Au chapitre 3, raconte une émotion avec sich freuen ou sich ärgern.' }, lang: 'de' },
        ],
      },
      {
        id: 'conjugation-group-2',
        title: 'Passé et futur',
        lessons: [
          { slug: 'passe-compose', title: 'Perfekt', note: 'Former le passé composé.', firstYear: 9,
            focus: { 9: 'Au chapitre 6, travaille les participes réguliers. Au chapitre 7, ajoute les irréguliers avec haben ou sein.' }, lang: 'de' },
          {
            slug: 'preterit', title: 'Präteritum', note: 'Reconnaître les formes du prétérit.', firstYear: 9, objectivesFromYear: 11,
            focus: { 9: 'Au chapitre 4, raconte avec war et hatte.', 10: 'Au chapitre 6, reconnais les modaux au passé et révise war et hatte.', 11: 'Aux chapitres 2 et 7, repère aussi les verbes réguliers et les verbes forts dans un récit.' }, lang: 'de',
            firstYearPreview: { title: 'Präteritum', note: 'Revoir les formes war et hatte.' },
          },
          { slug: 'futur', title: 'Futur I', note: 'Parler de ce qui va arriver.', firstYear: 11,
            focus: { 11: 'Au chapitre 8, fais une prédiction avec werden et un infinitif.' }, lang: 'de' },
        ],
      },
      {
        id: 'conjugation-group-3',
        title: 'Souhaits et hypothèses',
        lessons: [
          { slug: 'konjunktiv-ii', title: 'Konjunktiv II', note: 'Exprimer un souhait, une hypothèse ou une demande polie.', firstYear: 11,
            focus: { 11: 'Au chapitre 5, exprime un souhait ou imagine une situation avec wenn.' }, lang: 'de' },
        ],
      },
    ],
    demo: {
      title: 'Change le sujet',
      question: 'Quelle forme prend le verbe ?',
      options: [
        { label: 'ich', before: 'Ich ', highlight: 'spiele', after: ' Tennis.', role: 'verb', translation: 'Je joue au tennis.', note: 'Avec « ich », la terminaison est -e.' },
        { label: 'du', before: 'Du ', highlight: 'spielst', after: ' Tennis.', role: 'verb', translation: 'Tu joues au tennis.', note: 'Avec « du », la terminaison est -st.' },
        { label: 'wir', before: 'Wir ', highlight: 'spielen', after: ' Tennis.', role: 'verb', translation: 'Nous jouons au tennis.', note: 'Avec « wir », la terminaison est -en.' },
      ],
    },
  },
};
