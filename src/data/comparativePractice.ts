type Comparison = {
  prompt: string;
  start: string;
  end: string;
  answer: string;
  relation: 'plus' | 'equal' | 'less' | 'amount' | 'preference';
  base: string;
  comparative?: string;
  alternatives?: string[];
  alternativeSentences?: string[];
  explanation: string;
};

type ChooseComparison = Comparison & {
  words: string[];
  hint: string;
};

export type BuildComparison = Comparison & { cue: string };

export const comparisonChoose: ChooseComparison[] = [
  {
    prompt: 'Le sac bleu est plus petit que le rouge.',
    start: 'Die blaue Tasche ist', end: 'die rote.',
    base: 'klein', relation: 'plus', answer: 'kleiner als',
    words: ['klein', 'kleiner', 'kalt', 'kälter', 'so', 'als', 'wie'],
    hint: 'Cherche d’abord la forme de klein qui veut dire « plus petit ».',
    explanation: 'Klein devient kleiner. On relie les deux sacs avec als.',
  },
  {
    prompt: 'Le train roule plus vite que le bus.',
    start: 'Der Zug fährt', end: 'der Bus.',
    base: 'schnell', relation: 'plus', answer: 'schneller als',
    words: ['langsam', 'wie', 'schnell', 'als', 'langsamer', 'schneller', 'so'],
    hint: 'Pars de schnell pour exprimer une vitesse plus grande.',
    explanation: 'Schneller signifie « plus vite ». Als introduit le bus.',
  },
  {
    prompt: 'Ma chambre est aussi grande que la tienne.',
    start: 'Mein Zimmer ist', end: 'dein Zimmer.',
    base: 'gross', relation: 'equal', comparative: 'grösser', answer: 'so gross wie',
    words: ['gross', 'wie', 'alt', 'als', 'grösser', 'so', 'älter'],
    hint: 'Les deux chambres ont la même taille. Quels mots encadrent l’adjectif dans le modèle d’égalité ?',
    explanation: 'On garde gross et on le place entre so et wie.',
  },
  {
    prompt: 'Le deuxième exercice est plus difficile que le premier.',
    start: 'Die zweite Aufgabe ist', end: 'die erste.',
    base: 'schwierig', relation: 'plus', answer: 'schwieriger als',
    words: ['so', 'schwierig', 'leichter', 'als', 'schwieriger', 'leicht', 'wie'],
    hint: 'Schwierig veut dire « difficile ». Quelle forme veut dire « plus difficile » ?',
    explanation: 'On ajoute -er à schwierig, puis als introduit le premier exercice.',
  },
  {
    prompt: 'Le vélo rouge coûte aussi cher que le bleu.',
    start: 'Das rote Velo ist', end: 'das blaue.',
    base: 'teuer', relation: 'equal', comparative: 'teurer', answer: 'so teuer wie',
    words: ['teurer', 'klein', 'so', 'als', 'teuer', 'kleiner', 'wie'],
    hint: 'Les deux vélos ont le même prix. Garde la forme de départ de teuer.',
    explanation: 'So teuer wie indique que les deux vélos coûtent le même prix.',
  },
  {
    prompt: 'Ce film est meilleur que le livre.',
    start: 'Dieser Film ist', end: 'das Buch.',
    base: 'gut', relation: 'plus', answer: 'besser als',
    words: ['gut', 'wie', 'besser', 'interessant', 'als', 'so', 'interessanter'],
    hint: 'Gut a une forme particulière pour dire « meilleur ». Cherche-la dans les mots proposés.',
    explanation: 'Besser est le comparatif de gut. Als introduit le livre.',
  },
];

