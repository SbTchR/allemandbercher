type WeilItem = {
  cue: string;
  main: string[];
  reason: string[];
  source?: string;
  alternatives?: string[];
  explanation: string;
};

type WeilSet = {
  mode: 'clause' | 'sentence' | 'write';
  title: string;
  guide: string;
  items: WeilItem[];
};

export const weilSets: WeilSet[] = [
  {
    mode: 'clause',
    title: 'Ordonner la raison',
    guide: 'La phrase commence déjà. Place les mots et les groupes de la raison juste après weil.',
    items: [
      {
        cue: 'À la pause, tu manges quelque chose parce que tu as faim.',
        main: ['Ich', 'esse', 'jetzt etwas'], reason: ['ich', 'Hunger', 'habe'],
        explanation: 'Habe s’accorde avec ich et finit la raison.',
      },
      {
        cue: 'En vacances, vous restez à l’hôtel à cause de la pluie.',
        main: ['Wir', 'bleiben', 'im Hotel'], reason: ['es', 'stark', 'regnet'],
        explanation: 'Regnet est le verbe conjugué. Stark précise comment il pleut et vient avant regnet.',
      },
      {
        cue: 'Le vélo de Lina est cassé. Elle prend le bus.',
        main: ['Lina', 'fährt', 'mit dem Bus'], reason: ['ihr Fahrrad', 'kaputt', 'ist'],
        explanation: 'Ihr Fahrrad est un seul groupe et c’est le sujet de la raison. Ist vient à la fin.',
      },
      {
        cue: 'Tu expliques pourquoi tu fais de l’allemand ce soir.',
        main: ['Ich', 'lerne', 'heute Abend', 'Deutsch'], reason: ['ich', 'morgen', 'einen Test', 'schreibe'],
        explanation: 'Morgen indique quand a lieu le test. Le verbe conjugué schreibe vient en dernier.',
      },
      {
        cue: 'Vous vous couchez tôt pour être debout de bonne heure demain.',
        main: ['Wir', 'gehen', 'früh ins Bett'], reason: ['wir', 'morgen früh', 'aufstehen', 'müssen'],
        explanation: 'Müssen est la forme conjuguée avec wir. Elle suit l’infinitif aufstehen.',
      },
      {
        cue: 'Tom est fatigué. Il a mal dormi.',
        main: ['Tom', 'ist', 'müde'], reason: ['er', 'schlecht', 'geschlafen', 'hat'],
        explanation: 'Geschlafen indique l’action. Hat est conjugué et se place après ce participe.',
      },
    ],
  },
  {
    mode: 'sentence',
    title: 'Ordonner toute la phrase',
    guide: 'Place les groupes, la virgule et weil. Construis d’abord l’idée donnée, puis ajoute sa raison.',
    items: [
      {
        cue: 'Il fait froid dehors. Dis pourquoi tu emportes une veste.',
        main: ['Ich', 'nehme', 'eine Jacke', 'mit'], reason: ['es', 'draussen', 'kalt', 'ist'],
        explanation: 'Dans la principale, mit ferme le verbe séparable nehme … mit. Après la virgule et weil, ist termine la raison.',
      },
      {
        cue: 'Après le sport, Mia boit de l’eau. Donne la raison.',
        main: ['Mia', 'trinkt', 'Wasser'], reason: ['sie', 'Durst', 'hat'],
        explanation: 'Trinkt est en deuxième position dans la principale. Hat est en dernière position dans la raison.',
      },
      {
        cue: 'Vous renoncez à la randonnée à cause de la pluie.',
        main: ['Wir', 'wandern', 'heute', 'nicht'], reason: ['es', 'regnet'],
        explanation: 'Dans Wir wandern heute nicht, le verbe est en deuxième position. Une virgule annonce la raison.',
      },
      {
        cue: 'Tu restes à la maison aujourd’hui pour préparer un test.',
        main: ['Heute', 'bleibe', 'ich', 'zu Hause'], reason: ['ich', 'für den Test', 'lernen', 'muss'],
        explanation: 'Heute est déjà en première position. Bleibe vient avant ich, tandis que muss se place après lernen.',
      },
      {
        cue: 'Lea a retrouvé son sac. Dis pourquoi elle est contente.',
        main: ['Lea', 'ist', 'froh'], reason: ['sie', 'ihre Tasche', 'gefunden', 'hat'],
        explanation: 'La virgule sépare les deux idées. Dans la raison, l’auxiliaire hat arrive après gefunden.',
      },
      {
        cue: 'Il n’y a pas de bus aujourd’hui. Explique pourquoi vous allez à pied.',
        main: ['Wir', 'gehen', 'zu Fuss'], reason: ['der Bus', 'heute', 'nicht', 'fährt'],
        alternatives: ['heute der Bus nicht fährt'],
        explanation: 'Heute peut aussi ouvrir la raison, juste après weil. Le verbe fährt reste à la fin.',
      },
    ],
  },
  {
    mode: 'write',
    title: 'Relier deux phrases',
    guide: 'Écris toute la phrase avec weil. Commence par la première idée et garde les mots de la deuxième pour donner la raison.',
    items: [
      {
        cue: 'Réponds à quelqu’un qui te demande pourquoi tu aimes jouer au foot.',
        main: ['Ich', 'spiele', 'gern Fussball'], source: 'Fussball macht mir Spass.',
        reason: ['mir', 'Fussball', 'Spass', 'macht'],
        alternatives: ['Fussball mir Spass macht'],
        explanation: 'Le sujet de la raison est Fussball. Mir indique à qui cela plaît et macht vient après les autres groupes.',
      },
      {
        cue: 'Nora doit expliquer son absence.',
        main: ['Nora', 'bleibt', 'heute zu Hause'], source: 'Sie ist krank.',
        reason: ['sie', 'krank', 'ist'],
        explanation: 'Ajoute la virgule puis weil. Dans la raison, ist se place après krank.',
      },
      {
        cue: 'Raconte pourquoi tu viens à pied à l’école.',
        main: ['Ich', 'gehe', 'zu Fuss zur Schule'], source: 'Ich habe kein Fahrrad.',
        reason: ['ich', 'kein Fahrrad', 'habe'],
        explanation: 'Kein Fahrrad reste groupé. Le verbe habe termine la raison.',
      },
      {
        cue: 'Donne la raison du choix de votre destination de vacances.',
        main: ['Wir', 'fahren', 'in den Ferien ans Meer'], source: 'Meine Schwester will schwimmen.',
        reason: ['meine Schwester', 'schwimmen', 'will'],
        explanation: 'L’infinitif schwimmen exprime l’action. Will est conjugué et vient en dernier.',
      },
      {
        cue: 'Tu déclines une invitation. Explique pourquoi tu ne peux pas venir.',
        main: ['Ich', 'kann', 'nicht mitkommen'], source: 'Ich muss meiner Mutter helfen.',
        reason: ['ich', 'meiner Mutter', 'helfen', 'muss'],
        explanation: 'Dans la principale, kann est en deuxième position. Dans la raison, muss suit l’infinitif helfen.',
      },
      {
        cue: 'Leo a perdu sa clé. Explique pourquoi il lui en faut une nouvelle.',
        main: ['Leo', 'braucht', 'einen neuen Schlüssel'], source: 'Er hat seinen Schlüssel verloren.',
        reason: ['er', 'seinen Schlüssel', 'verloren', 'hat'],
        explanation: 'Au passé composé, la forme conjuguée est l’auxiliaire hat. Elle vient après verloren.',
      },
    ],
  },
];

