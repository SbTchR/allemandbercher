// Micro-rappels de Günther. Les espaces entre segments font partie du texte.
// "topics" désigne les derniers segments d’URL, sauf "vocabulaire" qui couvre son onglet.
export type GuntherRole = 'subject' | 'verb' | 'direct-object' | 'indirect-object' | 'connector' | 'participle' | 'infinitive';
export type GuntherTip = {
  id: string;
  topics: readonly string[];
  text: string;
  example?: readonly (readonly [text: string, role?: GuntherRole])[];
};

const modal = ['les-phrases-avec-verbe-de-modalite', 'verbes-de-modalite'];
const perfekt = ['les-phrases-au-passe-compose', 'passe-compose'];
const cats = ['les-cas-theorie-de-base', 'tableaux-de-declinaisons'];
const prep = ['les-prepositions'];
const voc = ['vocabulaire'];
const position = ['la-place-du-verbe-principal'];
const ask = ['les-questions'];
const present = ['present'];

export const GUNTHER_TIPS: readonly GuntherTip[] = [
  { id: 'weil', topics: ['weil'], text: 'Avec weil : verbe conjugué en fin de subordonnée.', example: [['Ich bleibe, '], ['weil', 'connector'], [' ich Zeit '], ['habe', 'verb'], ['.']] },
  { id: 'modal-infinitive', topics: modal, text: 'Avec un modal, l’infinitif va à la fin de la principale.', example: [['Ich '], ['kann', 'verb'], [' gut '], ['schwimmen', 'infinitive'], ['.']] },
  { id: 'sein-present', topics: present, text: 'Être au présent :', example: [['ich '], ['bin', 'verb'], [' · du '], ['bist', 'verb'], [' · er '], ['ist', 'verb']] },
  { id: 'haben-present', topics: present, text: 'Avoir au présent :', example: [['ich '], ['habe', 'verb'], [' · du '], ['hast', 'verb'], [' · er '], ['hat', 'verb']] },
  { id: 'duerfen', topics: modal, text: 'dürfen = avoir le droit de.', example: [['Darf', 'verb'], [' ich hier '], ['sitzen', 'infinitive'], ['?']] },
  { id: 'voc-small', topics: voc, text: 'Révise 5 à 7 mots. Cache la traduction avant de vérifier.' },
  { id: 'present-endings', topics: present, text: 'Au présent, retiens ces terminaisons régulières :', example: [['ich '], ['-e', 'verb'], [' · du '], ['-st', 'verb'], [' · er '], ['-t', 'verb']] },
  { id: 'wie-bitte', topics: [], text: 'Pour demander de répéter :', example: [['Wie bitte?']] },
  { id: 'dass', topics: ['dass'], text: 'Avec dass, le verbe conjugué finit la subordonnée.', example: [['Ich weiß, '], ['dass', 'connector'], [' du '], ['kommst', 'verb'], ['.']] },
  { id: 'wenn', topics: ['wenn'], text: 'Le wenn de condition veut dire « si ».', example: [['Wenn', 'connector'], [' es '], ['regnet', 'verb'], [', bleibe ich hier.']] },
  { id: 'modal-can', topics: modal, text: 'können = savoir faire ou pouvoir.', example: [['Ich '], ['kann', 'verb'], [' gut '], ['tanzen', 'infinitive'], ['.']] },
  { id: 'modal-must', topics: modal, text: 'müssen = devoir, être obligé.', example: [['Wir '], ['müssen', 'verb'], [' jetzt '], ['gehen', 'infinitive'], ['.']] },
  { id: 'modal-want', topics: modal, text: 'wollen = vouloir.', example: [['Ich '], ['will', 'verb'], [' nach Hause '], ['gehen', 'infinitive'], ['.']] },
  { id: 'modal-instruction', topics: modal, text: 'sollen = devoir selon une consigne.', example: [['Ich '], ['soll', 'verb'], [' leise '], ['sein', 'infinitive'], ['.']] },
  { id: 'would-like', topics: [...modal, 'konjunktiv-ii'], text: 'Pour demander poliment :', example: [['Ich '], ['möchte', 'verb'], [' ein Wasser, bitte.']] },
  { id: 'v2', topics: position, text: 'Dans une affirmation simple, le verbe conjugué vient après le premier groupe.', example: [['Heute '], ['spiele', 'verb'], [' ich.']] },
  { id: 'v2-long', topics: position, text: 'Deuxième position ne veut pas dire deuxième mot.', example: [['Nach der Schule '], ['spiele', 'verb'], [' ich Fußball.']] },
  { id: 'yes-no', topics: [...ask, ...position], text: 'Question oui/non : commence par le verbe conjugué.', example: [['Spielst', 'verb'], [' du Fußball?']] },
  { id: 'w-question', topics: ask, text: 'Dans une question en wo, place le verbe juste après.', example: [['Wo '], ['wohnst', 'verb'], [' du?']] },
  { id: 'wie-viel', topics: ask, text: 'Pour demander le prix :', example: [['Wie viel '], ['kostet', 'verb'], [' das?']] },
  { id: 'und', topics: ['und-oder-aber-denn-also'], text: 'und relie sans changer l’ordre habituel.', example: [['Ich lese, '], ['und', 'connector'], [' du '], ['malst', 'verb'], ['.']] },
  { id: 'denn', topics: ['und-oder-aber-denn-also', 'weil'], text: 'Après denn, garde l’ordre d’une principale.', example: [['Ich bleibe, '], ['denn', 'connector'], [' ich '], ['bin', 'verb'], [' müde.']] },
  { id: 'deshalb', topics: ['trotzdem-deshalb'], text: 'Commence la phrase par deshalb, puis mets le verbe conjugué.', example: [['Deshalb', 'connector'], [' '], ['bleibe', 'verb'], [' ich.']] },
  { id: 'trotzdem', topics: ['trotzdem-deshalb'], text: 'trotzdem = quand même.', example: [['Trotzdem', 'connector'], [' '], ['gehe', 'verb'], [' ich raus.']] },
  { id: 'indirect-ask', topics: ['les-questions-indirectes'], text: 'Question indirecte oui/non : utilise ob.', example: [['Ich frage, '], ['ob', 'connector'], [' du '], ['kommst', 'verb'], ['.']] },
  { id: 'um-zu', topics: ['les-infinitives'], text: 'um … zu exprime le but avec le même sujet.', example: [['Ich renne, '], ['um', 'connector'], [' Zeit '], ['zu sparen', 'infinitive'], ['.']] },
  { id: 'participle', topics: perfekt, text: 'Au Perfekt, cherche l’auxiliaire et le participe passé.', example: [['Ich '], ['habe', 'verb'], [' Fußball '], ['gespielt', 'participle'], ['.']] },
  { id: 'perfekt-sein', topics: perfekt, text: 'Avec gehen, le Perfekt se construit avec sein.', example: [['Wir '], ['sind', 'verb'], [' nach Hause '], ['gegangen', 'participle'], ['.']] },
  { id: 'preterit-sein', topics: ['preterit'], text: 'Pour dire « j’étais » :', example: [['Ich '], ['war', 'verb'], [' müde.']] },
  { id: 'preterit-haben', topics: ['preterit'], text: 'Pour dire « j’avais » :', example: [['Ich '], ['hatte', 'verb'], [' Hunger.']] },
  { id: 'future', topics: ['futur'], text: 'Au Futur I, werden se conjugue et l’infinitif reste à la fin.', example: [['Ich '], ['werde', 'verb'], [' '], ['kommen', 'infinitive'], ['.']] },
  { id: 'imperative', topics: ['imperatif'], text: 'Donne une consigne à une seule personne :', example: [['Komm', 'verb'], [' bitte her!']] },
  { id: 'reflexive', topics: ['les-verbes-reflexifs'], text: 'Avec ich, le pronom réfléchi peut être mich.', example: [['Ich freue mich.']] },
  { id: 'nominative', topics: cats, text: 'Le sujet est au nominatif.', example: [['Der Hund', 'subject'], [' '], ['schläft', 'verb'], ['.']] },
  { id: 'accusative', topics: cats, text: 'Avec sehen, ce que tu vois est à l’accusatif.', example: [['Ich sehe '], ['den Hund', 'direct-object'], ['.']] },
  { id: 'dative', topics: cats, text: 'Avec helfen, la personne aidée est au datif.', example: [['Ich helfe '], ['meinem Bruder', 'indirect-object'], ['.']] },
  { id: 'give', topics: cats, text: 'Avec geben, le destinataire est au datif.', example: [['Sie gibt '], ['dem Hund', 'indirect-object'], [' '], ['Wasser', 'direct-object'], ['.']] },
  { id: 'mit', topics: [...cats, ...prep], text: 'Après mit, utilise le datif.', example: [['Ich fahre mit '], ['dem Bus'], ['.']] },
  { id: 'fuer', topics: [...cats, ...prep], text: 'Après für, utilise l’accusatif.', example: [['Das Geschenk ist für '], ['meinen Bruder'], ['.']] },
  { id: 'where', topics: [...cats, ...prep], text: 'Avec in, datif si tu indiques où tu es.', example: [['Ich bin in der Schule.']] },
  { id: 'where-to', topics: [...cats, ...prep], text: 'Avec in, accusatif si tu indiques où tu vas.', example: [['Ich gehe in die Schule.']] },
  { id: 'besitz', topics: ['les-pronoms-possessifs'], text: '« Son » : sein pour un possesseur masculin, ihr pour un possesseur féminin.', example: [['sein Buch · ihr Buch']] },
  { id: 'comparison', topics: ['le-comparatif'], text: 'Pour « plus… que », pense à als.', example: [['Mia ist größer '], ['als', 'connector'], [' Leo.']] },
  { id: 'equal', topics: ['le-comparatif'], text: 'Pour « aussi… que », utilise so … wie.', example: [['Mia ist so groß '], ['wie', 'connector'], [' Leo.']] },
  { id: 'superlative', topics: ['le-superlatif'], text: 'Pour « le mieux », dis am besten.', example: [['Mia tanzt am besten.']] },
  { id: 'gern', topics: [], text: 'Pour dire que tu aimes faire quelque chose :', example: [['Ich tanze gern.']] },
  { id: 'hunger', topics: [], text: 'Pour dire « j’ai faim » :', example: [['Ich '], ['habe', 'verb'], [' Hunger.']] },
  { id: 'no-idea', topics: [], text: 'Pour dire « aucune idée » :', example: [['Keine Ahnung!']] },
  { id: 'ich-auch', topics: [], text: 'Pour dire « moi aussi » :', example: [['Ich auch!']] },
  { id: 'plan', topics: [], text: 'Pour dire que tu tiens quelqu’un au courant :', example: [['Ich sage Bescheid.']] },
  { id: 'slower', topics: [], text: 'Pour demander de parler plus lentement :', example: [['Langsamer, bitte.']] },
  { id: 'class-help', topics: [], text: 'Pour demander de l’aide :', example: [['Kannst', 'verb'], [' du mir '], ['helfen', 'infinitive'], ['?']] },
  { id: 'voc-article', topics: voc, text: 'Apprends chaque nom avec son article.', example: [['der Hund · die Schule · das Buch']] },
  { id: 'voc-plural', topics: voc, text: 'Révise le singulier avec le pluriel.', example: [['das Buch · die Bücher']] },
  { id: 'voc-capital', topics: voc, text: 'En allemand, les noms prennent une majuscule.', example: [['der Hund · die Schule']] },
  { id: 'voc-lapses', topics: voc, text: 'Reteste les mots oubliés un peu plus tard.' },
  { id: 'voc-spacing', topics: voc, text: 'Révise aujourd’hui, puis reteste-toi demain sans regarder la liste.' },
  { id: 'voc-say', topics: voc, text: 'Dis le mot à voix haute, puis glisse-le dans une phrase.' },
  { id: 'voc-chunk', topics: voc, text: 'Apprends une petite expression entière, pas seulement le mot isolé.', example: [['Sport treiben']] },
  { id: 'voc-directions', topics: voc, text: 'Pour le voc actif, teste-toi dans les deux sens.' },
];