export const comparisonBuild: BuildComparison[] = [
  {
    prompt: 'Le sac à dos bleu est plus léger que le rouge.',
    cue: 'Adjectif de départ', base: 'leicht',
    start: 'Der blaue Rucksack ist', end: 'der rote.',
    relation: 'plus', answer: 'leichter als',
    explanation: 'Ajoute -er à leicht, puis emploie als devant le deuxième sac.',
  },
  {
    prompt: 'Il fait plus froid dehors que dans la maison.',
    cue: 'Adjectif de départ', base: 'kalt',
    start: 'Draussen ist es', end: 'im Haus.',
    relation: 'plus', answer: 'kälter als',
    explanation: 'Dans kalt, a devient ä au comparatif. Kälter est suivi de als.',
  },
  {
    prompt: 'Mia a le même âge que Lina.',
    cue: 'Adjectif de départ', base: 'alt',
    start: 'Mia ist', end: 'Lina.',
    relation: 'equal', comparative: 'älter', answer: 'so alt wie',
    alternatives: ['genauso alt wie', 'ebenso alt wie'],
    explanation: 'Pour le même âge, alt garde sa forme de base. On peut dire so alt wie ou genauso alt wie.',
  },
  {
    prompt: 'Noé nage mieux que Tom.',
    cue: 'Mot de départ', base: 'gut',
    start: 'Noé schwimmt', end: 'Tom.',
    relation: 'plus', answer: 'besser als',
    explanation: 'Gut a une forme particulière au comparatif, besser. Als introduit Tom.',
  },
  {
    prompt: 'Lina fait plus de sport que Tom. Complète uniquement la quantité.',
    cue: 'Mot de départ', base: 'viel',
    start: 'Lina macht', end: 'Sport als Tom.',
    relation: 'amount', answer: 'mehr',
    explanation: 'Mehr est le comparatif de viel. On écrit mehr Sport pour dire « plus de sport ».',
  },
  {
    prompt: 'Ce vélo est moins cher que l’autre.',
    cue: 'Adjectif de départ', base: 'teuer',
    start: 'Dieses Velo ist', end: 'das andere.',
    relation: 'less', answer: 'weniger teuer als',
    alternatives: ['billiger als', 'günstiger als', 'nicht so teuer wie'],
    explanation: 'Weniger teuer als et billiger als expriment tous deux un prix plus bas.',
  },
];

export const comparisonWrite: BuildComparison[] = [
  {
    prompt: 'Mia mesure 1,65 m et Lina 1,55 m. Compare leurs tailles en commençant par Mia.',
    cue: 'Adjectif de départ', base: 'groß',
    start: 'Mia ist', end: 'Lina.',
    relation: 'plus', answer: 'größer als',
    alternatives: ['zehn Zentimeter größer als', '10 cm größer als'],
    explanation: 'Groß devient größer, avec ö et -er. Als introduit la personne à laquelle on compare Mia.',
  },
  {
    prompt: 'Leo et Tom mettent le même temps pour courir 100 mètres. Compare leurs vitesses en commençant par Leo.',
    cue: 'Adverbe de départ', base: 'schnell',
    start: 'Leo läuft', end: 'Tom.',
    relation: 'equal', comparative: 'schneller', answer: 'so schnell wie',
    alternatives: ['genauso schnell wie', 'ebenso schnell wie'],
    alternativeSentences: ['Leo rennt so schnell wie Tom.', 'Leo rennt genauso schnell wie Tom.'],
    explanation: 'À vitesse égale, schnell garde sa forme de base entre so ou genauso et wie.',
  },
  {
    prompt: 'Aujourd’hui, il fait 23 °C. Hier, il faisait 18 °C. Compare les températures en commençant par Heute.',
    cue: 'Adjectif de départ', base: 'warm',
    start: 'Heute ist es', end: 'gestern.',
    relation: 'plus', answer: 'wärmer als',
    alternatives: ['fünf Grad wärmer als', 'um fünf Grad wärmer als', '5 Grad wärmer als'],
    explanation: 'Warm devient wärmer. Als introduit le moment avec lequel on compare aujourd’hui.',
  },
  {
    prompt: 'Tu préfères boire du thé plutôt que du café. Écris ta préférence en commençant par Ich.',
    cue: 'Mot de départ', base: 'gern',
    start: 'Ich trinke', end: 'Kaffee.',
    relation: 'preference', answer: 'lieber Tee als',
    alternatives: ['Tee lieber als'],
    explanation: 'Lieber est le comparatif de gern. Als introduit la boisson que tu aimes moins.',
  },
  {
    prompt: 'Anna a 14 ans et Ben en a 13. Compare leur âge en commençant par Ben.',
    cue: 'Adjectif de départ', base: 'jung',
    start: 'Ben ist', end: 'Anna.',
    relation: 'plus', answer: 'jünger als',
    alternatives: ['ein Jahr jünger als'],
    explanation: 'Jung devient jünger avec ü et -er. Als introduit Anna.',
  },
  {
    prompt: 'Le livre rouge et le bleu font chacun 2 cm d’épaisseur. Commence par Das rote Buch.',
    cue: 'Adjectif de départ', base: 'dick',
    start: 'Das rote Buch ist', end: 'das blaue Buch.',
    relation: 'equal', comparative: 'dicker', answer: 'so dick wie',
    alternatives: ['genauso dick wie', 'ebenso dick wie'],
    alternativeSentences: [
      'Das rote Buch ist so dick wie das blaue.',
      'Das rote Buch ist genauso dick wie das blaue.',
      'Das rote Buch ist ebenso dick wie das blaue.',
    ],
    explanation: 'Pour la même épaisseur, on garde dick entre so et wie. On peut dire das blaue Buch ou simplement das blaue.',
  },
];

