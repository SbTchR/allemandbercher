import type { GuidedStage } from '../lib/guidedPractice';

type Replacement = {
  before: string;
  focus: string;
  after: string;
  pronoun: string;
  hint: string;
  explanation: string;
};

type Recognition = Replacement & { choices: string[] };
type Reformulation = Replacement & { caseSensitive?: boolean };
type Dialogue = {
  french: string;
  sentence: string;
  pronoun: string;
  hint: string;
  explanation: string;
  caseSensitive?: boolean;
};

// Phrases originales à partir du lexique de la sortie de classe et de l’amitié (9H K6–K7).
const recognition: Recognition[] = [
  {
    before: '', focus: 'Mein Freund', after: ' wartet am Bahnhof.', pronoun: 'Er',
    choices: ['Es', 'Er', 'Sie', 'Wir'],
    hint: 'Qui attend ? Freund est un nom masculin.',
    explanation: 'Mein Freund est sujet. Le pronom masculin au nominatif est er.',
  },
  {
    before: '', focus: 'Das Heft', after: ' ist hier.', pronoun: 'Es',
    choices: ['Er', 'Wir', 'Es', 'Sie'],
    hint: 'Qu’est-ce qui est ici ? Das Heft est un nom neutre.',
    explanation: 'Das Heft est sujet. Pour un nom neutre au nominatif, on emploie es.',
  },
  {
    before: '', focus: 'Mia und Noah', after: ' fahren nach Basel.', pronoun: 'Sie',
    choices: ['Ihr', 'Wir', 'Er', 'Sie'],
    hint: 'On parle de deux personnes qui font le trajet.',
    explanation: 'Mia et Noah sont le sujet au pluriel. On emploie sie, avec une majuscule en début de phrase.',
  },
  {
    before: 'Ich sehe ', focus: 'den Lehrer', after: '.', pronoun: 'ihn',
    choices: ['er', 'ihm', 'ihn', 'sie'],
    hint: 'Je vois qui ? Lehrer est masculin et le groupe est complément direct.',
    explanation: 'On reprend le complément direct masculin avec ihn à l’accusatif.',
  },
  {
    before: 'Mia sucht ', focus: 'die Fahrkarte', after: '.', pronoun: 'sie',
    choices: ['ihn', 'sie', 'es', 'ihr'],
    hint: 'Mia cherche quoi ? Fahrkarte est féminin.',
    explanation: 'Fahrkarte est le complément direct de sucht. Au féminin accusatif, on emploie sie.',
  },
  {
    before: 'Wir kaufen ', focus: 'das Buch', after: '.', pronoun: 'es',
    choices: ['es', 'ihm', 'sie', 'ihn'],
    hint: 'Buch est neutre. Repère le complément direct de kaufen.',
    explanation: 'Le complément direct neutre se reprend par es à l’accusatif.',
  },
  {
    before: 'Noah trifft ', focus: 'Lea und Lina', after: ' im Park.', pronoun: 'sie',
    choices: ['ihnen', 'ihn', 'euch', 'sie'],
    hint: 'Noah rencontre qui ? Il parle de deux personnes.',
    explanation: 'Lea et Lina sont complément direct au pluriel. On emploie sie à l’accusatif.',
  },
  {
    before: 'Wir helfen ', focus: 'dem Lehrer', after: '.', pronoun: 'ihm',
    choices: ['ihn', 'ihr', 'ihm', 'er'],
    hint: 'En allemand, helfen demande le datif. Lehrer est masculin.',
    explanation: 'Le pronom masculin au datif est ihm.',
  },
  {
    before: 'Mia antwortet ', focus: 'ihrer Freundin', after: '.', pronoun: 'ihr',
    choices: ['ihr', 'sie', 'ihm', 'ihrer'],
    hint: 'Mia répond à qui ? Freundin est féminin.',
    explanation: 'Antworten se construit avec le datif. Au féminin, on emploie ihr.',
  },
  {
    before: 'Wir geben ', focus: 'den Kindern', after: ' die Fahrkarten.', pronoun: 'ihnen',
    choices: ['sie', 'ihnen', 'ihm', 'euch'],
    hint: 'Qui reçoit les billets ? Il s’agit de plusieurs enfants.',
    explanation: 'Les destinataires sont au datif. Quand on parle d’eux, on écrit ihnen.',
  },
];

