type DassItem = {
  cue: string;
  main: string[];
  reason: string[];
  explanation: string;
  source?: string;
  alternatives?: string[];
  question?: boolean;
};
type DassSet = {
  mode: 'clause' | 'sentence' | 'write';
  title: string;
  guide: string;
  items: DassItem[];
};

export const dassSets: DassSet[] = [
  {
    mode: 'clause', title: 'Placer le verbe',
    guide: 'Mets les groupes dans l’ordre après dass. Repère la forme qui se conjugue avec le sujet.',
    items: [
      { cue: 'Donne ton avis sur un film.', main: ['Ich', 'finde'], reason: ['der Film', 'spannend', 'ist'],
        explanation: 'Ist s’accorde avec der Film et ferme la subordonnée.' },
      { cue: 'Dis que tu crois que vous aurez du temps demain.', main: ['Ich', 'glaube'], reason: ['wir', 'morgen', 'Zeit', 'haben'],
        explanation: 'Haben s’accorde avec wir. Morgen indique quand.' },
      { cue: 'Dis ce que tu penses de l’exercice.', main: ['Ich', 'denke'], reason: ['die Aufgabe', 'leicht', 'ist'],
        explanation: 'Die Aufgabe forme un seul groupe. Ist se place après leicht.' },
      { cue: 'Demande à ton partenaire s’il trouve que Mia danse bien.', main: ['Findest', 'du'], reason: ['Mia', 'gut', 'tanzen', 'kann'], question: true,
        explanation: 'Kann est conjugué et vient après l’infinitif tanzen.' },
      { cue: 'Dis ce que tu sais sur le trajet de Nora.', main: ['Ich', 'weiss'], reason: ['Nora', 'den Bus', 'verpasst', 'hat'],
        explanation: 'Hat est l’auxiliaire conjugué. Verpasst vient juste avant.' },
      { cue: 'Dis que tu crois que Leo est déjà arrivé.', main: ['Ich', 'glaube'], reason: ['Leo', 'schon', 'angekommen', 'ist'],
        explanation: 'Le participe angekommen précède l’auxiliaire ist.' },
    ],
  },
  {
    mode: 'sentence', title: 'Construire la phrase',
    guide: 'Place tous les groupes, la virgule et dass. Commence par le groupe indiqué.',
    items: [
      { cue: 'Donne ton avis sur le volume de la musique.', main: ['Ich', 'finde'], reason: ['die Musik', 'zu laut', 'ist'],
        explanation: 'La virgule sépare les deux parties. Ist vient en dernier.' },
      { cue: 'Dis ce que tu sais sur les horaires de la bibliothèque.', main: ['Ich', 'weiss'], reason: ['die Bibliothek', 'heute', 'offen', 'ist'],
        alternatives: ['heute die Bibliothek offen ist'], explanation: 'Heute peut aussi ouvrir la subordonnée. Ist vient à la fin.' },
      { cue: 'Demande à ton partenaire s’il pense que Tom nage bien.', main: ['Denkst', 'du'], reason: ['Tom', 'gut', 'schwimmen', 'kann'], question: true,
        explanation: 'Denkst vient avant du pour ouvrir la question. Kann termine la subordonnée.' },
      { cue: 'Rapporte que Mia aime la veste.', main: ['Mia', 'sagt'], reason: ['sie', 'die Jacke', 'mag'],
        explanation: 'Sie désigne Mia. Mag se place après le complément die Jacke.' },
      { cue: 'Dis que tu crois que Lina a déjà lu le livre.', main: ['Ich', 'glaube'], reason: ['Lina', 'das Buch', 'schon', 'gelesen', 'hat'],
        alternatives: ['Lina schon das Buch gelesen hat'], explanation: 'Hat se conjugue avec Lina et vient après gelesen.' },
      { cue: 'Demande à ton partenaire s’il sait que Nora a acheté la veste.', main: ['Weisst', 'du'], reason: ['Nora', 'die Jacke', 'gekauft', 'hat'], question: true,
        explanation: 'La question porte sur ce que ton partenaire sait. Hat suit le participe gekauft.' },
    ],
  },
  {
    mode: 'write', title: 'Rapporter par écrit',
    guide: 'Commence comme indiqué. Ajoute une virgule et dass, puis adapte la phrase au besoin.',
    items: [
      { cue: 'Rapporte ce que Lina dit d’elle-même.', main: ['Lina', 'sagt'], reason: ['sie', 'müde', 'ist'], source: 'Lina: «Ich bin müde.»',
        explanation: 'Ich désignait Lina quand elle parlait. On dit maintenant sie ist, avec ist en dernier.' },
      { cue: 'Rapporte ce que Tom dit de son livre.', main: ['Tom', 'sagt'], reason: ['er', 'das Buch', 'spannend', 'findet'], source: 'Tom: «Ich finde das Buch spannend.»',
        explanation: 'Ich devient er pour parler de Tom. Findet s’accorde avec er et vient à la fin.' },
      { cue: 'Demande si ton partenaire pense que Ben a du temps demain.', main: ['Denkst', 'du'], reason: ['Ben', 'morgen', 'Zeit', 'hat'], source: 'Ben hat morgen Zeit.', question: true,
        explanation: 'Denkst du ouvre la question. Hat termine la subordonnée.' },
      { cue: 'Dis que tu crois que ton groupe peut jouer au parc.', main: ['Ich', 'glaube'], reason: ['wir', 'im Park', 'spielen', 'können'], source: 'Wir können im Park spielen.',
        explanation: 'Wir désigne toujours les mêmes personnes. Können suit l’infinitif spielen.' },
      { cue: 'Rapporte ce que Mia dit de son achat.', main: ['Mia', 'sagt'], reason: ['sie', 'eine Jacke', 'gekauft', 'hat'], source: 'Mia: «Ich habe eine Jacke gekauft.»',
        explanation: 'Pour parler de Mia, ich habe devient sie hat. Hat vient après gekauft.' },
      { cue: 'Demande si ton partenaire trouve que le film est drôle.', main: ['Findest', 'du'], reason: ['der Film', 'lustig', 'ist'], source: 'Der Film ist lustig.', question: true,
        explanation: 'Findest vient avant du dans la question. Ist reste à la fin de la subordonnée.' },
    ],
  },
];

