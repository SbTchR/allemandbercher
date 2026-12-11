import type { GuidedStage } from '../lib/guidedPractice';

type AuxiliaryItem = {
  french: string;
  sentence: string;
  choices: [string, string];
  answer: string;
  hint: string;
  explanation: string;
};

type ParticipleItem = {
  french: string;
  sentence: string;
  infinitive: string;
  answer: string;
  hint: string;
  explanation: string;
};

type SentenceItem = {
  french: string;
  clues: string;
  answer: string;
  hint: string;
  explanation: string;
};

// Lexique de la sortie de classe à Bâle et du chapitre sur l’amitié (9H K6–K7).
const auxiliaries: AuxiliaryItem[] = [
  {
    french: 'Nous avons joué dans le parc.', sentence: 'Wir … im Park gespielt.', choices: ['haben', 'sind'], answer: 'haben',
    hint: 'Jouer est une activité. « Dans le parc » indique où elle se passe.',
    explanation: 'Spielen prend haben. Avec wir, on dit wir haben.',
  },
  {
    french: 'Je suis allé à Bâle.', sentence: 'Ich … nach Basel gefahren.', choices: ['habe', 'bin'], answer: 'bin',
    hint: 'Nach Basel indique une destination. Ici, fahren exprime un trajet.',
    explanation: 'Pour ce trajet, on emploie sein. Avec ich, on dit ich bin.',
  },
  {
    french: 'Mia a visité le musée.', sentence: 'Mia … das Museum besucht.', choices: ['ist', 'hat'], answer: 'hat',
    hint: 'Mia a visité quoi ? Das Museum est le complément direct de besuchen.',
    explanation: 'Besuchen prend haben. Mia correspond à sie, donc hat.',
  },
  {
    french: 'Nous sommes restés à l’auberge.', sentence: 'Wir … im Hostel geblieben.', choices: ['sind', 'haben'], answer: 'sind',
    hint: 'Bleiben fait partie des verbes à apprendre avec leur auxiliaire.',
    explanation: 'Bleiben se construit avec sein. Avec wir, on dit wir sind.',
  },
  {
    french: 'Vous avez acheté les billets.', sentence: 'Ihr … die Fahrkarten gekauft.', choices: ['habt', 'seid'], answer: 'habt',
    hint: 'Acheter est une activité. Les billets sont ce que vous avez acheté.',
    explanation: 'Kaufen prend haben. Avec ihr, on dit ihr habt.',
  },
  {
    french: 'Tu es allé à la gare.', sentence: 'Du … zum Bahnhof gegangen.', choices: ['hast', 'bist'], answer: 'bist',
    hint: 'Quel est le trajet ? Repère la destination zum Bahnhof.',
    explanation: 'Gehen prend sein ici. Avec du, on dit du bist.',
  },
  {
    french: 'Lina a dansé à la fête.', sentence: 'Lina … auf der Party getanzt.', choices: ['hat', 'ist'], answer: 'hat',
    hint: 'Danser est l’activité de Lina à la fête. La phrase indique où elle a dansé.',
    explanation: 'Pour cette activité, tanzen prend haben. Avec Lina, on dit hat.',
  },
  {
    french: 'Noah s’est levé à sept heures.', sentence: 'Noah … um sieben Uhr aufgestanden.', choices: ['hat', 'ist'], answer: 'ist',
    hint: 'Se lever décrit un changement d’état.',
    explanation: 'Aufstehen prend sein. Avec Noah, on dit ist.',
  },
  {
    french: 'Tu as été au cinéma.', sentence: 'Du … im Kino gewesen.', choices: ['bist', 'hast'], answer: 'bist',
    hint: 'Gewesen est le participe passé de sein. Retrouve ce verbe dans le tableau.',
    explanation: 'Sein forme son passé composé avec sein. On dit du bist gewesen.',
  },
  {
    french: 'Mia a photographié la classe.', sentence: 'Mia … die Klasse fotografiert.', choices: ['ist', 'hat'], answer: 'hat',
    hint: 'Mia a photographié qui ? Die Klasse est son complément direct.',
    explanation: 'Fotografieren prend haben. Avec Mia, on dit hat.',
  },
];

