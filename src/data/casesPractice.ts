import type { GuidedStage } from '../lib/guidedPractice';

type ArticleItem = {
  sentence: string;
  french: string;
  choices: string[];
  answer: string;
  hint: string;
  explanation: string;
};

type CaseItem = ArticleItem & {
  noun: string;
  dictionaryForm: string;
  grammaticalCase: 'Nominatif' | 'Accusatif' | 'Datif';
};

type WriteItem = {
  french: string;
  clues: string;
  answer: string;
  alternative?: string;
  hint: string;
};

// Situations et lexique des chapitres de 9H sur l’école, la ville, la famille et les déplacements.
const articles: ArticleItem[] = [
  {
    sentence: '… Lehrer liest.', french: 'Le professeur lit.',
    choices: ['Die', 'Der', 'Den', 'Dem'], answer: 'Der',
    hint: 'Qui lit ? Le mot Lehrer est masculin.',
    explanation: 'Lehrer est le sujet. L’article masculin au nominatif est der.',
  },
  {
    sentence: '… Schülerin spielt Gitarre.', french: 'L’élève joue de la guitare.',
    choices: ['Der', 'Das', 'Dem', 'Die'], answer: 'Die',
    hint: 'Qui joue de la guitare ? Le mot Schülerin est féminin.',
    explanation: 'Schülerin est le sujet. L’article féminin au nominatif est die.',
  },
  {
    sentence: '… Kino ist hier.', french: 'Le cinéma est ici.',
    choices: ['Das', 'Die', 'Den', 'Dem'], answer: 'Das',
    hint: 'Qu’est-ce qui est ici ? Le mot Kino est neutre.',
    explanation: 'Kino est le sujet. L’article neutre au nominatif est das.',
  },
  {
    sentence: 'Ich suche … Bahnhof.', french: 'Je cherche la gare.',
    choices: ['der', 'das', 'den', 'dem'], answer: 'den',
    hint: 'Je cherche quoi ? Le mot Bahnhof est masculin.',
    explanation: 'Bahnhof est le complément direct de suchen. Au masculin, der devient den à l’accusatif.',
  },
  {
    sentence: 'Lina liest … Buch.', french: 'Lina lit le livre.',
    choices: ['den', 'dem', 'das', 'die'], answer: 'das',
    hint: 'Lina lit quoi ? Le mot Buch est neutre.',
    explanation: 'Buch est le complément direct. L’article neutre reste das à l’accusatif.',
  },
  {
    sentence: 'Mia besucht … Onkel.', french: 'Mia rend visite à l’oncle.',
    choices: ['dem', 'den', 'der', 'die'], answer: 'den',
    hint: 'En allemand, besuchen demande l’accusatif. Onkel est masculin.',
    explanation: 'Besuchen se construit avec un complément direct, d’où den Onkel.',
  },
  {
    sentence: 'Wir nehmen … Zug.', french: 'Nous prenons le train.',
    choices: ['das', 'der', 'dem', 'den'], answer: 'den',
    hint: 'Nous prenons quoi ? Le mot Zug est masculin.',
    explanation: 'Le train est le complément direct de nehmen. Au masculin accusatif, on dit den Zug.',
  },
  {
    sentence: 'Die Lehrerin gibt … Schüler ein Heft.', french: 'La professeure donne un cahier à l’élève.',
    choices: ['dem', 'der', 'den', 'die'], answer: 'dem',
    hint: 'À qui la professeure donne-t-elle le cahier ? Le mot Schüler est masculin.',
    explanation: 'L’élève reçoit le cahier. Avec geben, le destinataire est au datif. On dit dem Schüler.',
  },
  {
    sentence: 'Ich gebe … Kind ein Buch.', french: 'Je donne un livre à l’enfant.',
    choices: ['die', 'das', 'dem', 'den'], answer: 'dem',
    hint: 'À qui donnes-tu le livre ? Le mot Kind est neutre.',
    explanation: 'Kind est le destinataire au datif. L’article neutre au datif est dem.',
  },
  {
    sentence: 'Lina gibt … Schülerin den Stift.', french: 'Lina donne le stylo à l’élève.',
    choices: ['der', 'den', 'die', 'dem'], answer: 'der',
    hint: 'À qui Lina donne-t-elle le stylo ? Le mot Schülerin est féminin.',
    explanation: 'Schülerin est le destinataire au datif. Au féminin, l’article est der.',
  },
];

