type ItemText = {
  fromYear?: number;
  french?: string;
  source?: { before: string; focus: string; after: string };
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
  | { kind: 'order'; pieces: string[]; hint: string }
  | { kind: 'write'; label: string; answers: string[]; hint: string; caseSensitive?: boolean }
);

export type GuidedStage = { title: string; instruction: string; items: GuidedItem[] };

export function normalizeGuidedAnswer(text: string, caseSensitive = false) {
  const trimmed = text.normalize('NFC').trim();
  const value = caseSensitive ? trimmed : trimmed.toLocaleLowerCase('de');
  return value.replace(/[.!?]+$/, '').replace(/ß/g, 'ss').replace(/\s+/g, ' ').trim();
}
