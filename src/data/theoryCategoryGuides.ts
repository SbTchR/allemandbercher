export type TheoryCategory = 'grammaire' | 'syntaxe' | 'conjugaison';

type Lesson = {
  slug: string;
  title: string;
  note: string;
  firstYear: 9 | 10 | 11;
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
          { slug: 'les-cas-theorie-de-base', title: 'Nominatif, accusatif, datif', note: 'Repérer le rôle d’un groupe.', firstYear: 9 },
          { slug: 'les-prepositions', title: 'Les prépositions', note: 'Choisir le cas après une préposition.', firstYear: 9 },
          { slug: 'verbes-a-preposition', title: 'Les verbes à préposition', note: 'Distinguer woran, daran et an wen.', firstYear: 11 },
          { slug: 'tableaux-de-declinaisons', title: 'Les tableaux de déclinaisons', note: 'Retrouver une terminaison.', firstYear: 9 },
          { slug: 'le-genitif', title: 'Le génitif', note: 'Indiquer à qui appartient quelque chose.', firstYear: 11 },
        ],
      },
      {
        id: 'grammar-group-les-pronoms-personnels',
        title: 'Pronoms et possessifs',
        lessons: [
          { slug: 'les-pronoms-personnels', title: 'Les pronoms personnels', note: 'Remplacer un nom ou un groupe de mots.', firstYear: 9 },
          { slug: 'les-pronoms-possessifs', title: 'Les déterminants possessifs', note: 'Dire à qui appartient un objet.', firstYear: 9 },
        ],
      },
      {
        id: 'grammar-group-les-adjectifs',
        title: 'Décrire et comparer',
        lessons: [
          { slug: 'dates-et-rangs', title: 'Les dates et les rangs', note: 'Lire une date et indiquer une place dans un classement.', firstYear: 9,
            firstYearPreview: { title: 'Les dates', note: 'Donner le jour ou le mois de ton anniversaire.' } },
          { slug: 'les-adjectifs', title: 'Les adjectifs', note: 'Accorder un adjectif.', firstYear: 10 },
          { slug: 'le-comparatif', title: 'Le comparatif', note: 'Comparer deux personnes ou deux choses.', firstYear: 10 },
          { slug: 'le-superlatif', title: 'Le superlatif', note: 'Dire qui est le plus grand, le plus rapide…', firstYear: 10 },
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
          { slug: 'la-place-du-verbe-principal', title: 'Phrase affirmative', note: 'Placer le verbe en deuxième position.', firstYear: 9 },
          { slug: 'les-questions', title: 'Questions', note: 'Poser une question avec ou sans mot interrogatif.', firstYear: 9 },
          { slug: 'les-phrases-avec-verbe-de-modalite', title: 'Phrase avec un verbe de modalité', note: 'Placer le verbe conjugué et l’infinitif.', firstYear: 9 },
          { slug: 'les-phrases-au-passe-compose', title: 'Phrase au passé composé', note: 'Placer l’auxiliaire et le participe passé.', firstYear: 9 },
          { slug: 'le-passif', title: 'Le passif au présent', note: 'Dire ce qui arrive à une personne ou à un objet.', firstYear: 11 },
        ],
      },
      {
        id: 'syntax-group-2',
        title: 'Relier deux idées',
        lessons: [
          { slug: 'und-oder-aber-denn-also', title: 'und · oder · aber · denn', note: 'Relier deux phrases en gardant leur ordre.', firstYear: 9, lang: 'de' },
          {
            slug: 'trotzdem-deshalb', title: 'trotzdem · deshalb · also', note: 'Mettre le verbe juste après le connecteur.', firstYear: 10, lang: 'de',
            firstYearPreview: { title: 'trotzdem', note: 'Relier deux idées avec « pourtant ».' },
          },
        ],
      },
      {
        id: 'syntax-group-3',
        title: 'Verbe à la fin',
        lessons: [
          { slug: 'weil', title: 'weil', note: 'Donner une raison avec « parce que ».', firstYear: 10, lang: 'de' },
          { slug: 'wenn', title: 'wenn', note: 'Exprimer une condition ou une habitude.', firstYear: 10, lang: 'de' },
          { slug: 'dass', title: 'dass', note: 'Dire ce que tu penses ou ce que quelqu’un dit.', firstYear: 10, lang: 'de' },
          {
            slug: 'damit-wahrend-bevor-nachdem-als-obwohl', title: 'damit · während · bevor · nachdem · als · obwohl',
            note: 'Exprimer un but, un moment ou une opposition.', firstYear: 10, lang: 'de',
            firstYearPreview: { title: 'damit', note: 'Exprimer un but avec « pour que ».' },
          },
        ],
      },
      {
        id: 'syntax-group-4',
        title: 'Autres constructions',
        lessons: [
          { slug: 'les-infinitives', title: 'zu · um … zu · anstatt … zu', note: 'Construire une phrase avec un infinitif.', firstYear: 11, lang: 'de' },
          { slug: 'les-subordonnees-relatives', title: 'Les relatives', note: 'Préciser de qui ou de quoi tu parles.', firstYear: 11 },
          { slug: 'les-questions-indirectes', title: 'Questions indirectes', note: 'Intégrer une question dans une autre phrase.', firstYear: 10 },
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
          { slug: 'present', title: 'Präsens', note: 'Réviser le présent appris en 7–8H.', firstYear: 9, lang: 'de' },
          { slug: 'verbes-separables', title: 'Trennbare Verben', note: 'Placer la particule d’un verbe séparable.', firstYear: 9, lang: 'de' },
          { slug: 'imperatif', title: 'Imperativ', note: 'Donner une consigne.', firstYear: 9, lang: 'de' },
          { slug: 'verbes-de-modalite', title: 'Modalverben', note: 'Dire ce que tu peux, dois ou veux faire.', firstYear: 9, lang: 'de' },
          { slug: 'les-verbes-reflexifs', title: 'Reflexive Verben', note: 'Utiliser les verbes avec un pronom réfléchi.', firstYear: 10, lang: 'de' },
        ],
      },
      {
        id: 'conjugation-group-2',
        title: 'Passé et futur',
        lessons: [
          { slug: 'passe-compose', title: 'Perfekt', note: 'Former le passé composé.', firstYear: 9, lang: 'de' },
          {
            slug: 'preterit', title: 'Präteritum', note: 'Reconnaître les formes du prétérit.', firstYear: 9, lang: 'de',
            firstYearPreview: { title: 'Präteritum', note: 'Revoir les formes war et hatte.' },
          },
          { slug: 'futur', title: 'Futur I', note: 'Parler de ce qui va arriver.', firstYear: 11, lang: 'de' },
        ],
      },
      {
        id: 'conjugation-group-3',
        title: 'Souhaits et hypothèses',
        lessons: [
          { slug: 'konjunktiv-ii', title: 'Konjunktiv II', note: 'Exprimer un souhait, une hypothèse ou une demande polie.', firstYear: 11, lang: 'de' },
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
