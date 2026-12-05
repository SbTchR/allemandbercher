export const dassSpot = [
  { opening: 'Ich denke', clause: 'Lina nett ist', tip: 'ist change avec le sujet : « sie ist », mais « wir sind ».' },
  { opening: 'Ich glaube', clause: 'wir morgen Zeit haben', tip: 'haben s’accorde avec wir.' },
  { opening: 'Ich finde', clause: 'das Spiel Spass macht', tip: 'Dans « Spass machen », le verbe s’accorde avec das Spiel.' },
  { opening: 'Ich weiss', clause: 'Leo heute nicht kommen kann', tip: 'kann est conjugué ; kommen est à l’infinitif.' },
  { opening: 'Findest du', clause: 'Mia gut tanzen kann', question: true, tip: 'tanzen reste à l’infinitif ; kann se place après.' },
  { opening: 'Weisst du', clause: 'Nora den Bus verpasst hat', question: true, tip: 'hat est l’auxiliaire conjugué ; il se place après verpasst.' },
];

export const dassOrder = [
  { opening: 'Ich finde', clause: 'die Aufgabe leicht ist' },
  { opening: 'Ich weiss', clause: 'die Bibliothek heute offen ist', variants: ['heute die Bibliothek offen ist'] },
  { opening: 'Ich glaube', clause: 'wir den Zug noch schaffen', variants: ['wir noch den Zug schaffen'] },
  { opening: 'Denkst du', clause: 'Tom gut schwimmen kann', question: true },
  { opening: 'Ich glaube', clause: 'Mila ihren Schlüssel vergessen hat' },
  { opening: 'Weisst du', clause: 'Lina schon angekommen ist', question: true },
];

export const dassWrite = [
  { opening: 'Ich denke', clause: 'Lina recht hat', source: 'Lina hat recht.', task: 'Présente cette idée comme ce que tu penses.' },
  { opening: 'Ich finde', clause: 'die Musik zu laut ist', source: 'Die Musik ist zu laut.', task: 'Donne ton avis sur la musique.' },
  { opening: 'Denkst du', clause: 'Ben morgen Zeit hat', source: 'Ben hat morgen Zeit.', question: true, task: 'Demande à ton partenaire s’il pense que c’est le cas.' },
  { opening: 'Ich glaube', clause: 'wir im Park spielen können', source: 'Wir können im Park spielen.', task: 'Dis que tu crois que c’est possible.' },
  { opening: 'Ich weiss', clause: 'Mia das Buch schon gelesen hat', source: 'Mia hat das Buch schon gelesen.', task: 'Dis que tu sais que Mia a déjà lu le livre.' },
  { opening: 'Findest du', clause: 'wir mehr Sport machen sollten', source: 'Wir sollten mehr Sport machen.', question: true, task: 'Demande à ton partenaire s’il trouve qu’on devrait faire plus de sport.' },
];
