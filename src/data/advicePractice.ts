import type { TheoryPracticePage } from './theoryPractice';

export const advicePracticePages: Record<string, TheoryPracticePage> = {
  'conseils/comprehension-ecrite': {
    title: 'La réponse est dans le texte', intro: 'Cherche les mots qui justifient ta réponse.', level: 'Révision',
    choices: { title: 'Trouve l’information', intro: 'Relis la phrase où tu as trouvé la réponse.', items: [
      { prompt: 'Quand Lina joue-t-elle au tennis ?', sentence: 'Am Montag lernt Lina. Am Dienstag spielt sie Tennis.', choices: ['Lundi', 'Mardi', 'Tous les jours'], answer: 'Mardi', hint: 'Cherche la phrase qui contient Tennis.', feedback: 'Am Dienstag = mardi. La première phrase parle d’une autre activité.' },
      { prompt: 'Que doit faire Tom ?', sentence: 'Tom möchte ins Kino gehen, aber er muss zu Hause bleiben.', choices: ['Il doit aller au cinéma', 'Il doit rester à la maison', 'On ne sait pas'], answer: 'Il doit rester à la maison', hint: 'Cherche le verbe qui veut dire « devoir ».', feedback: 'Muss veut dire « doit ». Tom aimerait aller au cinéma, mais il doit rester à la maison.' },
      { prompt: 'Que remplace sie ?', sentence: 'Tom hat eine Katze. Sie schläft auf dem Sofa.', choices: ['Le canapé', 'La chatte', 'Plusieurs enfants'], answer: 'La chatte', hint: 'Quel nom féminin a été cité juste avant ?', feedback: 'Ici, sie reprend die Katze. Le contexte donne le sens.' },
      { prompt: 'À quelle heure le magasin ouvre-t-il samedi ?', sentence: 'Von Montag bis Freitag öffnen wir um acht Uhr. Am Samstag öffnen wir erst um zehn Uhr.', choices: ['8 h', '10 h', 'Il est fermé samedi'], answer: '10 h', hint: 'Repère Samstag, puis lis la phrase jusqu’au bout.', feedback: 'Huit heures, c’est l’heure en semaine. Le samedi, le magasin ouvre seulement à dix heures.' },
    ]},
    gaps: { title: 'Décompose le mot', intro: 'Appuie-toi sur une partie connue.', items: [
      { prompt: 'Brief = lettre ; Freund = ami. Un Brieffreund est un…', parts: ['', '.'], gaps: [{answer:'correspondant', aliases:['un correspondant']}], hint:'C’est un ami avec qui tu échanges des lettres.' },
    ]},
  },
  'conseils/expression-orale': {
    title:'Entraîne-toi à répondre',intro:'Dis d’abord ta réponse à voix haute. Tu peux ensuite comparer avec les exemples.',level:'Révision',
    choices:{title:'Continuer le dialogue',intro:'Lis la réplique de ton partenaire et choisis ce que tu dirais.',items:[
      {prompt:'Ton partenaire parle de son week-end.',sentence:'Am Samstag gehe ich ins Schwimmbad.',choices:['Mit wem gehst du?','Was ist deine Lieblingsfarbe?','Was machst du am Samstag?'],answer:'Mit wem gehst du?',hint:'Tu connais l’activité et le jour. Quelle question te donne une information de plus ?',feedback:'Mit wem gehst du? demande avec qui il y va. La dernière question redemande ce qu’il vient de dire.'},
      {prompt:'Tu veux que ton partenaire redise sa phrase.',sentence:'Quelle question lui poses-tu ?',choices:['Kannst du das bitte wiederholen?','Kannst du das bitte buchstabieren?','Kannst du bitte lauter sprechen?'],answer:'Kannst du das bitte wiederholen?',hint:'wiederholen = répéter.',feedback:'Wiederholen lui demande de répéter. Buchstabieren veut dire « épeler » et lauter sprechen, « parler plus fort ».'},
    ]},
    cards:{title:'Une minute pour parler',intro:'Lis la consigne, réponds à voix haute, puis retourne la carte pour voir une aide.',items:[
      {front:'Présente ton loisir : quoi, quand, avec qui ?',back:'Ich spiele gern Tennis. Am Mittwoch spiele ich mit meiner Freundin.'},
      {front:'Décris ta chambre en trois phrases.',back:'Mein Zimmer ist klein. Der Tisch steht am Fenster. Ich lese gern in meinem Zimmer.'},
      {front:'Propose une activité à ton partenaire.',back:'Möchtest du ins Kino gehen? Hast du am Samstag Zeit?'},
    ]},
  },
  'conseils/expression-ecrite': {
    title:'Ajoute un détail, puis relis ta phrase',intro:'Choisis la suite du texte ou la phrase que tu garderais dans ton brouillon.',level:'Révision',
    choices:{title:'Une idée de plus',intro:'Choisis la suite qui respecte le thème.',items:[
      {prompt:'Tu décris ta chambre.',sentence:'In meinem Zimmer steht ein Bücherregal.',choices:['Ich lese gern Comics.','Meine Tante arbeitet in Berlin.','Der Zug fährt um acht Uhr.'],answer:'Ich lese gern Comics.',hint:'Quel détail reste lié à la bibliothèque ?',feedback:'Tu précises ce que tu lis. Ce détail va avec la bibliothèque.'},
      {prompt:'Tu relis la place du verbe.',sentence:'Choisis la phrase correcte.',choices:['Heute spiele ich Tennis.','Heute ich spiele Tennis.','Heute ich Tennis spiele.'],answer:'Heute spiele ich Tennis.',hint:'Heute occupe la première place.',feedback:'Le verbe conjugué spiele vient en deuxième position.'},
    ]},
  },
  'conseils/vocabulaire': {
    title:'Cache, retrouve, écris',intro:'Essaie sans regarder la réponse. Reviens sur ces mots demain.',level:'Révision',
    cards:{title:'Les mots fréquents',intro:'Dis le mot allemand avant de retourner la carte.',items:[
      {front:'quelque chose',back:'etwas'}, {front:'quelqu’un',back:'jemand'}, {front:'personne (aucune personne)',back:'niemand'}, {front:'seulement',back:'nur'}, {front:'encore',back:'noch'}, {front:'peut-être',back:'vielleicht'},
    ]},
    gaps:{title:'Écris de mémoire',intro:'Écris en allemand, puis vérifie lettre par lettre.',items:[
      {prompt:'peut-être',parts:['',''],gaps:[{answer:'vielleicht'}],hint:'Le mot commence par viel-.'},
      {prompt:'souvent',parts:['',''],gaps:[{answer:'oft'}],hint:'Trois lettres, la première est o.'},
      {prompt:'devoir (obligation), à l’infinitif',parts:['',''],gaps:[{answer:'müssen',aliases:['muessen']}],hint:'Pense au ü et au double s.'},
    ]},
  },
};
