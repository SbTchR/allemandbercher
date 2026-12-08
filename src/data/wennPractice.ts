type WennItem = {
  cue: string;
  main: string[];
  clause: string[];
  explanation: string;
  front?: boolean;
  source?: string;
  alternative?: string[];
  possibleTail?: string;
};

type WennSet = {
  mode: 'clause' | 'sentence' | 'write';
  title: string;
  guide: string;
  items: WennItem[];
};

export const wennSets: WennSet[] = [
  {
    mode: 'clause',
    title: 'Placer le verbe',
    guide: 'Mets les groupes dans l’ordre après wenn.',
    items: [
      {
        cue: 'Que fais-tu quand tu es triste ?',
        main: ['Ich', 'höre', 'Musik'],
        clause: ['ich', 'traurig', 'bin'],
        explanation: 'Ich est le sujet. La forme conjuguée bin termine le groupe avec wenn.',
      },
      {
        cue: 'Que faites-vous si le bus ne circule pas ?',
        main: ['Wir', 'gehen', 'zu Fuss'],
        clause: ['der Bus', 'nicht', 'fährt'],
        explanation: 'Fährt s’accorde avec der Bus et vient après nicht.',
      },
      {
        cue: 'Que fait Leo quand il a soif ?',
        main: ['Leo', 'trinkt', 'Wasser'],
        clause: ['er', 'Durst', 'hat'],
        explanation: 'Er désigne Leo. Hat est la forme conjuguée de haben et se place après Durst.',
      },
      {
        cue: 'Que fait Mia quand elle a mal à la tête ?',
        main: ['Mia', 'ruht', 'sich', 'aus'],
        clause: ['sie', 'Kopfschmerzen', 'hat'],
        explanation: 'Hat s’accorde avec sie, qui désigne Mia. Il vient après Kopfschmerzen.',
      },
      {
        cue: 'Dis que tu es content quand tu peux nager.',
        main: ['Ich', 'bin', 'froh'],
        clause: ['ich', 'schwimmen', 'kann'],
        explanation: 'Kann est le verbe conjugué. Il se place après l’infinitif schwimmen.',
      },
      {
        cue: 'Ton ami peut venir si ses devoirs sont faits.',
        main: ['Du', 'darfst', 'kommen'],
        clause: ['du', 'deine Hausaufgaben', 'gemacht', 'hast'],
        explanation: 'Au passé composé, le participe gemacht vient avant l’auxiliaire conjugué hast.',
      },
    ],
  },
  {
    mode: 'sentence',
    title: 'Construire la phrase',
    guide: 'Place tous les groupes, y compris wenn et la virgule.',
    items: [
      {
        cue: 'Que fais-tu quand tu es fatigué ?',
        main: ['Ich', 'gehe', 'früh', 'ins Bett'],
        clause: ['ich', 'müde', 'bin'],
        explanation: 'Après la principale, la virgule annonce le groupe avec wenn. Ce groupe se termine par bin.',
      },
      {
        cue: 'Prévoyez un pique-nique s’il y a du soleil.',
        main: ['Wir', 'machen', 'ein Picknick'],
        clause: ['die Sonne', 'scheint'],
        front: true,
        explanation: 'Scheint termine le groupe avec wenn. Après la virgule, le verbe machen passe devant wir.',
      },
      {
        cue: 'Préviens que Mia t’appelle si elle a le temps.',
        main: ['Mia', 'ruft', 'mich', 'an'],
        clause: ['sie', 'Zeit', 'hat'],
        explanation: 'La particule an reste dans la principale, avant la virgule. Hat ferme le groupe avec wenn.',
      },
      {
        cue: 'Prévoyez une partie de foot si Luca a le temps samedi.',
        main: ['Wir', 'spielen', 'Fussball'],
        clause: ['Luca', 'am Samstag', 'Zeit', 'hat'],
        alternative: ['am Samstag', 'Luca', 'Zeit', 'hat'],
        possibleTail: 'am Samstag',
        front: true,
        explanation: 'Am Samstag peut précéder ou suivre Luca. Hat reste à la fin du groupe, et spielen suit la virgule.',
      },
      {
        cue: 'Dis ce que tu prends s’il pleut demain.',
        main: ['Ich', 'nehme', 'einen Schirm', 'mit'],
        clause: ['es', 'morgen', 'regnet'],
        possibleTail: 'morgen',
        explanation: 'Morgen indique le moment. Regnet est conjugué et termine le groupe avec wenn.',
      },
      {
        cue: 'Ton partenaire peut rentrer quand il a fini.',
        main: ['Du', 'kannst', 'nach Hause', 'gehen'],
        clause: ['du', 'fertig', 'bist'],
        front: true,
        explanation: 'Bist ferme le groupe avec wenn. Le verbe conjugué kannst suit la virgule, tandis que gehen reste à la fin de la principale.',
      },
    ],
  },
  {
    mode: 'write',
    title: 'Relier par écrit',
    guide: 'Relie les deux phrases avec wenn. Garde leur sens et sépare les deux parties par une virgule.',
    items: [
      {
        cue: 'Dis ce que tu mets quand il fait froid.',
        main: ['Ich', 'ziehe', 'eine Jacke', 'an'],
        clause: ['es', 'kalt', 'ist'],
        source: 'Es ist kalt.',
        explanation: 'La principale garde ziehe et sa particule an. Dans le groupe avec wenn, ist se place à la fin.',
      },
      {
        cue: 'Propose de faire un sandwich à quelqu’un s’il a faim.',
        main: ['Ich', 'mache', 'dir', 'ein Sandwich'],
        clause: ['du', 'Hunger', 'hast'],
        source: 'Du hast Hunger.',
        front: true,
        explanation: 'Hast vient après Hunger. Comme la phrase commence par le groupe avec wenn, on écrit mache ich après la virgule.',
      },
      {
        cue: 'Propose à ton ami de dormir chez toi s’il a raté le dernier bus.',
        main: ['Du', 'kannst', 'bei mir', 'schlafen'],
        clause: ['du', 'den letzten Bus', 'verpasst', 'hast'],
        possibleTail: 'den letzten Bus',
        source: 'Du hast den letzten Bus verpasst.',
        explanation: 'L’auxiliaire hast s’accorde avec du. Dans le groupe avec wenn, il passe après le participe verpasst.',
      },
      {
        cue: 'Prévoyez d’emprunter un livre si la bibliothèque est ouverte cet après-midi.',
        main: ['Wir', 'leihen', 'ein Buch', 'aus'],
        clause: ['die Bibliothek', 'heute Nachmittag', 'offen', 'ist'],
        alternative: ['heute Nachmittag', 'die Bibliothek', 'offen', 'ist'],
        possibleTail: 'heute Nachmittag',
        source: 'Die Bibliothek ist heute Nachmittag offen.',
        front: true,
        explanation: 'Heute Nachmittag peut précéder ou suivre die Bibliothek. Ist ferme le groupe avec wenn, et leihen vient juste après la virgule.',
      },
      {
        cue: 'Dis dans quel cas Nora est contente.',
        main: ['Nora', 'ist', 'froh'],
        clause: ['Lina', 'mitkommen', 'kann'],
        source: 'Lina kann mitkommen.',
        explanation: 'Dans le groupe avec wenn, kann passe après l’infinitif mitkommen.',
      },
      {
        cue: 'Rappelle à tes frères et sœurs de débarrasser la table quand ils ont fini de manger.',
        main: ['Ihr', 'räumt', 'den Tisch', 'ab'],
        clause: ['ihr', 'mit dem Essen', 'fertig', 'seid'],
        possibleTail: 'mit dem Essen',
        source: 'Ihr seid mit dem Essen fertig.',
        front: true,
        explanation: 'Seid termine le groupe avec wenn. La principale commence par räumt ihr, et la particule ab reste à la fin.',
      },
    ],
  },
];