const classification: CaseItem[] = [
  {
    sentence: '… Fenster ist offen.', french: 'La fenêtre est ouverte.', noun: 'Fenster', dictionaryForm: 'das Fenster',
    choices: ['Den', 'Das', 'Die', 'Dem'], answer: 'Das', grammaticalCase: 'Nominatif',
    hint: 'Qu’est-ce qui est ouvert ? Repère le sujet de ist.',
    explanation: 'La fenêtre est le sujet. Fenster est neutre, donc on écrit das au nominatif.',
  },
  {
    sentence: '… Bus kommt um acht Uhr.', french: 'Le bus arrive à huit heures.', noun: 'Bus', dictionaryForm: 'der Bus',
    choices: ['Der', 'Den', 'Das', 'Dem'], answer: 'Der', grammaticalCase: 'Nominatif',
    hint: 'Qu’est-ce qui arrive à huit heures ?',
    explanation: 'Le bus est le sujet. Bus est masculin, donc on écrit der au nominatif.',
  },
  {
    sentence: '… Freundin wohnt in Basel.', french: 'L’amie habite à Bâle.', noun: 'Freundin', dictionaryForm: 'die Freundin',
    choices: ['Das', 'Der', 'Den', 'Die'], answer: 'Die', grammaticalCase: 'Nominatif',
    hint: 'Qui habite à Bâle ? Repère le sujet de wohnt.',
    explanation: 'Freundin est le sujet. Au féminin, l’article du nominatif est die.',
  },
  {
    sentence: 'Noah nimmt … Bus.', french: 'Noah prend le bus.', noun: 'Bus', dictionaryForm: 'der Bus',
    choices: ['die', 'der', 'den', 'dem'], answer: 'den', grammaticalCase: 'Accusatif',
    hint: 'Noah prend quoi ? Le bus est le complément direct de nehmen.',
    explanation: 'Le bus est le complément direct. Au masculin accusatif, der devient den.',
  },
  {
    sentence: 'Mia sieht … Fenster.', french: 'Mia voit la fenêtre.', noun: 'Fenster', dictionaryForm: 'das Fenster',
    choices: ['dem', 'das', 'den', 'die'], answer: 'das', grammaticalCase: 'Accusatif',
    hint: 'Mia voit quoi ? Identifie le rôle de la fenêtre par rapport à Mia et à sieht.',
    explanation: 'La fenêtre est le complément direct, donc elle est à l’accusatif. Au neutre, l’article reste das, comme au nominatif.',
  },
  {
    sentence: 'Wir besuchen … Freundin.', french: 'Nous rendons visite à l’amie.', noun: 'Freundin', dictionaryForm: 'die Freundin',
    choices: ['die', 'der', 'den', 'dem'], answer: 'die', grammaticalCase: 'Accusatif',
    hint: 'En allemand, besuchen prend un complément direct. Regarde le rôle du groupe en allemand.',
    explanation: 'Avec besuchen, Freundin est au cas du complément direct, l’accusatif. Au féminin, on emploie die comme au nominatif.',
  },
  {
    sentence: 'Ich gebe … Freund die Karte.', french: 'Je donne la carte à l’ami.', noun: 'Freund', dictionaryForm: 'der Freund',
    choices: ['dem', 'der', 'die', 'den'], answer: 'dem', grammaticalCase: 'Datif',
    hint: 'À qui est-ce que je donne la carte ?',
    explanation: 'Freund désigne le destinataire. Au masculin datif, der devient dem.',
  },
  {
    sentence: 'Lina gibt … Freundin ein Foto.', french: 'Lina donne une photo à l’amie.', noun: 'Freundin', dictionaryForm: 'die Freundin',
    choices: ['die', 'dem', 'das', 'der'], answer: 'der', grammaticalCase: 'Datif',
    hint: 'Qui reçoit la photo ?',
    explanation: 'L’amie est le destinataire. Au féminin datif, die devient der.',
  },
  {
    sentence: 'Lina kauft … Fahrkarte.', french: 'Lina achète un billet.', noun: 'Fahrkarte', dictionaryForm: 'eine Fahrkarte',
    choices: ['einem', 'eine', 'einen', 'einer'], answer: 'eine', grammaticalCase: 'Accusatif',
    hint: 'Lina achète quoi ? Le billet est le complément direct de kaufen.',
    explanation: 'Fahrkarte est féminin et complément direct. L’article indéfini est eine à l’accusatif.',
  },
  {
    sentence: 'Wir fahren mit … Zug.', french: 'Nous voyageons en train.', noun: 'Zug', dictionaryForm: 'der Zug',
    choices: ['den', 'dem', 'das', 'der'], answer: 'dem', grammaticalCase: 'Datif',
    hint: 'Regarde la préposition placée juste avant le groupe.',
    explanation: 'Mit impose le datif. Au masculin, on écrit donc mit dem Zug.',
  },
];