const participles: ParticipleItem[] = [
  {
    french: 'Nous avons pris une photo.', sentence: 'Wir haben ein Foto ….', infinitive: 'machen', answer: 'gemacht',
    hint: 'Écris ge, puis le radical mach, puis la terminaison des verbes réguliers.',
    explanation: 'Avec machen, on assemble ge + mach + t.',
  },
  {
    french: 'J’ai acheté un billet.', sentence: 'Ich habe eine Fahrkarte ….', infinitive: 'kaufen', answer: 'gekauft',
    hint: 'Enlève -en de kaufen et applique le modèle régulier.',
    explanation: 'Le radical kauf donne gekauft.',
  },
  {
    french: 'Nous avons joué dans le parc.', sentence: 'Wir haben im Park ….', infinitive: 'spielen', answer: 'gespielt',
    hint: 'Retrouve les trois morceaux du modèle régulier.',
    explanation: 'On assemble ge + spiel + t.',
  },
  {
    french: 'Lina a révisé pour le quiz.', sentence: 'Lina hat für das Quiz ….', infinitive: 'lernen', answer: 'gelernt',
    hint: 'Applique le modèle régulier au radical lern.',
    explanation: 'On assemble ge + lern + t.',
  },
  {
    french: 'Nous avons attendu à la gare.', sentence: 'Wir haben am Bahnhof ….', infinitive: 'warten', answer: 'gewartet',
    hint: 'Le radical wart finit par t. Ajoute -et pour faciliter la prononciation.',
    explanation: 'On assemble ge + wart + et.',
  },
  {
    french: 'Nous avons mangé à l’auberge.', sentence: 'Wir haben im Hostel ….', infinitive: 'essen', answer: 'gegessen',
    hint: 'Le radical de essen change. Retrouve la forme dans les participes à mémoriser.',
    explanation: 'Essen a un participe irrégulier en -en, gegessen.',
  },
  {
    french: 'Lina est allée à la gare.', sentence: 'Lina ist zum Bahnhof ….', infinitive: 'gehen', answer: 'gegangen',
    hint: 'Avec gehen, la forme de base change. Pense à gang et à la terminaison -en.',
    explanation: 'Pour gehen, on retient ist gegangen.',
  },
  {
    french: 'Nous avons récupéré les billets.', sentence: 'Wir haben die Fahrkarten ….', infinitive: 'abholen', answer: 'abgeholt',
    hint: 'Ab est une particule séparable. Place ge entre ab et hol.',
    explanation: 'On assemble ab + ge + hol + t.',
  },
  {
    french: 'Noah a visité le musée.', sentence: 'Noah hat das Museum ….', infinitive: 'besuchen', answer: 'besucht',
    hint: 'Be est un préfixe inséparable. Le participe régulier se forme ici avec -t.',
    explanation: 'Le préfixe be bloque ge. On assemble besuch + t.',
  },
  {
    french: 'Mia a photographié la classe.', sentence: 'Mia hat die Klasse ….', infinitive: 'fotografieren', answer: 'fotografiert',
    hint: 'Applique le modèle des verbes en -ieren au radical fotografier.',
    explanation: 'Fotografieren donne fotografiert, avec la terminaison -t.',
  },
];