const dialogues: Dialogue[] = [
  {
    french: 'Nous jouons au tennis.', sentence: '… spielen Tennis.', pronoun: 'Wir',
    hint: '« Nous » est sujet et comprend la personne qui parle.',
    explanation: 'Wir est le pronom sujet pour « nous ».',
  },
  {
    french: 'Vous êtes à la gare. Tu parles à deux camarades.', sentence: '… seid am Bahnhof.', pronoun: 'Ihr',
    hint: 'Tu tutoies plusieurs personnes. Elles sont le sujet de seid.',
    explanation: 'Ihr est le pronom sujet quand on s’adresse à plusieurs personnes qu’on tutoie.',
  },
  {
    french: 'Noah me voit.', sentence: 'Noah sieht ….', pronoun: 'mich',
    hint: 'Noah voit qui ? La personne qui parle est complément direct.',
    explanation: 'La forme de ich à l’accusatif est mich.',
  },
  {
    french: 'Mia te voit. Tu parles à une camarade.', sentence: 'Mia sieht ….', pronoun: 'dich',
    hint: '« Te » désigne la personne à qui tu parles. Il est complément direct.',
    explanation: 'La forme de du à l’accusatif est dich.',
  },
  {
    french: 'Je vous vois. Tu parles à deux camarades.', sentence: 'Ich sehe ….', pronoun: 'euch',
    hint: 'Tu tutoies plusieurs personnes. Le verbe sehen demande l’accusatif.',
    explanation: 'La forme de ihr à l’accusatif est euch.',
  },
  {
    french: 'Je vous vois, Madame Keller. Tu la vouvoies.', sentence: 'Ich sehe …, Frau Keller.', pronoun: 'Sie',
    hint: 'Sehen demande l’accusatif. Le pronom de politesse garde sa majuscule au milieu de la phrase.',
    explanation: 'Au vouvoiement, Sie garde la même forme à l’accusatif.',
    caseSensitive: true,
  },
  {
    french: 'Mia m’aide.', sentence: 'Mia hilft ….', pronoun: 'mir',
    hint: 'Helfen demande le datif. « Me » désigne la personne qui parle.',
    explanation: 'La forme de ich au datif est mir.',
  },
  {
    french: 'Je te donne le billet.', sentence: 'Ich gebe … die Fahrkarte.', pronoun: 'dir',
    hint: 'À qui est-ce que je donne le billet ? Dans ce dialogue, je te tutoie.',
    explanation: 'Avec geben, le destinataire est au datif. La forme de du est alors dir.',
  },
  {
    french: 'Le professeur nous répond.', sentence: 'Der Lehrer antwortet ….', pronoun: 'uns',
    hint: 'À qui le professeur répond-il ? Prends la forme de wir au datif.',
    explanation: 'La forme de wir au datif est uns.',
  },
  {
    french: 'Je vous remercie, Monsieur Meier. Tu le vouvoies.', sentence: 'Ich danke …, Herr Meier.', pronoun: 'Ihnen',
    hint: 'Danken demande le datif. Le pronom de politesse garde sa majuscule.',
    explanation: 'La forme du vouvoiement au datif est Ihnen.',
    caseSensitive: true,
  },
];