export function weilNormalize(phrase: string) {
  return phrase.normalize('NFC').toLocaleLowerCase('de').trim().replace(/[.!?]$/, '')
    .replace(/\s*,\s*/g, ', ').replace(/\s+/g, ' ').trim()
    .replaceAll('ä', 'ae').replaceAll('ö', 'oe').replaceAll('ü', 'ue').replaceAll('ß', 'ss');
}

function sameWords(left: string, right: string) {
  return left.split(' ').sort().join(' ') === right.split(' ').sort().join(' ');
}

export function checkWeil(item: WeilItem, mode: WeilSet['mode'], answer: string) {
  const response = weilNormalize(answer);
  const main = weilNormalize(item.main.join(' '));
  const verb = weilNormalize(item.reason.at(-1)!);
  const reasons = [item.reason.join(' '), ...(item.alternatives ?? [])].map(weilNormalize);
  const expected = reasons.map((reason) => mode === 'clause' ? reason : main + ', weil ' + reason);
  const retry = (message: string) => ({ state: 'retry' as const, message });
  const compare = (message: string) => ({ state: 'compare' as const, message });

  if (expected.includes(response)) return { state: 'correct' as const, message: 'Juste. ' + item.explanation };

  const verbHint = 'Repère la forme qui change avec le sujet. Place « ' + item.reason.at(-1) + ' » à la fin de la raison.';
  if (mode === 'clause') {
    if (response.split(' ').at(-1) !== verb) return retry(verbHint);
    return compare('Le verbe termine bien la raison. Compare l’ordre des autres groupes à celui de l’exemple de la fiche.');
  }

  if (response.startsWith('weil ')) {
    return compare('On peut commencer par weil. Ici, l’exercice te demande de partir de la première idée.');
  }

  const parts = response.split(/\bweil\b/);
  const beforeWeil = parts[0].trim();
  const reason = parts[1]?.trim();
  if (parts.length !== 2 || !reason) {
    if (mode === 'sentence') return retry('Place weil entre les deux idées, juste avant les groupes de la raison.');
    return compare('Je ne peux pas vérifier cette formulation. Relie les deux idées données avec weil.');
  }

  const opening = beforeWeil.replace(/,$/, '');
  const usesGivenReason = sameWords(reason, reasons[0]);
  if ((mode === 'sentence' || (opening === main && usesGivenReason)) && !beforeWeil.endsWith(',')) {
    return retry('Mets une virgule entre les deux idées, juste avant weil.');
  }

  if (opening === main && usesGivenReason && reason.split(' ').at(-1) !== verb) return retry(verbHint);
  if (mode === 'sentence' && sameWords(opening, main)) {
    const firstGroup = weilNormalize(item.main[0]);
    const firstTwo = weilNormalize(item.main.slice(0, 2).join(' '));
    if (opening.startsWith(firstGroup + ' ') && !opening.startsWith(firstTwo + ' ')) {
      return retry('Dans la première idée, place le verbe conjugué juste après le premier groupe.');
    }
  }

  return compare('Cette formulation peut convenir. L’exercice vérifie les formulations prévues avec les mots donnés. Relis la virgule et la place du verbe conjugué.');
}
