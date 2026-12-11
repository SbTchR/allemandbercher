type ChapterGap = {
  answer: string;
  hint: string;
  variants?: string[];
  caseSensitive?: boolean;
};

type RuleCell = string | {
  text: string;
  label?: string;
  lang?: 'de' | 'fr';
  tone?: 'nominative' | 'verb' | 'accusative' | 'dative' | 'genitive' | 'preposition' | 'tail' | 'time';
  omit?: true;
};

export type ChapterRule = {
  title: string;
  explanation: string;
  steps?: { label: string; text: string }[];
  links?: { label: string; href: string }[];
  examples?: {
    label?: string;
    rows: { label: string; cells: RuleCell[] }[];
    note?: string;
  }[];
  table?: {
    caption: string;
    columns: string[];
    rows: RuleCell[][];
  };
};

export type ChapterPart = {
  id: string;
  menuLabel: string;
  titleDe: string;
  titleFr: string;
  image: string;
  kursbuch: string;
  arbeitsbuch: string;
  objective: string;
  rule?: ChapterRule;
  exercise: {
    title: string;
    instruction: string;
    context?: { label: string; text: string }[];
    supportImage?: { src: string; alt: string; caption: string; width: number; height: number };
    map?: {
      name: string;
      note: string;
      columns: string[];
      rows: string[][];
    };
    items: { cue: string; sentence: string; gaps: ChapterGap[] }[];
  };
};