export function dassNormalize(phrase: string) {
  return phrase.normalize('NFC').toLocaleLowerCase('de').trim().replace(/[.!?]$/, '')
    .replace(/\s*,\s*/g, ', ').replace(/\s+/g, ' ').trim()
    .replaceAll('ä', 'ae').replaceAll('ö', 'oe').replaceAll('ü', 'ue').replaceAll('ß', 'ss');
}

export function checkDass(item: DassItem, mode: DassSet['mode'], answer: string) {
  const text = dassNormalize(answer);
  const main = dassNormalize(item.main.join(' '));
  const reason = dassNormalize(item.reason.join(' '));
  const verb = dassNormalize(item.reason.at(-1)!);
  const prefix = mode === 'clause' ? '' : main + ', dass ';
  const expected = [reason, ...(item.alternatives ?? []).map(dassNormalize)];
  const retry = (message: string) => ({ state: 'retry' as const, message });
  const compare = (message: string) => ({ state: 'compare' as const, message });

  if (expected.some((clause) => text === prefix + clause)) {
    if (item.question && mode === 'write' && !answer.trim().endsWith('?')) {
      return compare('L’ordre est juste. Ajoute un point d’interrogation pour marquer la question.');
    }
    return { state: 'correct' as const, message: 'Juste. ' + item.explanation };
  }

  const verbHint = 'Repère le verbe conjugué, « ' + item.reason.at(-1) + ' ». Place-le à la fin de la partie avec dass.';
  if (mode === 'clause') {
    if (text.split(' ').at(-1) !== verb) return retry(verbHint);
    return compare('Le verbe termine la subordonnée. Compare l’ordre des autres groupes avec le modèle de la fiche.');
  }

  if (text.startsWith('dass ')) {
    return compare('Une subordonnée peut venir en premier. Ici, l’exercice te demande de commencer par la principale indiquée.');
  }
  const parts = text.split(/\bdass\b/);
  if (parts.length === 2 && parts[1].trim()) {
    const opening = parts[0].trim();
    const clause = parts[1].trim();
    const usesGivenWords = clause.split(' ').sort().join(' ') === reason.split(' ').sort().join(' ');
    if (opening === main && usesGivenWords) return retry('Place une virgule entre les deux parties, juste avant dass.');
    if (opening === main + ',' && usesGivenWords && clause.split(' ').at(-1) !== verb) return retry(verbHint);
    if (item.source?.includes('«Ich') && clause.startsWith('ich ')) {
      return compare('Dans la citation, ich désigne la personne qui parle. Pour rapporter ses mots, parle d’elle avec sie ou er et adapte le verbe.');
    }
  }
  if (mode === 'sentence' && (!parts[1]?.trim() || !parts[0].trim().endsWith(','))) {
    return retry('Construis d’abord la principale, puis place la virgule et dass devant la subordonnée.');
  }
  return compare('Cette formulation peut convenir. Vérifie le début demandé, le sens et la place du verbe conjugué.');
}
