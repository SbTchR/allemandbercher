import { prepositionTables } from './grammarTheory';

type Prep = {
  word: string;
  meaning: string;
  example: string;
  note?: string;
};

function fromTable(rows: string[][]): Prep[] {
  return rows.map(([word, meaning, example]) => ({
    word,
    meaning,
    example: word === 'nach' ? 'nach der Schule' : example.split(' / ')[0],
  }));
}

export const nadPrepositions: {
  id: 'accusative' | 'dative';
  label: string;
  article: string;
  common: Prep[];
  additional: Prep[];
}[] = [
  {
    id: 'accusative',
    label: 'Accusatif',
    article: 'l’accusatif',
    common: [
      { word: 'bis', meaning: 'jusqu’à', example: 'bis nächsten Freitag', note: 'Dans bis zum Bahnhof, le groupe dépend de zu. Zum = zu dem, au datif.' },
      ...fromTable(prepositionTables.accusative.rows),
    ],
    // See LEO, Präpositionen mit Akkusativ, and the usage-specific notes below.
    additional: [
      { word: 'à', meaning: 'par unité', example: 'zwölf Flaschen à einen halben Liter' },
      { word: 'ausgenommen', meaning: 'excepté', example: 'ausgenommen den Samstag' },
      { word: 'betreffend', meaning: 'concernant', example: 'eine Frage betreffend den Ausflug' },
      { word: '… entlang', meaning: 'le long de', example: 'den Bach entlang', note: 'Après le groupe, l’accusatif est le plus fréquent. En Suisse, on rencontre aussi dem Bach entlang, au datif. Devant le groupe, on trouve le génitif ou le datif.' },
      { word: 'in Bezug auf', meaning: 'au sujet de', example: 'in Bezug auf den Ausflug' },
      { word: 'je', meaning: 'par', example: 'fünf Franken je verkauften Stuhl', note: 'On trouve aussi une forme sans accusatif, comme je verkaufter Stuhl.' },
      { word: 'kontra / contra', meaning: 'contre', example: 'Argumente kontra den Ausbau' },
      { word: 'per', meaning: 'par, au moyen de', example: 'per eingeschriebenen Brief', note: 'Le datif est également courant. On peut écrire per eingeschriebenem Brief.' },
      { word: 'pro', meaning: 'par', example: 'zehn Franken pro zusätzlichen Tag', note: 'Le datif est également courant. On peut écrire pro zusätzlichem Tag.' },
      { word: 'versus', meaning: 'contre, par opposition à', example: 'der Tabellenzweite versus den Favoriten' },
      { word: 'via', meaning: 'en passant par', example: 'via den Hauptbahnhof' },
      { word: 'wider', meaning: 'contre (soutenu)', example: 'wider seinen Willen' },
    ],
  },
  {
    id: 'dative',
    label: 'Datif',
    article: 'le datif',
    common: [
      { word: 'ab', meaning: 'à partir de', example: 'ab dem nächsten Montag', note: 'Dans une indication de temps sans déterminant, on trouve aussi ab nächsten Montag, à l’accusatif.' },
      { word: 'ausser', meaning: 'sauf', example: 'ausser meinem Bruder' },
      ...fromTable(prepositionTables.dative.rows),
    ],
    additional: [
      { word: 'bis zu', meaning: 'jusqu’à un lieu', example: 'bis zur Turnhalle', note: 'Dans zur, reconnais zu der. Avec une quantité, bis zu peut vouloir dire « au maximum ». Le groupe garde alors le cas demandé par la phrase.' },
      { word: 'binnen', meaning: 'en l’espace de', example: 'binnen einem Monat', note: 'Le génitif est également possible. On peut écrire binnen eines Monats.' },
      { word: 'dank', meaning: 'grâce à', example: 'dank seinem Tipp', note: 'Le génitif est également possible. On peut écrire dank seines Tipps.' },
      { word: 'entgegen', meaning: 'contre, à l’encontre de', example: 'entgegen unserem Plan' },
      { word: 'entlang …', meaning: 'le long de', example: 'entlang dem Fluss', note: 'Devant le groupe, le génitif est plus courant (entlang des Flusses). Après le groupe, on emploie surtout l’accusatif (den Fluss entlang).' },
      { word: 'entsprechend', meaning: 'selon, conformément à', example: 'entsprechend dem Plan' },
      { word: 'fern', meaning: 'loin de', example: 'fern dem Verkehr', note: 'Dans cet emploi soutenu, on trouve aussi le génitif.' },
      { word: 'gemäss', meaning: 'selon, conformément à', example: 'gemäss den Regeln' },
      { word: 'getreu', meaning: 'fidèle à', example: 'getreu seinem Motto' },
      { word: '… gleich', meaning: 'tel, comme', example: 'einer Feder gleich' },
      { word: 'innert', meaning: 'dans un délai de (notamment en Suisse)', example: 'innert einem Monat', note: 'Le génitif est également possible. On peut écrire innert eines Monats.' },
      { word: 'je nach', meaning: 'selon, en fonction de', example: 'je nach dem Wetter' },
      { word: 'laut', meaning: 'd’après, selon', example: 'laut einem Bericht', note: 'Le génitif est également possible. On peut écrire laut eines Berichts.' },
      { word: 'mitsamt', meaning: 'avec tout, y compris', example: 'mitsamt seinem Gepäck' },
      { word: 'nahe', meaning: 'près de', example: 'nahe dem Bahnhof', note: 'On trouve aussi le génitif et la construction nahe bei + datif.' },
      { word: 'nächst', meaning: 'près de (rare)', example: 'nächst dem Rathaus' },
      { word: 'nebst', meaning: 'ainsi que, avec', example: 'nebst seinem Bruder' },
      { word: 'samt', meaning: 'avec, y compris', example: 'samt dem Zubehör' },
      { word: 'trotz', meaning: 'malgré', example: 'trotz allem', note: 'Retiens trotz allem au datif. Devant un nom, on emploie souvent le génitif, par exemple trotz des Regens.' },
      { word: 'vis-à-vis', meaning: 'en face de', example: 'vis-à-vis dem Bahnhof' },
      { word: 'von … aus', meaning: 'depuis un lieu', example: 'von unserem Fenster aus' },
      { word: '… zufolge', meaning: 'd’après, selon', example: 'dem Bericht zufolge', note: 'Après le groupe, on emploie le datif. Devant le groupe (plus rare), on peut trouver le génitif.' },
      { word: '… zuliebe', meaning: 'pour faire plaisir à', example: 'meinem Freund zuliebe' },
      { word: '… zuwider', meaning: 'à l’encontre de', example: 'den Regeln zuwider' },
    ],
  },
];
