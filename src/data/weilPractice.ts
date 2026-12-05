export const weilSets = [
  {
    title: 'La subordonnée',
    guide: 'La phrase principale est déjà écrite. Mets les mots de la raison dans l’ordre, après weil.',
    items: [
      { main: 'Ich komme heute nicht', reason: 'ich keine Zeit habe' },
      { main: 'Wir gehen zu Fuß', reason: 'der Bus heute nicht fährt', alternatives: ['heute der Bus nicht fährt'] },
      { main: 'Nora bleibt drinnen', reason: 'es draußen regnet' },
      { main: 'Wir gehen früh ins Bett', reason: 'wir morgen früh aufstehen müssen' },
      { main: 'Mia kann die Tür nicht öffnen', reason: 'sie den Schlüssel zu Hause vergessen hat', alternatives: ['sie zu Hause den Schlüssel vergessen hat'] },
      { main: 'Lina kann dort heute nicht lernen', reason: 'die Bibliothek geschlossen ist' },
    ],
  },
  {
    title: 'La phrase entière',
    guide: 'Mets tous les mots dans l’ordre. Commence par la partie indiquée, puis ajoute la raison.',
    items: [
      { main: 'Ich nehme eine Jacke mit', reason: 'es kalt ist' },
      { main: 'Du trinkst Wasser', reason: 'du Durst hast' },
      { main: 'Wir öffnen das Fenster', reason: 'es hier zu warm ist' },
      { main: 'Ben ist müde', reason: 'er schlecht geschlafen hat' },
      { main: 'Mia bleibt zu Hause', reason: 'sie für den Test lernen muss' },
      { main: 'Wir warten auf Tom', reason: 'er seinen Rucksack vergessen hat' },
    ],
  },
  {
    title: 'À toi d’écrire',
    guide: 'Relie les deux phrases avec weil. Commence par la première et écris toute la phrase.',
    items: [
      { main: 'Leo isst einen Apfel', source: 'Er hat Hunger.', reason: 'er Hunger hat' },
      { main: 'Meine Schwester hört gern Musik', source: 'Musik macht ihr Spaß.', reason: 'Musik ihr Spaß macht' },
      { main: 'Die Kinder gehen zu Fuß', source: 'Sie kommen aus der Nähe.', reason: 'sie aus der Nähe kommen' },
      { main: 'Ich lerne heute Deutsch', source: 'Ich schreibe morgen einen Test.', reason: 'ich morgen einen Test schreibe' },
      { main: 'Lina geht jetzt nach Hause', source: 'Sie muss ihrer Schwester helfen.', reason: 'sie ihrer Schwester helfen muss' },
      { main: 'Tom freut sich', source: 'Er hat seine Freunde getroffen.', reason: 'er seine Freunde getroffen hat' },
    ],
  },
];

export function weilWords(phrase: string) {
  return phrase.trim().split(/\s+/);
}

export function weilNormalize(phrase: string) {
  return phrase.normalize('NFC').toLocaleLowerCase('de').replace(/[.!?]+$/, '')
    .replace(/\s*,\s*/g, ', ').replace(/\s+/g, ' ').trim();
}
