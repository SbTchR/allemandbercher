import type { ChoiceField, GuidedStage } from '../lib/guidedPractice';
import type { GrammarTable } from './grammarTheory';

const roles = {
  s: 'subject', v: 'verb', a: 'direct-object', d: 'indirect-object', p: 'prepositional-group',
  c: 'connector', i: 'infinitive', h: 'auxiliary', t: 'participle', k: 'predicate',
  g: 'genitive', m: 'time', x: 'complement', q: 'question', r: 'reflexive',
  u: 'superlative', e: 'equality', b: 'attribute', n: 'particle',
  f: 'reflexive-accusative', z: 'reflexive-dative',
} as const;

// Un astérisque signale le groupe à mettre en évidence lors d'une transformation.
export function groups(sentence: string) {
  return sentence.split('|').map((segment) => {
    const initial = segment.startsWith('*');
    const part = initial ? segment.slice(1) : segment;
    const role = roles[part[0] as keyof typeof roles];
    if (!role || part[1] !== ' ') throw new Error(`Groupe de phrase incorrect « ${part} »`);
    return { role, text: part.slice(2), initial };
  });
}

export type Discovery = [
  title: string, rule: string, german: string, french: string,
  question: string, answer: string, alternative: string, feedback: string,
  change?: { action: string; de: string; fr: string; note: string },
];

export type Theory = {
  steps: Discovery[];
  stepYears?: number[];
  memory: GrammarTable[];
  memoryYears?: number[];
  stages: GuidedStage[];
  // Quand la première année travaille un seul connecteur, la tâche de repérage change aussi.
  stages10H?: GuidedStage[];
};

export function table(title: string, columns: string, rows: string[], rowYears?: number[]): GrammarTable {
  const headers = columns.split('|');
  const cells = rows.map((row) => row.split('|'));
  if (cells.some((row) => row.length !== headers.length)) throw new Error(`Tableau incomplet « ${title} »`);
  return { title, columns: headers, rows: cells, rowYears };
}

// Les crochets délimitent le groupe à travailler. La première réponse est un indice
// de sens ou de fonction. La deuxième difficulté porte sur la forme allemande.
type Example = [
  german: string, french: string, cue: string, category: string,
  alternatives: string | null, reason: string, variants?: string[], fromYear?: number,
];

// En syntaxe, ~ introduit la partie à reconstruire et | sépare les groupes mobiles.
type Construction = [
  pattern: string, french: string, cue: string, category: string, reason: string, variants?: string[], fromYear?: number,
];

type PracticePlan = {
  identify: string;
  categories: string[];
  complete: string;
  checkCase?: boolean;
  write: string;
  transfer?: [french: string, clues: string, correction: string, hint: string, variants?: string[], fromYear?: number][];
};

export function syntax(plan: Omit<PracticePlan, 'complete'>, examples: Construction[]): GuidedStage[] {
  const instructions = 'Clique sur les groupes dans l’ordre ou glisse-les dans le cadre. Clique à nouveau pour les retirer.';
  return practice({ ...plan, complete: instructions }, examples.map(([pattern, french, cue, category, reason, variants, fromYear]) =>
    [pattern, french, cue, category, null, reason, variants, fromYear]));
}

export function practice(plan: PracticePlan, examples: Example[]): GuidedStage[] {
  const identify: GuidedStage = { title: 'Repérer', instruction: plan.identify, items: [] };
  const complete: GuidedStage = { title: 'Compléter', instruction: plan.complete, items: [] };
  const write: GuidedStage = { title: 'Écrire', instruction: plan.write, items: [] };
  examples.forEach(([pattern, french, cue, category, alternatives, reason, variants, fromYear], index) => {
    const german = pattern.replace('~', '').replaceAll('|', ' ');
    const match = /^([^[]*)\[([^\]]+)\](.*)$/.exec(german);
    if (!match || !plan.categories.includes(category)) throw new Error(`Exemple incorrect « ${german} »`);
    const [, before, focus, after] = match;
    const correction = before + focus + after;
    const common = { french, correction, explanation: reason, fromYear };
    identify.items.push({
      ...common, kind: 'choice', source: { before, focus, after },
      fields: [{ label: 'Ton choix', choices: plan.categories, answer: category, hint: reason }],
    });
    if (alternatives === null) {
      const text = pattern.replace(/[\[\]]/g, '');
      const [start, end] = text.slice(0, -1).split('~');
      const pieces = end?.split('|');
      if (!pieces || pieces.length < 2 || !/[.!?]$/.test(text)) throw new Error(`Ordre incorrect « ${pattern} »`);
      complete.title = 'Assembler';
      complete.items.push({ ...common, kind: 'order', pieces, sentence: start + '…' + text.slice(-1), hint: reason });
    } else {
      const choices = alternatives.split('|');
      choices.splice(index % (choices.length + 1), 0, focus);
      const fields: ChoiceField[] = [{ label: 'Forme allemande', choices, answer: focus, lang: 'de', hint: reason }];
      if (plan.checkCase) {
        fields.unshift({ label: 'Cas', choices: plan.categories, answer: category, hint: 'Vérifie le cas. ' + reason });
      }
      complete.items.push({ ...common, kind: 'choice', sentence: `${before}…${after}`, fields });
    }
    write.items.push({
      ...common, kind: 'write', label: 'Ta phrase en allemand', clues: cue,
      answers: [correction, ...(variants ?? [])], hint: reason,
    });
  });
  // Le passage au niveau suivant commence par une autre phrase.
  complete.items.push(...complete.items.splice(0, 3));
  write.items.push(...write.items.splice(0, 6));
  // Terminer par des situations que l’élève n’a pas encore vues dans les deux premières phases.
  for (const [french, clues, correction, hint, variants, fromYear] of plan.transfer ?? []) {
    write.items.push({ kind: 'write', label: 'Ta phrase en allemand', french, clues, correction, fromYear,
      answers: [correction, ...(variants ?? [])], hint, explanation: hint });
  }
  return [identify, complete, write];
}
