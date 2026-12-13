export const adviceTopics = {
  'comprehension-ecrite': {
    action: 'Lire un texte',
    image: '10h-k6/buecher',
    links: [['genial-klick', 'Exercices Geni@l Klick'], ['preparer', 'Lire l’annonce'], ['reperes', 'Mes repères']],
  },
  'comprehension-orale': {
    action: 'Comprendre un audio',
    image: '10h-k6/leseorte',
    links: [['genial-klick', 'Exercices Geni@l Klick'], ['avant', 'Conseils d’écoute'], ['ressources', 'Autres audios']],
  },
  'expression-ecrite': {
    action: 'Écrire un texte',
    image: '9h-k5/postkarte',
    links: [['preparer', 'Mon brouillon'], ['mots-utiles', 'Mots utiles'], ['relire', 'Grille de relecture']],
  },
  'expression-orale': {
    action: 'Prendre la parole',
    image: '10h-k6/kurznachrichten',
    links: [['preparer', 'Ma réponse'], ['parler', 'Le dialogue'], ['practice', 'M’entraîner']],
  },
  vocabulaire: {
    action: 'Apprendre des mots',
    image: '9h-k1/klassensprache',
    links: [['repartir', 'Ma liste'], ['apprendre', 'Me tester'], ['prononcer', 'Vérifier un son']],
  },
} as const;

export type AdviceTopic = keyof typeof adviceTopics;
