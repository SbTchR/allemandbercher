type SchoolYear = 9 | 10 | 11;

type ReviewPoint = {
  label: string;
  tip: string;
  example?: string;
  since?: readonly [year: SchoolYear, chapter: number];
};

type ReviewGroup = {
  title: string;
  shortTitle: string;
  points: ReviewPoint[];
};

// The year and chapter follow the progression in docs/genial-klick.
export const writingReview: ReviewGroup[] = [
  {
    title: 'La consigne et le contenu',
    shortTitle: 'Consigne et contenu',
    points: [
      {
        label: 'J’ai écrit le type de texte demandé.',
        tip: 'Un courriel, un article et une réponse à une interview ne commencent pas de la même façon.',
      },
      {
        label: 'Je m’adresse à la bonne personne.',
        tip: 'Dans un courriel, vérifie si tu écris à un ami ou à un adulte que tu vouvoies.',
        example: 'Hallo Lea! / Guten Tag, Frau Keller.',
      },
      {
        label: 'J’ai répondu à chaque question.',
        tip: 'Coche les demandes sur la feuille de consigne. Compte aussi les petites questions comme « Pourquoi ? » ou « Avec qui ? ».',
      },
      {
        label: 'J’ai donné le nombre d’éléments demandé.',
        tip: 'Si la consigne demande trois activités, retrouve trois activités différentes dans ton texte.',
      },
      {
        label: 'J’ai utilisé le document donné.',
        tip: 'Si tu dois commenter une image ou un graphique, retrouve dans ton texte une information précise tirée du document.',
      },
      {
        label: 'J’ai donné mon avis quand il est demandé.',
        tip: 'Souligne la phrase où tu dis ce que tu penses.',
        example: 'Ich finde das interessant.',
      },
      {
        label: 'J’ai donné une raison quand on me demande pourquoi.',
        tip: 'Vérifie que ta réponse explique vraiment ton choix.',
      },
      {
        label: 'J’ai expliqué les conséquences si on me les demande.',
        tip: 'Dis ce qui change à cause de l’action que tu proposes.',
      },
      {
        label: 'J’ai développé au moins une idée.',
        tip: 'Ajoute un détail qui aide à imaginer la scène, par exemple le lieu de l’activité.',
      },
      {
        label: 'J’ai écrit une introduction si elle est demandée.',
        tip: 'Vérifie que le début annonce le sujet de ton texte.',
      },
      {
        label: 'J’ai écrit une conclusion si elle est demandée.',
        tip: 'Termine par l’idée que tu veux laisser au lecteur.',
      },
      {
        label: 'J’ai utilisé les constructions demandées.',
        tip: 'Repère-les une à une dans ton texte. Si la consigne demande un passé composé, souligne-le.',
      },
      {
        label: 'J’ai varié les types de phrases.',
        tip: 'Selon le sujet et ton niveau, tu peux par exemple poser une question, employer un verbe de modalité ou raconter un fait passé.',
      },
      {
        label: 'J’ai varié les débuts de phrase.',
        tip: 'Essaie de commencer une phrase par un lieu ou un moment.',
        example: 'Am Samstag spiele ich Tennis.',
      },
    ],
  },
  {
    title: 'L’ordre des idées',
    shortTitle: 'Ordre des idées',
    points: [
      {
        label: 'Mes idées sont dans un ordre facile à suivre.',
        tip: 'Si tu racontes ta journée, vérifie que le lecteur peut suivre les événements dans l’ordre.',
      },
      {
        label: 'J’ai fait un paragraphe par grande idée.',
        tip: 'Relis la première phrase de chaque paragraphe. Elle doit annoncer ce qui suit.',
      },
      {
        label: 'Mes phrases s’enchaînent.',
        tip: 'Vérifie que la deuxième phrase poursuit, précise ou explique la première.',
      },
      {
        label: 'Chaque connecteur exprime le bon lien.',
        tip: 'Choisis le mot selon que tu ajoutes une idée, opposes deux idées ou donnes une raison.',
        example: 'und / aber / denn',
      },
      {
        label: 'Mes informations ne se contredisent pas.',
        tip: 'Compare les heures, les lieux et les personnes que tu as mentionnés plusieurs fois.',
      },
      {
        label: 'On comprend qui est désigné par chaque pronom.',
        tip: 'Si tu écris er ou sie après avoir cité deux personnes, remets leur prénom si le lecteur risque de les confondre.',
      },
      {
        label: 'Mes temps correspondent au moment des actions.',
        tip: 'Repère les mots comme « hier » ou « aujourd’hui ». Passe du passé au présent quand le moment change.',
        example: 'Gestern war ich krank. Heute gehe ich zur Schule.',
      },
    ],
  },
  {
    title: 'Le vocabulaire',
    shortTitle: 'Vocabulaire',
    points: [
      {
        label: 'Les mots que j’ai choisis ont le bon sens.',
        tip: 'Vérifie les mots dont tu doutes. Par exemple, werden veut dire « devenir » et bekommen, « recevoir ».',
      },
      {
        label: 'J’ai utilisé des mots du thème.',
        tip: 'Pour parler de sport, des mots comme « équipe » ou « entraînement » donnent plus d’information que « chose ».',
        example: 'die Mannschaft · das Training',
      },
      {
        label: 'J’ai varié mes verbes.',
        tip: 'Entoure les verbes répétés. Tu peux remplacer un verbe général par un verbe qui nomme l’action.',
        example: 'Sport machen → trainieren',
      },
      {
        label: 'J’ai choisi des adjectifs précis.',
        tip: 'Si tu écris « bien », demande-toi ce que tu veux dire exactement.',
        example: 'gut → spannend, lustig, praktisch',
      },
      {
        label: 'J’ai nuancé une idée avec un adverbe.',
        tip: 'Si c’est utile, précise à quelle fréquence, à quel point ou avec quelle certitude.',
        example: 'oft · wirklich · vielleicht',
      },
      {
        label: 'Mes expressions se disent en allemand.',
        tip: 'Si tu as traduit une expression mot à mot, essaie une tournure connue. Pour « J’ai faim », écris :',
        example: 'Ich habe Hunger.',
      },
    ],
  },
  {
    title: 'L’orthographe et la ponctuation',
    shortTitle: 'Orthographe et ponctuation',
    points: [
      {
        label: 'J’ai mis une majuscule au début des phrases.',
        tip: 'Vérifie la première lettre après chaque fin de phrase.',
      },
      {
        label: 'J’ai mis une majuscule aux noms.',
        tip: 'Même au milieu d’une phrase, un nom allemand commence par une majuscule.',
        example: 'Ich spiele am Montag mit dem Ball.',
      },
      {
        label: 'J’ai vérifié les lettres des mots difficiles.',
        tip: 'Compare-les lettre par lettre avec ta liste de vocabulaire.',
        example: 'meistens (ei) · fahren (ah)',
      },
      {
        label: 'J’ai vérifié les trémas.',
        tip: 'Vérifie si le mot s’écrit avec a, o, u ou ä, ö, ü.',
        example: 'schon ≠ schön',
      },
      {
        label: 'J’ai mis un point après chaque affirmation.',
        tip: 'Repère où se termine l’affirmation avant de passer à l’idée suivante.',
      },
      {
        label: 'J’ai mis un point d’interrogation après les questions directes.',
        tip: 'Relis les phrases où tu poses vraiment une question.',
        example: 'Kommst du morgen?',
      },
      {
        label: 'J’ai coupé les phrases trop longues.',
        tip: 'Si tu dois relire une phrase pour la comprendre, essaie d’en faire deux.',
      },
      {
        label: 'J’ai mis les virgules dans les listes.',
        tip: 'Sépare les éléments juxtaposés. Devant le und final d’une liste simple, la virgule est inutile.',
        example: 'Ich kaufe Äpfel, Birnen und Bananen.',
      },
      {
        label: 'J’ai vérifié la virgule avec aber ou denn.',
        tip: 'Mets une virgule avant aber ou denn quand le mot relie deux propositions.',
        example: 'Ich komme gern, aber ich habe keine Zeit.',
      },
      {
        label: 'Après un groupe de temps en début de phrase, je passe directement au verbe.',
        tip: 'Le groupe de temps et le verbe se suivent sans virgule.',
        example: 'Am Montag gehe ich ins Schwimmbad.',
      },
      {
        label: 'J’ai séparé la subordonnée par une virgule.',
        tip: 'Repère une proposition avec weil, dass, wenn ou damit et vérifie où elle commence ou se termine.',
        example: 'Wenn es regnet, bleibe ich zu Hause.',
        since: [10, 1],
      },
      {
        label: 'J’ai mis la virgule devant anstatt … zu.',
        tip: 'Repère l’action introduite par « au lieu de » et sépare-la du reste de la phrase.',
        example: 'Ich gehe zu Fuss, anstatt den Bus zu nehmen.',
        since: [11, 2],
      },
      {
        label: 'J’ai mis une virgule devant um … zu.',
        tip: 'Sépare le groupe qui indique le but du reste de la phrase.',
        example: 'Ich lerne, um den Test zu bestehen.',
        since: [11, 3],
      },
    ],
  },
  {
    title: 'Place des mots',
    shortTitle: 'Place des mots',
    points: [
      {
        label: 'Chaque phrase déclarative a un sujet.',
        tip: 'Demande-toi qui fait l’action. En allemand, on écrit aussi es dans une phrase comme « Il pleut ».',
        example: 'Es regnet.',
      },
      {
        label: 'J’ai écrit le verbe dont la phrase a besoin.',
        tip: 'Dans une description, vérifie que tu as bien écrit le verbe « être » quand il est nécessaire.',
        example: 'Mein Zimmer ist klein.',
      },
      {
        label: 'Le sujet apparaît une seule fois dans la proposition.',
        tip: 'Si tu as déjà nommé la personne, enlève le pronom qui répète son nom.',
        example: 'Meine Schwester spielt Tennis.',
      },
      {
        label: 'J’ai mis le verbe conjugué en deuxième position dans une affirmation.',
        tip: 'Compte le premier groupe de mots ensemble. Après « am Montag », on est déjà à la deuxième place.',
        example: 'Am Montag spiele ich Tennis.',
      },
      {
        label: 'J’ai mis le sujet après le verbe si j’ai commencé par un complément.',
        tip: 'Après un début comme Heute, repère le petit groupe « verbe + sujet ».',
        example: 'Heute komme ich mit dem Bus.',
      },
      {
        label: 'J’ai mis le verbe en premier dans une question oui/non.',
        tip: 'Si la réponse peut être ja ou nein, vérifie le tout premier mot de la question.',
        example: 'Spielst du Tennis?',
        since: [9, 1],
      },
      {
        label: 'J’ai mis le verbe juste après le mot interrogatif.',
        tip: 'Après wo, wann ou warum, cherche le verbe conjugué.',
        example: 'Wann kommt der Bus?',
        since: [9, 1],
      },
      {
        label: 'J’ai mis la particule séparable à la fin.',
        tip: 'Dans une phrase principale au présent, vérifie où est passée la première partie du verbe.',
        example: 'Ich stehe um sieben Uhr auf.',
        since: [9, 3],
      },
      {
        label: 'J’ai mis l’infinitif à la fin avec un verbe de modalité.',
        tip: 'Dans une phrase principale, retrouve l’action après les autres mots.',
        example: 'Wir dürfen hier spielen.',
        since: [9, 4],
      },
      {
        label: 'J’ai mis le participe passé à la fin de la principale.',
        tip: 'Repère le participe qui complète haben ou sein.',
        example: 'Wir haben heute Fussball gespielt.',
        since: [9, 6],
      },
      {
        label: 'J’ai mis le verbe conjugué à la fin de la subordonnée.',
        tip: 'Dans le groupe qui commence par weil, repère le verbe conjugué.',
        example: 'Ich bleibe zu Hause, weil ich krank bin.',
        since: [10, 1],
      },
      {
        label: 'J’ai placé le verbe principal juste après la subordonnée en tête.',
        tip: 'Quand la phrase commence par le groupe avec wenn, la principale reprend par son verbe.',
        example: 'Wenn es regnet, bleibe ich zu Hause.',
        since: [10, 3],
      },
      {
        label: 'J’ai placé le verbe juste après trotzdem en début de proposition.',
        tip: 'Trotzdem occupe la première place de la nouvelle proposition.',
        example: 'Es regnet. Trotzdem spiele ich draussen.',
        since: [10, 7],
      },
      {
        label: 'J’ai placé le verbe juste après deshalb ou deswegen en début de proposition.',
        tip: 'Ce mot prend la première place de la nouvelle proposition.',
        example: 'Ich bin müde. Deshalb gehe ich ins Bett.',
        since: [11, 1],
      },
    ],
  },
  {
    title: 'Formes du verbe',
    shortTitle: 'Verbes',
    points: [
      {
        label: 'La terminaison du verbe au présent correspond au sujet.',
        tip: 'Lis ensemble le sujet et le verbe. Vérifie surtout du, er/sie/es et ihr.',
        example: 'ich spiele · du spielst · ihr spielt',
      },
      {
        label: 'J’ai vérifié le changement de voyelle dans les verbes irréguliers au présent.',
        tip: 'Certains verbes changent à du et er/sie/es.',
        example: 'ich fahre · du fährst · er fährt',
        since: [9, 3],
      },
      {
        label: 'J’ai vérifié la forme du verbe de modalité.',
        tip: 'Au singulier, contrôle surtout ich, du et er/sie/es.',
        example: 'ich darf · du darfst · sie darf',
        since: [9, 4],
      },
      {
        label: 'Après le verbe de modalité, j’ai gardé l’autre verbe à l’infinitif.',
        tip: 'Vérifie la forme de l’action. Elle reste à l’infinitif sans zu.',
        example: 'Du darfst hier bleiben.',
        since: [9, 4],
      },
      {
        label: 'J’ai vérifié les formes de sein et haben au prétérit.',
        tip: 'Si tu parles du passé, vérifie le sujet qui accompagne war ou hatte.',
        example: 'Ich war müde. Wir hatten Zeit.',
        since: [9, 4],
      },
      {
        label: 'J’ai vérifié la forme du participe passé régulier.',
        tip: 'Contrôle sa terminaison, le plus souvent -t.',
        example: 'machen → gemacht',
        since: [9, 6],
      },
      {
        label: 'J’ai placé ge- au bon endroit dans un participe séparable.',
        tip: 'Regarde où se glisse ge- entre la particule et le reste du verbe.',
        example: 'einkaufen → eingekauft',
        since: [9, 6],
      },
      {
        label: 'J’ai choisi haben ou sein au passé composé.',
        tip: 'Vérifie l’auxiliaire appris avec le verbe. Compare les deux exemples.',
        example: 'Ich habe gegessen. Ich bin nach Hause gegangen.',
        since: [9, 7],
      },
      {
        label: 'L’auxiliaire est accordé avec le sujet.',
        tip: 'Une fois haben ou sein choisi, vérifie sa forme avec le sujet.',
        example: 'Du hast gegessen. Wir sind gekommen.',
        since: [9, 7],
      },
      {
        label: 'J’ai vérifié le participe passé irrégulier.',
        tip: 'Cherche la forme dans ta liste de verbes. La voyelle peut changer.',
        example: 'trinken → getrunken',
        since: [9, 7],
      },
      {
        label: 'J’ai écrit le pronom du verbe pronominal.',
        tip: 'Regarde quel pronom va avec le sujet.',
        example: 'Ich freue mich. Du freust dich.',
        since: [10, 3],
      },
      {
        label: 'J’ai conjugué werden dans une phrase au passif présent.',
        tip: 'Si tu dis ce qu’on fait à un objet, vérifie la forme de werden pour cet objet.',
        example: 'Das Papier wird recycelt. Die Flaschen werden gewaschen.',
        since: [11, 2],
      },
      {
        label: 'J’ai utilisé le participe passé dans le passif présent.',
        tip: 'Vérifie la forme du deuxième verbe après werden.',
        example: 'Das Papier wird recycelt.',
        since: [11, 2],
      },
      {
        label: 'J’ai vérifié la forme du conditionnel pour un souhait.',
        tip: 'Essaie la forme vue en classe si tu parles d’un souhait ou d’une situation imaginaire.',
        example: 'Ich hätte gern mehr Zeit.',
        since: [11, 5],
      },
      {
        label: 'J’ai vérifié le prétérit dans un récit au passé.',
        tip: 'Vérifie la forme des verbes utilisés dans le récit.',
        example: 'kommen → kam',
        since: [11, 7],
      },
      {
        label: 'Au futur, j’ai placé l’infinitif à la fin.',
        tip: 'Après la forme conjuguée de werden, l’autre verbe va en fin de proposition principale.',
        example: 'Wir werden morgen spielen.',
        since: [11, 8],
      },
    ],
  },
  {
    title: 'Articles, cas et adjectifs',
    shortTitle: 'Articles, cas et adjectifs',
    points: [
      {
        label: 'L’article du sujet est au nominatif.',
        tip: 'Pour trouver le sujet, demande-toi qui fait l’action.',
        example: 'Der Hund schläft.',
      },
      {
        label: 'J’ai mis un article devant le nom quand il en faut un.',
        tip: 'Vérifie surtout les noms de personnes, d’animaux et d’objets au singulier dans ta description.',
        example: 'Hier steht ein Tisch.',
      },
      {
        label: 'J’ai choisi le possessif de la bonne personne.',
        tip: 'Cherche à qui appartient l’objet.',
        example: 'Das ist mein Buch. Ist das dein Buch?',
        since: [9, 3],
      },
      {
        label: 'J’ai choisi kein ou nicht selon ce que je nie.',
        tip: 'Utilise souvent kein pour un nom précédé de ein ou sans article. Pour nier une action, pense à nicht.',
        example: 'Ich habe kein Fahrrad. Ich fahre heute nicht.',
      },
      {
        label: 'Le complément direct est à l’accusatif.',
        tip: 'Après un verbe comme nehmen, repère la chose que tu prends. Vérifie surtout l’article masculin.',
        example: 'Ich nehme den Bus.',
        since: [9, 5],
      },
      {
        label: 'J’ai vérifié le pronom à l’accusatif.',
        tip: 'Si un pronom remplace le complément direct, vérifie cette forme.',
        example: 'Ich sehe den Hund. Ich sehe ihn.',
        since: [9, 6],
      },
      {
        label: 'J’ai vérifié le pronom au datif.',
        tip: 'Si le pronom suit un verbe comme helfen, vérifie la forme du datif.',
        example: 'Ich helfe Mia. Ich helfe ihr.',
        since: [9, 7],
      },
      {
        label: 'J’ai mis le datif pour un lieu avec une préposition mixte.',
        tip: 'Demande-toi où se passe l’action (wo?), même si quelqu’un bouge.',
        example: 'Ich laufe im Park.',
        since: [9, 8],
      },
      {
        label: 'J’ai mis l’accusatif pour une destination avec une préposition mixte.',
        tip: 'Demande-toi vers quel endroit on va (wohin?).',
        example: 'Ich laufe in den Park.',
        since: [9, 8],
      },
      {
        label: 'J’ai vérifié le cas après une préposition qui demande l’accusatif.',
        tip: 'Vérifie l’article après für, durch, gegen, ohne ou um.',
        example: 'Das Geschenk ist für den Lehrer.',
        since: [10, 4],
      },
      {
        label: 'J’ai vérifié la terminaison de l’adjectif après ein ou eine.',
        tip: 'Si l’adjectif est devant le nom au nominatif ou à l’accusatif, vérifie sa terminaison.',
        example: 'ein roter Pullover · einen roten Pullover',
        since: [10, 4],
      },
      {
        label: 'J’ai mis le complément au datif si le verbe le demande.',
        tip: 'Avec helfen, cherche à qui tu viens en aide.',
        example: 'Ich helfe dem Kind.',
        since: [10, 5],
      },
      {
        label: 'J’ai vérifié l’article après une préposition qui demande le datif.',
        tip: 'Vérifie l’article après aus, bei, mit, nach, seit, von ou zu.',
        example: 'Ich fahre mit dem Velo.',
        since: [10, 5],
      },
      {
        label: 'J’ai vérifié la terminaison du possessif au datif.',
        tip: 'Regarde le genre du nom après mit. La terminaison change.',
        example: 'mit meinem Bruder · mit meiner Schwester',
        since: [10, 5],
      },
      {
        label: 'J’ai vérifié la terminaison de l’adjectif après der, die ou das.',
        tip: 'Repère l’article, puis vérifie la fin de l’adjectif devant le nom.',
        example: 'der rote Pullover · den roten Pullover',
        since: [10, 5],
      },
      {
        label: 'J’ai vérifié la terminaison de l’adjectif au datif après un article.',
        tip: 'Dans les groupes de ce type, l’adjectif prend -en.',
        example: 'mit dem roten Velo · mit einem roten Velo',
        since: [10, 8],
      },
      {
        label: 'J’ai vérifié l’article au génitif.',
        tip: 'Dans un groupe comme « la fin du film », vérifie la forme du déterminant.',
        example: 'das Ende des Films',
        since: [11, 3],
      },
      {
        label: 'J’ai vérifié la terminaison du nom au génitif.',
        tip: 'Au masculin ou au neutre singulier, le nom prend souvent -s ou -es.',
        example: 'das Ende des Films · die Tür des Hauses',
        since: [11, 3],
      },
      {
        label: 'J’ai vérifié le cas demandé par la préposition du verbe.',
        tip: 'Apprends le verbe avec sa préposition et son cas, comme warten auf + accusatif.',
        example: 'Ich warte auf den Bus.',
        since: [11, 6],
      },
    ],
  },
  {
    title: 'Comparaisons et subordonnées',
    shortTitle: 'Comparaisons et subordonnées',
    points: [
      {
        label: 'J’ai utilisé weil pour donner la raison.',
        tip: 'Vérifie que la partie avec weil répond à « Pourquoi ? ».',
        example: 'Ich bleibe zu Hause, weil ich krank bin.',
        since: [10, 1],
      },
      {
        label: 'J’ai vérifié la forme du comparatif.',
        tip: 'Le comparatif prend souvent -er. Vérifie les formes irrégulières apprises.',
        example: 'schnell → schneller · gut → besser',
        since: [10, 2],
      },
      {
        label: 'J’ai utilisé als pour comparer deux choses différentes.',
        tip: 'Vérifie le mot qui suit le comparatif.',
        example: 'Lina läuft schneller als Tom.',
        since: [10, 2],
      },
      {
        label: 'J’ai utilisé so … wie pour exprimer l’égalité.',
        tip: 'Si deux personnes sont aussi rapides l’une que l’autre, utilise wie.',
        example: 'Lina läuft so schnell wie Tom.',
        since: [10, 2],
      },
      {
        label: 'J’ai vérifié la forme du superlatif.',
        tip: 'Pour dire que quelqu’un court le plus vite, vérifie la forme am …-sten.',
        example: 'Lina läuft am schnellsten.',
        since: [10, 2],
      },
      {
        label: 'J’ai utilisé wenn pour poser une condition.',
        tip: 'Vérifie que la partie avec wenn dit dans quel cas l’action a lieu.',
        example: 'Wenn es regnet, bleibe ich zu Hause.',
        since: [10, 3],
      },
      {
        label: 'J’ai utilisé dass pour introduire ce que je pense, dis ou sais.',
        tip: 'Vérifie que la partie avec dass complète une idée comme ich denke.',
        example: 'Ich denke, dass er recht hat.',
        since: [10, 4],
      },
      {
        label: 'J’ai utilisé damit pour exprimer le but d’une action.',
        tip: 'Vérifie que la partie avec damit répond à « Dans quel but ? ».',
        example: 'Ich spreche langsam, damit du mich verstehst.',
        since: [10, 7],
      },
      {
        label: 'J’ai utilisé deshalb pour donner une conséquence.',
        tip: 'La raison vient avant. Ce qui arrive à cause d’elle vient après deshalb.',
        example: 'Es regnet. Deshalb bleiben wir zu Hause.',
        since: [11, 1],
      },
      {
        label: 'J’ai choisi un pronom relatif qui reprend le bon nom.',
        tip: 'Repère le nom décrit par la relative. Le genre et le nombre du pronom viennent de ce nom.',
        example: 'das Kind, das … · die Kinder, die …',
        since: [11, 1],
      },
      {
        label: 'J’ai choisi le cas du pronom dans la relative.',
        tip: 'Demande-toi si le pronom fait l’action ou s’il est le complément direct dans la relative.',
        example: 'der Mann, der mir hilft · der Mann, den ich sehe',
        since: [11, 1],
      },
      {
        label: 'J’ai mis les virgules autour de la relative quand la principale continue.',
        tip: 'Repère où commence et où se termine la précision sur le nom.',
        example: 'Das Velo, das du siehst, gehört mir.',
        since: [11, 1],
      },
      {
        label: 'J’ai placé zu juste devant l’infinitif ordinaire.',
        tip: 'Repère le deuxième verbe dans un groupe où la construction demande zu.',
        example: 'Ich versuche, weniger zu kaufen.',
        since: [11, 1],
      },
      {
        label: 'J’ai placé zu entre la particule séparable et le verbe.',
        tip: 'Vérifie que le tout forme un seul mot.',
        example: 'Ich habe vor, früh aufzustehen.',
        since: [11, 1],
      },
      {
        label: 'Avec um … zu, c’est la même personne qui fait les deux actions.',
        tip: 'Vérifie qui agit dans chaque partie. Si les personnes sont différentes, tu peux utiliser damit.',
        example: 'Ich lerne, um den Test zu bestehen.',
        since: [11, 3],
      },
      {
        label: 'J’ai utilisé obwohl pour exprimer ce qui se passe malgré un obstacle.',
        tip: 'Vérifie que les deux parties expriment bien un contraste.',
        example: 'Ich gehe zu Fuss, obwohl es regnet.',
        since: [11, 5],
      },
    ],
  },
];
