export type FindComparison = {
  prompt: string;
  groups: string[];
  answer: number;
  hint: string;
  explanation: string;
};

export type BuildComparison = {
  prompt: string;
  cue: string;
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

export const comparisonFind: FindComparison[] = [
  {
    prompt: 'Quel mot introduit le deuxième objet dont on compare le prix ?',
    groups: ['Der Ball', 'ist', 'billiger', 'als', 'das Spiel'],
    answer: 3,
    hint: 'Repère le petit mot juste avant das Spiel.',
    explanation: 'Als introduit das Spiel. Billiger als veut dire « moins cher que ».',
  },
  {
    prompt: 'Quel mot placé avant dick annonce la même épaisseur ?',
    groups: ['Das rote Heft', 'ist', 'so', 'dick', 'wie', 'das blaue Heft'],
    answer: 2,
    hint: 'Pour « aussi épais que », cherche le petit mot qui précède l’adjectif.',
    explanation: 'So précède dick et wie introduit le deuxième cahier.',
  },
  {
    prompt: 'Repère le mot qui veut dire « plus vite ».',
    groups: ['Lea', 'läuft', 'schneller', 'als', 'ihr Bruder'],
    answer: 2,
    hint: 'Cherche la forme de schnell qui indique une différence de vitesse.',
    explanation: 'Schnell devient schneller avec la terminaison -er.',
  },
  {
    prompt: 'Lina et Ben dessinent aussi bien l’un que l’autre. Quel mot introduit Ben ?',
    groups: ['Lina', 'zeichnet', 'genauso', 'gut', 'wie', 'Ben'],
    answer: 4,
    hint: 'Cherche le lien qui vient après genauso gut.',
    explanation: 'Avec genauso gut, on utilise wie pour introduire Ben.',
  },
  {
    prompt: 'Quel mot montre que tu préfères lire des BD ?',
    groups: ['Ich', 'lese', 'lieber', 'Comics', 'als', 'Romane'],
    answer: 2,
    hint: 'Pour dire « je préfère lire », cherche le mot qui complète ich lese.',
    explanation: 'Lieber est le comparatif de gern. Ich lese lieber veut dire « je préfère lire ».',
  },
  {
    prompt: 'Repère le mot qui veut dire « moins ».',
    groups: ['Die zweite Aufgabe', 'ist', 'weniger', 'schwierig', 'als', 'die erste'],
    answer: 2,
    hint: 'Le mot qui indique « moins » se place devant schwierig.',
    explanation: 'Weniger schwierig als signifie « moins difficile que ».',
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
    prompt: 'À l’entraînement, Noé joue mieux que Tom.',
    cue: 'Mot de départ', base: 'gut',
    start: 'Noé spielt im Training', end: 'Tom.',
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
    prompt: 'Le sac à dos bleu et le vert pèsent chacun 4 kg. Compare leur poids en commençant par Der blaue Rucksack.',
    cue: 'Adjectif de départ', base: 'schwer',
    start: 'Der blaue Rucksack ist', end: 'der grüne Rucksack.',
    relation: 'equal', comparative: 'schwerer', answer: 'so schwer wie',
    alternatives: ['genauso schwer wie', 'ebenso schwer wie'],
    alternativeSentences: [
      'Der blaue Rucksack ist so schwer wie der grüne.',
      'Der blaue Rucksack ist genauso schwer wie der grüne.',
      'Der blaue Rucksack ist ebenso schwer wie der grüne.',
    ],
    explanation: 'Pour le même poids, on garde schwer. On peut reprendre der grüne Rucksack ou dire simplement der grüne.',
  },
];

export const comparisonStages = [
  { mode: 'find', title: 'Repérer', guide: 'Sélectionne le mot demandé dans la phrase.', items: comparisonFind },
  { mode: 'build', title: 'Compléter', guide: 'Écris ce qui manque dans la phrase.', items: comparisonBuild },
  { mode: 'write', title: 'Écrire une phrase', guide: 'Écris en allemand la phrase entière, avec la comparaison.', items: comparisonWrite },
] as const;

export function comparisonModel(item: BuildComparison) {
  return [item.start, item.answer, item.end].join(' ');
}

export function normalizeComparison(text: string) {
  return text.normalize('NFC').trim().toLowerCase().replace(/[.!?]+$/, '').trim()
    .replace(/\s+/g, ' ').replaceAll('ä', 'ae').replaceAll('ö', 'oe').replaceAll('ü', 'ue').replaceAll('ß', 'ss');
}

function constructionHint(item: BuildComparison, key: string) {
  const base = normalizeComparison(item.base);
  switch (item.relation) {
    case 'plus': {
      const adjective = normalizeComparison(item.answer).split(' ')[0];
      if (key === adjective || key === adjective + ' wie') return 'Après le comparatif, cherche le mot qui introduit le deuxième élément.';
      if (key === base + ' als' || key === base + 'er als') return 'Vérifie le comparatif de ' + item.base + '. Certains mots ont une forme particulière.';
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

export function checkComparisonText(item: BuildComparison, answer: string, fullSentence: boolean) {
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