export const comparisonStages = [
  { mode: 'choose', title: 'Choisir les mots', items: comparisonChoose },
  { mode: 'build', title: 'Compléter', guide: 'Écris ce qui manque dans la phrase.', items: comparisonBuild },
  { mode: 'write', title: 'Écrire une phrase', guide: 'Écris en allemand la phrase entière, avec la comparaison.', items: comparisonWrite },
] as const;

export function comparisonModel(item: Comparison) {
  return [item.start, item.answer, item.end].join(' ');
}

export function normalizeComparison(text: string) {
  return text.normalize('NFC').trim().toLowerCase().replace(/[.!?]+$/, '').trim()
    .replace(/\s+/g, ' ').replaceAll('ä', 'ae').replaceAll('ö', 'oe').replaceAll('ü', 'ue').replaceAll('ß', 'ss');
}

function constructionHint(item: Comparison, key: string) {
  const base = normalizeComparison(item.base);
  switch (item.relation) {
    case 'plus': {
      const adjective = normalizeComparison(item.answer).split(' ')[0];
      if (key === adjective || key === adjective + ' wie') return 'Après le comparatif, cherche le mot qui introduit le deuxième élément.';
      if (key === base + ' als' || key === base + 'er als') return 'Pars de ' + item.base + ' et vérifie sa forme au comparatif.';
      break;
    }
    case 'equal': {
      const match = key.match(/^(?:so|genauso|ebenso) (.+)$/);
      if (match?.[1] === base || match?.[1] === base + ' als') return 'Les deux éléments sont au même degré. Cherche le lien qui va avec so.';
      if (item.comparative && match?.[1] === normalizeComparison(item.comparative) + ' wie') return 'Pour une égalité, garde l’adjectif de départ.';
      break;
    }
    case 'less':
      if (key === 'weniger teuer' || key === 'weniger teuer wie') return 'Weniger indique une différence. Cherche le mot qui introduit le deuxième vélo.';
      if (key === 'weniger teurer als') return 'Weniger suffit pour exprimer « moins ». Garde l’adjectif de départ.';
      break;
    case 'amount':
      if (key === 'viel' || key === 'vieler' || key === 'mehr als') return 'Cherche la forme de viel qui indique une quantité plus grande. Als est déjà dans la phrase.';
      break;
    case 'preference':
      if (key === 'lieber tee' || key === 'lieber tee wie') return 'Cherche le lien qui introduit le café après lieber Tee.';
      if (key === 'gern tee als') return 'Pour dire « je préfère », utilise le comparatif de gern.';
      break;
  }
}

export function checkComparisonText(item: Comparison, answer: string, fullSentence: boolean) {
  const text = normalizeComparison(answer);
  const start = normalizeComparison(item.start) + ' ';
  const end = ' ' + normalizeComparison(item.end);
  const hasFrame = text.startsWith(start) && text.endsWith(end) && text.length > start.length + end.length;
  const group = hasFrame ? text.slice(start.length, -end.length) : fullSentence ? '' : text;
  const answers = [item.answer, ...(item.alternatives ?? [])].map(normalizeComparison);
  const alternate = item.alternativeSentences?.some(sentence => normalizeComparison(sentence) === text);
  if (answers.includes(group) || alternate) return { state: 'correct' as const, message: 'Juste. ' + item.explanation };

  const hint = constructionHint(item, group);
  if (hint) return { state: 'retry' as const, message: hint };
  return {
    state: 'compare' as const,
    message: 'Vérifie si ta réponse garde le sens demandé. Tu peux t’appuyer sur les exemples de la fiche pour vérifier une autre formulation.',
  };
}
