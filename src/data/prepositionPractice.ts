type Item = {
  situation: string;
  stem: string;
  words: string;
  answer: string;
  hint: string;
  explanation: string;
  form?: string;
  options?: string[];
  alternatives?: string[];
  wrongCase?: string[];
};

type Stage = { mode: 'case' | 'article' | 'write'; title: string; guide: string; items: Item[] };

const cases = ['Accusatif', 'Datif'];
const definite = ['der', 'den', 'dem', 'die', 'das'];

export const prepositionStages: Stage[] = [
  {
    mode: 'case',
    title: 'Trouver le cas',
    guide: 'Choisis le cas du groupe qui complète la phrase.',
    items: [
      {
        situation: 'Pour rejoindre le terrain, nous traversons le parc.',
        stem: 'Wir gehen …', words: 'durch + der Park', answer: 'Accusatif', form: 'durch den Park', options: cases,
        hint: 'Retrouve durch dans les listes de prépositions à cas fixe.',
        explanation: 'Durch demande l’accusatif. Der Park devient den Park.',
      },
      {
        situation: 'Je vais à l’école en bus.',
        stem: 'Ich fahre … zur Schule.', words: 'mit + der Bus', answer: 'Datif', form: 'mit dem Bus', options: cases,
        hint: 'Mit indique ici le moyen de transport. Cherche le cas fixé par mit.',
        explanation: 'Mit demande le datif, même dans une phrase qui parle d’un trajet.',
      },
      {
        situation: 'Les enfants sont déjà dans le jardin. Ils courent à l’intérieur.',
        stem: 'Die Kinder laufen …', words: 'in + der Garten', answer: 'Datif', form: 'im Garten', options: cases,
        hint: 'Demande-toi où se déroule la course. Les enfants sont déjà dans le jardin.',
        explanation: 'Le jardin est le lieu de la course. In dem Garten se contracte souvent en im Garten.',
      },
      {
        situation: 'Le chien était dans la rue. Il entre dans le jardin en courant.',
        stem: 'Der Hund läuft …', words: 'in + der Garten', answer: 'Accusatif', form: 'in den Garten', options: cases,
        hint: 'Repère l’endroit où le chien veut arriver.',
        explanation: 'Le jardin est la destination. Avec in, on emploie l’accusatif den Garten.',
      },
      {
        situation: 'J’attends devant la salle de sport.',
        stem: 'Ich warte …', words: 'vor + die Turnhalle', answer: 'Datif', form: 'vor der Turnhalle', options: cases,
        hint: 'Demande-toi où se passe l’attente.',
        explanation: 'Devant la salle de sport indique le lieu. Au datif, die Turnhalle devient der Turnhalle.',
      },
      {
        situation: 'Je pose le livre à plat sur la table.',
        stem: 'Ich lege das Buch …', words: 'auf + der Tisch', answer: 'Accusatif', form: 'auf den Tisch', options: cases,
        hint: 'Imagine l’endroit où sera le livre après le geste.',
        explanation: 'La table est la destination du livre. Der Tisch devient den Tisch à l’accusatif.',
      },
    ],
  },
  {
    mode: 'article',
    title: 'Choisir le déterminant',
    guide: 'Repère le cas et choisis la forme du déterminant.',
    items: [
      {
        situation: 'Le ballon se trouve sous le lit.',
        stem: 'Der Ball liegt unter … Bett.', words: 'das Bett', answer: 'dem', options: definite,
        hint: 'Le ballon se trouve déjà à cet endroit. Cherche le déterminant neutre au datif.',
        explanation: 'Sous le lit indique le lieu. Au datif neutre, das devient dem.',
      },
      {
        situation: 'Mia pose son sac à côté de la chaise.',
        stem: 'Mia stellt ihre Tasche neben … Stuhl.', words: 'der Stuhl', answer: 'den', options: definite,
        hint: 'Le sac va vers cet endroit. Cherche le déterminant masculin à l’accusatif.',
        explanation: 'Le groupe indique la destination du sac. Au masculin accusatif, der devient den.',
      },
      {
        situation: 'Nora accroche le poster au mur.',
        stem: 'Nora hängt das Poster an … Wand.', words: 'die Wand', answer: 'die', options: definite,
        hint: 'Le poster va contre le mur. Cherche le déterminant féminin à l’accusatif.',
        explanation: 'Le mur est la destination du poster. Au féminin accusatif, die garde sa forme.',
      },
      {
        situation: 'Lina sort tout juste de la bibliothèque.',
        stem: 'Lina kommt gerade aus … Bibliothek.', words: 'die Bibliothek', answer: 'der', options: definite,
        hint: 'Aus impose son cas. Vérifie ensuite la forme du féminin.',
        explanation: 'Après aus, die Bibliothek devient der Bibliothek au datif.',
      },
      {
        situation: 'Leo écoute de la musique sans son casque.',
        stem: 'Leo hört heute Musik ohne … Kopfhörer.', words: 'sein Kopfhörer', answer: 'seinen',
        options: ['sein', 'seinem', 'seinen', 'seiner'],
        hint: 'Ohne demande l’accusatif. Applique au possessif sein la terminaison de l’accusatif masculin.',
        explanation: 'Ohne demande l’accusatif. Au masculin, sein Kopfhörer devient seinen Kopfhörer.',
      },
      {
        situation: 'Le sac à dos est entre les chaises.',
        stem: 'Der Rucksack steht zwischen … Stühlen.', words: 'die Stühle', answer: 'den', options: definite,
        hint: 'Le sac est déjà là. Choisis le déterminant pluriel au datif.',
        explanation: 'Entre les chaises indique le lieu. Au datif pluriel, on écrit den Stühlen.',
      },
    ],
  },
  {
    mode: 'write',
    title: 'Écrire le groupe',
    guide: 'Écris le groupe manquant avec la préposition et le nom indiqués.',
    items: [
      {
        situation: 'Je vais à la gare aujourd’hui.',
        stem: 'Ich gehe heute …', words: 'zu + der Bahnhof', answer: 'zum Bahnhof',
        alternatives: ['zu dem Bahnhof'], wrongCase: ['zu den Bahnhof', 'zu der Bahnhof'],
        hint: 'Zu fixe le cas. Cherche le datif de der Bahnhof. Tu peux utiliser la contraction.',
        explanation: 'Zu demande le datif. Zu dem Bahnhof se contracte en zum Bahnhof.',
      },
      {
        situation: 'Nous jouons au foot à l’intérieur du parc.',
        stem: 'Wir spielen … Fussball.', words: 'in + der Park', answer: 'im Park',
        alternatives: ['in dem Park'], wrongCase: ['in den Park', 'in der Park'],
        hint: 'Le parc indique où a lieu le match. Quel déterminant masculin emploie-t-on au datif ?',
        explanation: 'Le parc est le lieu du match. In dem Park peut se contracter en im Park.',
      },
      {
        situation: 'Le ballon roule et finit sous le lit.',
        stem: 'Der Ball rollt …', words: 'unter + das Bett', answer: 'unter das Bett',
        alternatives: ['unters Bett'], wrongCase: ['unter dem Bett', 'unter der Bett'],
        hint: 'Le ballon se retrouve dans un nouvel endroit. Choisis la forme du neutre à l’accusatif.',
        explanation: 'Le dessous du lit est la destination. À l’accusatif neutre, das Bett garde sa forme.',
      },
      {
        situation: 'Le chien court jusqu’à l’arrière de la maison.',
        stem: 'Der Hund läuft …', words: 'hinter + das Haus', answer: 'hinter das Haus',
        wrongCase: ['hinter dem Haus', 'hinter der Haus'],
        hint: 'Repère l’endroit où le chien arrive. Au neutre accusatif, quel déterminant garde-t-on ?',
        explanation: 'Le chien se dirige derrière la maison. La destination demande l’accusatif das Haus.',
      },
      {
        situation: 'Noé pose son vélo contre le mur.',
        stem: 'Noé stellt sein Fahrrad …', words: 'an + die Wand', answer: 'an die Wand',
        wrongCase: ['an der Wand', 'an den Wand'],
        hint: 'Le vélo est placé dans un nouvel endroit. Cherche le féminin à l’accusatif.',
        explanation: 'Le mur est la destination du vélo. Avec an et l’accusatif féminin, on garde die Wand.',
      },
      {
        situation: 'La photo est suspendue au-dessus du canapé.',
        stem: 'Das Foto hängt …', words: 'über + das Sofa', answer: 'über dem Sofa',
        wrongCase: ['über das Sofa', 'über den Sofa'],
        hint: 'Le groupe explique où se trouve la photo. Cherche le neutre au datif.',
        explanation: 'Au-dessus du canapé indique le lieu. Au datif neutre, das Sofa devient dem Sofa.',
      },
    ],
  },
];

export function prepositionModel(item: Item) {
  const phrase = item.stem.replace('…', item.form ?? item.answer);
  return /[.!?]$/.test(phrase) ? phrase : phrase + '.';
}

export function normalizePreposition(text: string) {
  return text.normalize('NFC').trim().toLowerCase().replace(/[.!?]+$/, '').trim().replace(/\s+/g, ' ')
    .replaceAll('ä', 'ae').replaceAll('ö', 'oe').replaceAll('ü', 'ue').replaceAll('ß', 'ss');
}

export function checkPreposition(item: Item, response: string) {
  const text = normalizePreposition(response);
  const forms = [item.answer, ...(item.alternatives ?? [])];
  if (forms.some(form => normalizePreposition(form) === text || normalizePreposition(item.stem.replace('…', form)) === text)) {
    return { state: 'correct' as const, message: 'Juste. ' + item.explanation };
  }
  if (item.options || item.wrongCase?.some(form => normalizePreposition(form) === text || normalizePreposition(item.stem.replace('…', form)) === text)) {
    return { state: 'retry' as const, message: item.hint };
  }
  return { state: 'compare' as const, message: 'Vérifie que ta formulation correspond à la situation. ' + item.hint };
}