const reformulations: Reformulation[] = [
  {
    before: '', focus: 'Meine Freundin', after: ' spielt Gitarre.', pronoun: 'Sie',
    hint: 'Ma copine est le sujet. Choisis le pronom féminin au nominatif.',
    explanation: 'Le pronom sujet sie prend ici une majuscule en début de phrase.',
  },
  {
    before: '', focus: 'Das Kind', after: ' wartet hier.', pronoun: 'Es',
    hint: 'Qui attend ici ? Kind est neutre en allemand.',
    explanation: 'Au nominatif, le pronom de das Kind est es.',
  },
  {
    before: '', focus: 'Die Freunde', after: ' kommen um acht Uhr.', pronoun: 'Sie',
    hint: 'Qui arrive à huit heures ? Le groupe est sujet au pluriel.',
    explanation: 'On reprend die Freunde avec sie, au pluriel.',
  },
  {
    before: 'Mia besucht ', focus: 'ihren Bruder', after: '.', pronoun: 'ihn',
    hint: 'Besuchen demande l’accusatif. Bruder est masculin.',
    explanation: 'Ihn remplace le complément direct masculin.',
  },
  {
    before: 'Ich finde ', focus: 'die Fahrkarte', after: '.', pronoun: 'sie',
    hint: 'Je trouve quoi ? Le mot Fahrkarte est féminin.',
    explanation: 'Le pronom féminin accusatif est sie.',
  },
  {
    before: 'Noah sucht ', focus: 'das Handy', after: '.', pronoun: 'es',
    hint: 'Noah cherche quoi ? Handy est neutre.',
    explanation: 'À l’accusatif, le pronom neutre est es.',
  },
  {
    before: 'Wir sehen ', focus: 'unsere Freunde', after: '.', pronoun: 'sie',
    hint: 'Nous voyons qui ? Ici, le complément direct est au pluriel.',
    explanation: 'Le pronom accusatif au pluriel est sie.',
  },
  {
    before: 'Mia gibt ', focus: 'dem Lehrer', after: ' das Heft.', pronoun: 'ihm',
    hint: 'À qui Mia donne-t-elle le cahier ? Le destinataire est masculin.',
    explanation: 'Le professeur est le destinataire au datif. On écrit ihm.',
  },
  {
    before: 'Ich antworte ', focus: 'meiner Freundin', after: '.', pronoun: 'ihr',
    hint: 'À qui réponds-tu ? Le groupe féminin est au datif.',
    explanation: 'La forme du pronom féminin au datif est ihr.',
  },
  {
    before: 'Lina hilft ', focus: 'den Schülern', after: '.', pronoun: 'ihnen',
    hint: 'Helfen demande le datif. Pour parler des élèves, écris le pronom en minuscule.',
    explanation: 'On écrit ihnen pour parler des élèves. Ihnen avec une majuscule marque le vouvoiement.',
    caseSensitive: true,
  },
];

function replacement({ before, focus, after, pronoun, explanation }: Replacement) {
  return { source: { before, focus, after }, correction: before + pronoun + after, explanation };
}

export const personalPronounStages = [
  {
    title: 'Choisir le pronom',
    instruction: 'Choisis le pronom qui remplace le groupe souligné.',
    items: recognition.map((item) => ({
      ...replacement(item), kind: 'choice', sentence: item.before + '…' + item.after,
      fields: [{ label: 'Pronom personnel', lang: 'de', choices: item.choices, answer: item.pronoun, hint: item.hint }],
    })),
  },
  {
    title: 'Écrire le pronom',
    instruction: 'Écris le pronom qui manque. Garde la majuscule du vouvoiement.',
    items: dialogues.map(({ french, sentence, pronoun, hint, explanation, caseSensitive }) => ({
      kind: 'write', french, sentence, label: 'Ton pronom', answers: [pronoun], hint, explanation,
      correction: sentence.replace('…', pronoun), caseSensitive,
    })),
  },
  {
    title: 'Réécrire la phrase',
    instruction: 'Réécris la phrase en remplaçant seulement le groupe souligné.',
    items: reformulations.map((item) => {
      const version = replacement(item);
      return {
        ...version, kind: 'write', label: 'Ta phrase en allemand', answers: [version.correction],
        hint: item.hint, caseSensitive: item.caseSensitive,
      };
    }),
  },
] satisfies GuidedStage[];