const sentences: SentenceItem[] = [
  {
    french: 'J’ai acheté un billet.', clues: 'ich · kaufen · eine Fahrkarte', answer: 'Ich habe eine Fahrkarte gekauft.',
    hint: 'Conjugue haben avec ich et forme le participe régulier de kaufen.',
    explanation: 'On emploie habe avec ich, puis gekauft en fin de phrase.',
  },
  {
    french: 'Mia a visité le musée.', clues: 'Mia · besuchen · das Museum', answer: 'Mia hat das Museum besucht.',
    hint: 'Mia correspond à sie. Le préfixe de besuchen est inséparable.',
    explanation: 'Mia correspond à hat. Le participe est besucht.',
  },
  {
    french: 'Nous avons dansé à la fête.', clues: 'wir · tanzen · auf der Party', answer: 'Wir haben auf der Party getanzt.',
    hint: 'Tanzen désigne ici une activité. Forme son participe selon le modèle régulier.',
    explanation: 'Wir haben ouvre la phrase et getanzt vient à la fin.',
  },
  {
    french: 'Je suis allé à Bâle.', clues: 'ich · fahren · nach Basel', answer: 'Ich bin nach Basel gefahren.',
    hint: 'Ce trajet demande sein. Regarde le tableau pour le participe de fahren.',
    explanation: 'Avec ich, sein devient bin. On retient gefahren.',
  },
  {
    french: 'Nous sommes allés à la gare.', clues: 'wir · gehen · zum Bahnhof', answer: 'Wir sind zum Bahnhof gegangen.',
    hint: 'Choisis la forme de sein avec wir. Le participe de gehen est irrégulier.',
    explanation: 'Pour gehen, on emploie sind avec wir et on termine par gegangen.',
  },
  {
    french: 'Lina est restée à l’auberge.', clues: 'Lina · bleiben · im Hostel', answer: 'Lina ist im Hostel geblieben.',
    hint: 'Bleiben fait partie des verbes à retenir avec sein.',
    explanation: 'Avec Lina, on emploie ist. Le participe est geblieben.',
  },
  {
    french: 'Vous avez mangé à l’auberge.', clues: 'ihr · essen · im Hostel', answer: 'Ihr habt im Hostel gegessen.',
    hint: 'Conjugue haben avec ihr. Retrouve le participe de essen dans le tableau.',
    explanation: 'Avec ihr, haben devient habt. Le participe est gegessen.',
  },
  {
    french: 'Il s’est levé à sept heures.', clues: 'er · aufstehen · um sieben Uhr', answer: 'Er ist um sieben Uhr aufgestanden.',
    hint: 'Se lever indique un changement d’état. Place ge après la particule auf.',
    explanation: 'Avec er, on emploie ist. Ge se place après auf dans aufgestanden.',
  },
  {
    french: 'Nous avons récupéré les billets.', clues: 'wir · abholen · die Fahrkarten', answer: 'Wir haben die Fahrkarten abgeholt.',
    hint: 'Abholen prend haben. Place ge entre la particule ab et le radical hol.',
    explanation: 'On écrit wir haben et on termine par abgeholt.',
  },
  {
    french: 'Mia a photographié la ville.', clues: 'Mia · fotografieren · die Stadt', answer: 'Mia hat die Stadt fotografiert.',
    hint: 'Accorde haben avec Mia. Applique la règle des verbes en -ieren.',
    explanation: 'Mia correspond à hat. Le participe est fotografiert.',
  },
];

export const perfectConjugationStages = [
  {
    title: 'Choisir l’auxiliaire',
    instruction: 'Le participe passé est donné. Choisis la forme de haben ou de sein qui complète la phrase.',
    items: auxiliaries.map(({ french, sentence, choices, answer, hint, explanation }) => ({
      kind: 'choice', french, sentence, correction: sentence.replace('…', answer), explanation,
      fields: [{ label: 'Auxiliaire', lang: 'de', choices, answer, hint }],
    })),
  },
  {
    title: 'Former le participe',
    instruction: 'L’auxiliaire est déjà placé. Écris le participe du verbe donné.',
    items: participles.map(({ french, sentence, infinitive, answer, hint, explanation }) => ({
      kind: 'write', french, sentence, clues: infinitive, label: 'Ton participe passé', answers: [answer], hint,
      correction: sentence.replace('…', answer), explanation,
    })),
  },
  {
    title: 'Écrire la phrase',
    instruction: 'Utilise les groupes proposés. Commence par le sujet et mets le verbe au passé composé.',
    items: sentences.map(({ french, clues, answer, hint, explanation }) => ({
      kind: 'write', french, clues, label: 'Ta phrase en allemand', answers: [answer], hint, correction: answer, explanation,
    })),
  },
] satisfies GuidedStage[];
