type ItemText = {
  french: string;
  sentence?: string;
  target?: string;
  clues?: string;
  correction: string;
  explanation: string;
};

export type ChoiceField = {
  label: string;
  lang?: 'de';
  choices: string[];
  answer: string;
  hint: string;
};

export type GuidedItem = ItemText & (
  | { kind: 'choice'; fields: ChoiceField[] }
  | { kind: 'write'; label: string; answers: string[]; hint: string }
);

export type GuidedStage = { title: string; instruction: string; items: GuidedItem[] };

export function normalizeGuidedAnswer(text: string) {
  return text.normalize('NFC').trim().toLocaleLowerCase('de')
    .replace(/[.!?]+$/, '').replace(/ß/g, 'ss').replace(/\s+/g, ' ').trim();
}