const pronouns = new Set(['Ich', 'Du', 'Er', 'Sie', 'Es', 'Wir', 'Ihr']);

export function wennGroups(item: WennItem, front = item.front ?? false, clause = item.clause) {
  if (!front) return [...item.main, ',', 'wenn', ...clause];
  const [subject, verb, ...rest] = item.main;
  const subjectInPlace = pronouns.has(subject) ? subject.toLowerCase() : subject;
  return ['Wenn', ...clause, ',', verb, subjectInPlace, ...rest];
}

export function wennModel(item: WennItem) {
  return wennGroups(item).join(' ').replace(' ,', ',') + '.';
}

export function wennNormalize(phrase: string) {
  return phrase.normalize('NFC').trim().toLowerCase().replace(/[.!?]$/, '')
    .replace(/\s*,\s*/g, ', ').replace(/\s+/g, ' ').trim()
    .replaceAll('ä', 'ae').replaceAll('ö', 'oe').replaceAll('ü', 'ue').replaceAll('ß', 'ss');
}

function withoutComma(text: string) {
  return text.replaceAll(',', '').trim();
}

function wordBag(text: string) {
  return text.split(' ').sort().join(' ');
}

export function checkWenn(item: WennItem, mode: WennSet['mode'], answer: string) {
  const text = wennNormalize(answer);
  const clause = wennNormalize(item.clause.join(' '));
  const clauses = item.alternative ? [item.clause, item.alternative] : [item.clause];
  const targets = clauses.map(groups => wennNormalize(
    (mode === 'clause' ? groups : wennGroups(item, item.front, groups)).join(' '),
  ));
  const retry = (message: string) => ({ state: 'retry' as const, message });
  const compare = (message: string) => ({ state: 'compare' as const, message });
  const verbHint = 'Repère la forme qui s’accorde avec le sujet du groupe avec wenn. Place-la à la fin de ce groupe.';
  const endsWithVerb = (part: string) => part.split(' ').at(-1) === wennNormalize(item.clause.at(-1)!);

  if (targets.includes(text)) return { state: 'correct' as const, message: 'Juste. ' + item.explanation };
  if (mode === 'clause') {
    if (!endsWithVerb(text)) return retry(verbHint);
    return compare('Le verbe conjugué est à la fin. Vérifie la place du sujet et des autres groupes.');
  }

  const otherOrder = clauses.map(groups => wennNormalize(wennGroups(item, !item.front, groups).join(' ')));
  if (otherOrder.includes(text)) {
    const start = item.front ? 'Wenn' : item.main[0];
    return compare('Ta phrase est correcte. Essaie aussi de commencer par « ' + start + ' » comme demandé.');
  }
  if (targets.concat(otherOrder).some(target => withoutComma(target) === withoutComma(text))) {
    return retry('Place la virgule à la limite entre le groupe avec wenn et la principale.');
  }
  const withoutWenn = (sentence: string) => sentence.replace(/\bwenn\s+/, '');
  if (targets.concat(otherOrder).some(target => withoutWenn(target) === withoutWenn(text))) {
    return retry('Place wenn au début du groupe qui indique quand ou à quelle condition.');
  }

  const parts = text.split(', ');
  if (parts.length === 2) {
    const front = parts[0].startsWith('wenn ');
    const [dependent, main] = front ? parts : [...parts].reverse();
    if (dependent.startsWith('wenn ')) {
      const body = dependent.slice('wenn '.length);
      // Some complements can also follow the verbal bracket, especially in speech.
      if (item.possibleTail) {
        const tail = item.possibleTail;
        const remaining = item.clause.filter(group => group !== tail);
        if (body === wennNormalize([...remaining, tail].join(' '))) {
          return compare('Cet ordre est possible. Pour t’entraîner à la construction du modèle, place le dernier groupe avant le verbe conjugué.');
        }
      }
      if (wordBag(body) === wordBag(clause) && !endsWithVerb(body)) return retry(verbHint);
      if (front && wordBag(main) === wordBag(wennNormalize(item.main.join(' '))) &&
          main.split(' ')[0] !== wennNormalize(item.main[1])) {
        return retry('Le groupe avec wenn occupe la première place. Place le verbe de la principale juste après la virgule.');
      }
    }
  }
  return compare('Cette formulation peut convenir. Vérifie le début demandé, le sens et la place des verbes à l’aide du modèle de la fiche.');
}