const writing: WriteItem[] = [
  {
    french: 'Le frère lit le livre.', clues: 'der Bruder · lesen · das Buch',
    answer: 'Der Bruder liest das Buch.',
    hint: 'Qui lit ? Mets le sujet au nominatif et conjugue lesen avec lui.',
  },
  {
    french: 'Le professeur écrit la question.', clues: 'der Lehrer · schreiben · die Frage',
    answer: 'Der Lehrer schreibt die Frage.',
    hint: 'Qu’est-ce que le professeur écrit ? Frage est féminin.',
  },
  {
    french: 'L’élève cherche le cahier.', clues: 'die Schülerin · suchen · das Heft',
    answer: 'Die Schülerin sucht das Heft.',
    hint: 'Repère le sujet, puis mets Heft, le complément direct, à l’accusatif.',
  },
  {
    french: 'Je vois le professeur.', clues: 'ich · sehen · der Lehrer',
    answer: 'Ich sehe den Lehrer.',
    hint: 'Je vois qui ? Mets le groupe masculin à l’accusatif.',
  },
  {
    french: 'Nous cherchons la gare.', clues: 'wir · suchen · der Bahnhof',
    answer: 'Wir suchen den Bahnhof.',
    hint: 'Nous cherchons quoi ? Bahnhof est masculin et se met ici à l’accusatif.',
  },
  {
    french: 'Lina prend le bus.', clues: 'Lina · nehmen · der Bus',
    answer: 'Lina nimmt den Bus.',
    hint: 'Prends la forme de nehmen à la troisième personne et mets Bus à l’accusatif.',
  },
  {
    french: 'Lina aide l’enfant.', clues: 'Lina · helfen · das Kind',
    answer: 'Lina hilft dem Kind.',
    hint: 'En allemand, helfen demande le datif. Kind est neutre.',
  },
  {
    french: 'Je donne le cahier au professeur.', clues: 'ich · geben · das Heft · der Lehrer',
    answer: 'Ich gebe dem Lehrer das Heft.', alternative: 'Ich gebe das Heft dem Lehrer.',
    hint: 'Le professeur reçoit le cahier. Mets le destinataire au datif.',
  },
  {
    french: 'La professeure donne un livre à l’élève.', clues: 'die Lehrerin · geben · ein Buch · der Schüler',
    answer: 'Die Lehrerin gibt dem Schüler ein Buch.', alternative: 'Die Lehrerin gibt ein Buch dem Schüler.',
    hint: 'Qu’est-ce que la professeure donne et à qui ? L’objet est à l’accusatif, le destinataire au datif.',
  },
  {
    french: 'Le frère donne le stylo à la professeure.', clues: 'der Bruder · geben · der Stift · die Lehrerin',
    answer: 'Der Bruder gibt der Lehrerin den Stift.', alternative: 'Der Bruder gibt den Stift der Lehrerin.',
    hint: 'Stift est masculin. Lehrerin est féminin. Trouve le cas de chaque groupe avant de choisir les articles.',
  },
];

export const casesStages = [
  {
    title: 'Choisir l’article',
    instruction: 'Choisis l’article qui manque.',
    items: articles.map(({ sentence, french, answer, choices, hint, explanation }) => ({
      kind: 'choice', sentence, french, explanation, correction: sentence.replace('…', answer),
      fields: [{ label: 'Article', lang: 'de', choices, answer, hint }],
    })),
  },
  {
    title: 'Cas et déterminant',
    instruction: 'Indique le cas du groupe surligné, puis choisis son déterminant.',
    items: classification.map(({ sentence, french, noun, dictionaryForm, grammaticalCase, choices, answer, explanation, hint }) => ({
      kind: 'choice', sentence, french, target: ' ' + noun, clues: dictionaryForm, explanation, correction: sentence.replace('…', answer),
      fields: [
        { label: 'Cas du groupe', choices: ['Nominatif', 'Accusatif', 'Datif'], answer: grammaticalCase, hint },
        { label: 'Déterminant', lang: 'de', choices, answer, hint: 'Le cas est juste. Vérifie le genre de ' + noun + ' pour trouver la bonne forme.' },
      ],
    })),
  },
  {
    title: 'Écrire la phrase',
    instruction: 'Écris la phrase avec les mots proposés. Commence par le sujet.',
    items: writing.map(({ french, clues, answer, alternative, hint }) => ({
      kind: 'write', french, clues, label: 'Ta phrase en allemand', answers: alternative ? [answer, alternative] : [answer],
      hint, correction: answer, explanation: 'Tu as trouvé les bonnes formes.',
    })),
  },
] satisfies GuidedStage[];
