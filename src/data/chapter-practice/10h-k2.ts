import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/10h-k2';

export const chapterTenTwoPractice: ChapterPart[] = [
  {
    id: 'sportarten',
    menuLabel: 'Sports',
    titleDe: 'So viele Sportarten!',
    titleFr: 'Nommer une activité et en parler',
    image: `${illustrations}/sportarten.webp`,
    kursbuch: 'ex. 1 p. 17',
    arbeitsbuch: 'ex. 1 p. 15',
    objective: 'Tu choisis le verbe qui va avec un sport et tu précises comment on le pratique ou ce que tu en penses.',
    rule: {
      title: 'Apprendre le nom du sport avec son verbe',
      explanation: 'En allemand, le verbe dépend du sport. Apprends Basketball spielen, Ballett machen et Snowboard fahren comme des groupes. D’autres activités tiennent en un verbe, comme klettern ou segeln.',
      examples: [
        { label: 'Nommer le sport', rows: [
          { label: 'Jouer', cells: ['Ich', { text: 'spiele', label: 'jouer', tone: 'verb' }, 'Unihockey.'] },
          { label: 'Faire', cells: ['Sie', { text: 'macht', label: 'faire', tone: 'verb' }, 'Judo.'] },
          { label: 'Rouler', cells: ['Du', { text: 'fährst', label: 'rouler', tone: 'verb' }, 'Einrad.'] },
        ], note: 'Au présent, fahren donne du fährst et er/sie fährt.' },
        { label: 'Donner une précision', rows: [
          { label: 'Seul', cells: ['Einrad kann man allein fahren.'] },
          { label: 'En équipe', cells: ['Unihockey spielt man im Team.'] },
          { label: 'Un avis', cells: ['Ich finde Skifahren anstrengend.'] },
          { label: 'Un premier essai', cells: ['Ich habe Ballett noch nie ausprobiert.'] },
        ] },
      ],
      links: [
        { label: 'Les phrases avec un verbe de modalité', href: '/theorie/syntaxe/les-phrases-avec-verbe-de-modalite/' },
      ],
    },
    exercise: {
      title: 'Im Sportprogramm',
      instruction: 'Complète les phrases sur les activités du programme.',
      items: [
        { cue: 'Tes amis jouent au basket dans une salle. Choisis le verbe et conjugue-le.', sentence: 'Meine Freunde ___ am Freitag Basketball.', gaps: [
          { answer: 'spielen', hint: 'Pour un jeu de ballon, on utilise le verbe « jouer ». Meine Freunde est au pluriel.' },
        ] },
        { cue: 'Nele fait de la danse le jeudi. Conjugue le verbe « faire ».', sentence: 'Am Donnerstag ___ Nele Ballett.', gaps: [
          { answer: 'macht', hint: 'Le sujet est Nele, à la troisième personne du singulier.' },
        ] },
        { cue: 'Tu fais du monocycle après l’école. Conjugue le verbe qui va avec Einrad.', sentence: 'Nach der Schule ___ du Einrad.', gaps: [
          { answer: 'fährst', hint: 'Avec du, le a de fahren prend un tréma et la terminaison est -st.' },
        ] },
        { cue: 'Au camp, vous faites du snowboard. Écris le groupe nom + infinitif.', sentence: 'Im Lager können wir ___.', gaps: [
          { answer: 'Snowboard fahren', hint: 'Après können, garde fahren à l’infinitif. Le nom de la planche précède le verbe.' },
        ] },
        { cue: 'Les jeunes font de l’escalade dehors. Écris la forme conjuguée du verbe, en un mot.', sentence: 'Im Sommer ___ die Jugendlichen draussen am Fels.', gaps: [
          { answer: 'klettern', hint: 'Le verbe signifie grimper. Avec die Jugendlichen, la forme finit en -n.' },
        ] },
        { cue: 'Pendant les vacances, Anouk fait de la voile. Écris le verbe, sans nom de sport.', sentence: 'Anouk ___ in den Ferien auf dem See.', gaps: [
          { answer: 'segelt', hint: 'Pars de segeln et ajoute la terminaison de er/sie.' },
        ] },
        { cue: 'Dans un match d’unihockey, plusieurs personnes jouent dans la même équipe. Écris « en équipe ».', sentence: 'Unihockey spielt man ___.', gaps: [
          { answer: 'im Team', hint: 'Le mot Team s’emploie ici avec in + dem.', variants: ['in einem Team', 'in einer Mannschaft', 'in der Mannschaft'] },
        ] },
        { cue: 'Le monocycle peut se pratiquer seul. Complète avec un seul mot.', sentence: 'Einrad kann man auch ___ fahren.', gaps: [
          { answer: 'allein', hint: 'Traduis « seul », au sens de sans partenaire.', variants: ['alleine'] },
        ] },
        { cue: 'Il faut de la musique pour répéter la chorégraphie. Donne le mot allemand.', sentence: 'Zum Ballett braucht man ___. Ohne Rhythmus ist es schwer.', gaps: [
          { answer: 'Musik', hint: 'Cherche le nom qui ressemble au français et à l’anglais. Il s’utilise ici sans article.' },
        ] },
        { cue: 'Le parcours comporte une montée. Traduis « fatigant » pour donner ton avis.', sentence: 'Der Weg geht lange bergauf. Ich finde das Training ___.', gaps: [
          { answer: 'anstrengend', hint: 'Le mot indique que l’effort te fatigue.' },
        ] },
        { cue: 'Tino va essayer le hockey sur glace pour la première fois. Complète avec le participe de ausprobieren.', sentence: 'Tino hat Eishockey noch nie ___.', gaps: [
          { answer: 'ausprobiert', hint: 'Le préfixe aus- reste devant probiert. Le verbe en -ieren n’ajoute pas ge-.' },
        ] },
        { cue: 'En juillet, la classe fait du vélo dehors. Réponds à Wo? avec le contraire de drinnen.', sentence: 'Im Juli kann die Klasse ___ Velo fahren.', gaps: [
          { answer: 'draussen', hint: 'Cherche le mot « dehors ». Il ne prend pas de préposition.', variants: ['im Freien'] },
        ] },
      ],
    },
  },
  {
    id: 'sportquiz',
    menuLabel: 'Équipement',
    titleDe: 'Mein Sport als Rätsel',
    titleFr: 'Deviner le sport à partir de ses indices',
    image: `${illustrations}/sportquiz.webp`,
    kursbuch: 'ex. 2 p. 18',
    arbeitsbuch: 'ex. 2 p. 15 et ex. 4 p. 22 (bilan)',
    objective: 'Tu relies les indices sur le lieu, le matériel et les joueurs pour reconnaître une discipline.',
    rule: {
      title: 'Vérifier un mot connu grâce aux indices',
      explanation: 'Un nom comme Volleyball ou Badminton peut te venir de l’anglais. Vérifie ta piste avec deux détails du texte. Un filet aide, mais la plage et le sable font pencher vers le beach-volley.',
      examples: [
        { rows: [
          { label: 'Wo?', cells: ['am Strand, auf Sand'] },
          { label: 'Was?', cells: ['ein Ball, ein Netz'] },
          { label: 'Wie viele?', cells: ['in zwei Teams'] },
          { label: 'Sportart', cells: ['Beachvolleyball'] },
        ], note: 'Les indices du lieu et du matériel se complètent.' },
      ],
    },
    exercise: {
      title: 'Vier Taschen, vier Sportarten',
      instruction: 'Relie chaque description à l’équipement, puis complète.',
      supportImage: {
        src: `${illustrations}/sportquiz-planche.webp`,
        alt: 'A, en haut à gauche, une raquette de ping-pong, une petite balle et un filet. B, en haut à droite, un snowboard et un casque. C, en bas à gauche, des chaussures de course et un chronomètre. D, en bas à droite, des patins à glace et un palet.',
        caption: 'De gauche à droite, A et B en haut, C et D en bas.',
        width: 960,
        height: 640,
      },
      context: [
        { label: 'Elif', text: 'Im Winter fahre ich draussen. Auf dem Schnee stehe ich mit beiden Füssen auf demselben Brett.' },
        { label: 'Noé', text: 'Ich laufe beim Training vier Runden. Nach jeder Runde kontrolliere ich die Zeit.' },
        { label: 'Lina', text: 'Ich spiele auf dem Eis in einer Mannschaft. Bei uns muss der Puck ins Tor.' },
        { label: 'Eren', text: 'Ich spiele meistens zu zweit. Der kleine Ball fliegt über ein Netz und muss auf dem Tisch landen.' },
      ],
      items: [
        { cue: 'Quel sport Elif pratique-t-elle ? Écris le nom de l’objet sur lequel elle se tient.', sentence: 'Elif fährt ___.', gaps: [
          { answer: 'Snowboard', hint: 'Elif a les deux pieds sur une seule planche. Le nom du sport est aussi le nom de l’objet.' },
        ] },
        { cue: 'Quel objet visible avec la planche protège la tête ? Ajoute einen, eine ou ein.', sentence: 'Für ihren Sport braucht Elif auch ___.', gaps: [
          { answer: 'einen Helm', hint: 'Le casque est à côté de la planche. Après braucht, mets le nom masculin à l’accusatif.', variants: ['einen Schutzhelm'] },
        ] },
        { cue: 'Avec quel objet Noé mesure-t-il le temps ? Ajoute einen, eine ou ein.', sentence: 'Für die Runden braucht Noé ___.', gaps: [
          { answer: 'eine Stoppuhr', hint: 'Regarde l’objet qui a un cadran dans la case C. Le nom allemand est féminin.' },
        ] },
        { cue: 'Que porte Noé aux pieds ? Écris le mot du chapitre pour les chaussures de sport.', sentence: 'Auf der Bahn trägt Noé ___.', gaps: [
          { answer: 'Turnschuhe', hint: 'Dans le chapitre, Turn- est le début du nom pluriel des chaussures de sport.', variants: ['Laufschuhe', 'Sportschuhe'] },
        ] },
        { cue: 'Le palet et l’équipe donnent deux indices. Quel sport Lina pratique-t-elle ?', sentence: 'Lina spielt ___.', gaps: [
          { answer: 'Eishockey', hint: 'C’est le hockey qui se joue sur la glace.' },
        ] },
        { cue: 'Quel équipement de la case D permet à Lina de se déplacer sur la glace ? Écris le nom au pluriel.', sentence: 'Lina trägt auf dem Eis ___.', gaps: [
          { answer: 'Schlittschuhe', hint: 'Les chaussures ont des lames. Le nom allemand se termine par -schuhe.', variants: ['Eislaufschuhe'] },
        ] },
        { cue: 'Quel sport Eren décrit-il ? Le filet et le mot Tisch donnent les indices.', sentence: 'Eren spielt ___.', gaps: [
          { answer: 'Tischtennis', hint: 'Le mot Tennis est connu. En allemand, on ajoute le nom du meuble devant.' },
        ] },
        { cue: 'Avec quel objet Eren frappe-t-il la balle ? Ajoute einen, eine ou ein.', sentence: 'Eren braucht dafür ___.', gaps: [
          { answer: 'einen Schläger', hint: 'L’objet à manche est dans la case A. Der Schläger prend einen après braucht.', variants: ['einen Tischtennisschläger', 'eine Tischtenniskelle'] },
        ] },
        { cue: 'Eren dit combien de personnes jouent d’habitude. Écris l’expression qui indique qu’ils sont deux.', sentence: 'Eren spielt meistens ___.', gaps: [
          { answer: 'zu zweit', hint: 'Pour dire « à deux », utilise zu suivi du mot de la famille de zwei.' },
        ] },
        { cue: 'Sur quelle surface Lina joue-t-elle ? Reprends le groupe de mots du début de sa description.', sentence: 'Linas Mannschaft spielt ___.', gaps: [
          { answer: 'auf dem Eis', hint: 'Lina indique le lieu juste après Ich spiele.' },
        ] },
        { cue: 'Trouve le mot qui indique qu’Elif est à l’extérieur. Écris le contraire de drinnen.', sentence: 'Im Winter fährt Elif ___.', gaps: [
          { answer: 'draussen', hint: 'Ce mot termine la première phrase d’Elif.' },
        ] },
        { cue: 'Dans la case A, la petite balle passe au-dessus de quel objet ? Ajoute das.', sentence: 'Der Ball fliegt über ___.', gaps: [
          { answer: 'das Netz', hint: 'C’est l’objet tendu entre deux poteaux.', variants: ['das Tischtennisnetz'] },
        ] },
      ],
    },
  },
  {
    id: 'interview',
    menuLabel: 'Interview',
    titleDe: 'Ein Sportinterview',
    titleFr: 'Répondre à des questions sur un sport',
    image: `${illustrations}/interview.webp`,
    kursbuch: 'ex. 3–4 p. 19',
    arbeitsbuch: 'ex. 3 p. 16 et ex. 4–6 p. 17',
    objective: 'Tu repères ce que demande chaque question et tu reconstruis des réponses sur un entraînement.',
    rule: {
      title: 'Un type de réponse par question',
      explanation: 'Repère d’abord le mot interrogatif. Wo? demande un lieu. Wie oft? demande la fréquence, tandis que Was braucht man? demande le matériel. Avec Warum?, donne une raison en plaçant le verbe conjugué à la fin après weil.',
      examples: [
        { label: 'Lieu et fréquence', rows: [
          { label: 'Wo?', cells: ['Wir trainieren', { text: 'in der Halle.', label: 'lieu', tone: 'dative' }] },
          { label: 'Wie oft?', cells: ['Wir trainieren', { text: 'dreimal pro Woche.', label: 'fréquence', tone: 'time' }] },
        ], note: 'Jeden Montag veut dire « chaque lundi ». Zwei Stunden indique une durée.' },
        { label: 'Matériel', rows: [
          { label: 'Was braucht man?', cells: ['Zum Laufen braucht man', { text: 'eine Stoppuhr.', label: 'accusatif', tone: 'accusative' }] },
          { label: 'Masculin', cells: [{ text: 'einen Ball', label: 'der Ball', tone: 'accusative' }] },
          { label: 'Féminin et neutre', cells: [{ text: 'eine Brille', label: 'die Brille', tone: 'accusative' }, { text: 'ein Trikot', label: 'das Trikot', tone: 'accusative' }] },
        ] },
        { label: 'Raison', rows: [
          { label: 'Warum?', cells: ['Ich klettere gern,', { text: 'weil ich das gut', label: 'raison' }, { text: 'kann.', label: 'verbe conjugué', tone: 'verb' }] },
          { label: 'Pourquoi en groupe ?', cells: ['Klettern gefällt mir,', { text: 'weil ich mit Freunden trainieren', label: 'raison' }, { text: 'kann.', label: 'verbe conjugué', tone: 'verb' }] },
        ] },
      ],
      links: [
        { label: 'Les phrases avec weil', href: '/theorie/syntaxe/weil/' },
        { label: 'L’accusatif', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
      ],
    },
    exercise: {
      title: 'Was steht im Interview?',
      instruction: 'À partir des notes, complète la question ou la réponse.',
      items: [
        { cue: 'Le journaliste veut savoir où l’équipe s’entraîne. Écris le mot interrogatif.', sentence: '___ trainiert ihr?', gaps: [
          { answer: 'Wo', hint: 'Cherche le mot interrogatif de lieu, sans déplacement.' },
        ] },
        { cue: 'Notes de Lio → entraînement dans la salle de sport de l’école. Écris le lieu avec l’article.', sentence: 'Wir trainieren ___.', gaps: [
          { answer: 'in der Turnhalle', hint: 'Turnhalle est féminin. Pour indiquer où on est, utilise in der.', variants: ['in der Halle', 'in der Sporthalle'] },
        ] },
        { cue: 'Le journaliste demande la fréquence, pas la durée. Écris les deux mots interrogatifs.', sentence: '___ trainiert ihr in der Woche?', gaps: [
          { answer: 'Wie oft', hint: 'Demande « à quelle fréquence ? », plutôt que « combien de temps ? ».' },
        ] },
        { cue: 'Lio s’entraîne le mardi et le vendredi. Donne la fréquence en toutes lettres.', sentence: 'Ich trainiere ___.', gaps: [
          { answer: 'zweimal pro Woche', hint: 'Compte les séances sur une semaine. Utilise zweimal puis « par semaine ».', variants: ['zweimal in der Woche', 'zwei Mal pro Woche', 'zwei Mal in der Woche', 'zweimal die Woche'] },
        ] },
        { cue: 'Le journaliste s’adresse à un seul élève et demande le matériel. Conjugue brauchen avec du.', sentence: 'Was ___ du fürs Training?', gaps: [
          { answer: 'brauchst', hint: 'Au présent, le verbe régulier prend -st avec du.' },
        ] },
        { cue: 'Notes de Lio → un maillot est obligatoire. Écris le nom allemand avec l’article indéfini.', sentence: 'Für das Spiel brauche ich ___.', gaps: [
          { answer: 'ein Trikot', hint: 'Trikot est neutre. À l’accusatif, ein garde la même forme.', variants: ['ein Sporttrikot'] },
        ] },
        { cue: 'Dans le carnet de Noa → je patine sur la glace tous les samedis. Donne la fréquence avec jeden.', sentence: 'Ich gehe ___ eislaufen.', gaps: [
          { answer: 'jeden Samstag', hint: 'Après jeden, écris le nom du jour avec une majuscule.' },
        ] },
        { cue: 'Noa a besoin d’un casque. Écris l’article indéfini et le nom.', sentence: 'Zum Eislaufen brauche ich ___.', gaps: [
          { answer: 'einen Helm', hint: 'Helm est masculin et complément de brauche.', variants: ['einen Schutzhelm'] },
        ] },
        { cue: 'Nour joue au beach-volley. Écris « sur le sable » dans l’expression à deux mots du chapitre.', sentence: 'Wir spielen ___.', gaps: [
          { answer: 'auf Sand', hint: 'Dans l’expression du chapitre, Sand s’emploie sans article.', variants: ['im Sand'] },
        ] },
        { cue: 'Le journaliste demande la raison du choix de Lio. Écris le mot interrogatif.', sentence: '___ magst du Unihockey?', gaps: [
          { answer: 'Warum', hint: 'On attend une raison, souvent donnée avec weil.', variants: ['Wieso', 'Weshalb'] },
        ] },
        { cue: 'Lio peut jouer avec des amis. Remets les deux verbes dans l’ordre après weil (können, spielen).', sentence: 'Ich mag Unihockey, weil ich mit Freunden ___.', gaps: [
          { answer: 'spielen kann', hint: 'L’infinitif spielen précède le verbe kann, qui se conjugue avec ich.' },
        ] },
        { cue: 'Noa aime patiner parce que c’est amusant. Forme la fin de la raison avec le nom Spass et le verbe machen.', sentence: 'Ich gehe gern eislaufen, weil das ___.', gaps: [
          { answer: 'Spass macht', hint: 'Le verbe conjugué de la raison vient en dernier. Après das, utilise macht.' },
        ] },
      ],
    },
  },
  {
    id: 'statistik',
    menuLabel: 'Classements',
    titleDe: 'Sport, warum eigentlich?',
    titleFr: 'Lire un classement et donner des raisons',
    image: `${illustrations}/statistik.webp`,
    kursbuch: 'ex. 5–6 p. 20',
    arbeitsbuch: 'ex. 7–9 p. 18',
    objective: 'Tu utilises les nombres ordinaux pour lire des rangs et des dates, puis tu expliques ce qui motive ou freine une personne.',
    rule: {
      title: 'Dire un rang, une date et une raison',
      explanation: 'Le point dans 3. indique « troisième ». Dans auf dem … Platz et am … Juni, l’ordinal finit par -en. Apprends d’abord ersten, zweiten et dritten.',
      steps: [
        { label: 'Pour le sondage.', text: 'Compare le nombre de voix de la même catégorie. Le motif le plus cité est auf dem ersten Platz.' },
        { label: 'Pour la date.', text: 'Les formes régulières prennent -ten jusqu’à 19 et -sten à partir de 20. Pour 7 et 8, retiens siebten et achten.' },
      ],
      examples: [
        { label: 'Rang', rows: [
          { label: '2. Platz', cells: [{ text: 'auf dem zweiten Platz', label: 'rang', tone: 'dative' }] },
          { label: 'Dernière place', cells: [{ text: 'auf dem letzten Platz', label: 'rang', tone: 'dative' }] },
        ] },
        { label: 'Date', rows: [
          { label: '3. Mai', cells: [{ text: 'am dritten Mai', label: 'date', tone: 'time' }] },
          { label: '21. Mai', cells: [{ text: 'am einundzwanzigsten Mai', label: 'date', tone: 'time' }] },
        ] },
        { label: 'Motivation', rows: [
          { label: 'Pour', cells: ['Ich mache Sport, weil', { text: 'ich fit bleiben', label: 'raison' }, { text: 'will.', label: 'verbe conjugué', tone: 'verb' }] },
          { label: 'Frein', cells: ['Ich mache keinen Sport, weil', { text: 'ich keine Zeit', label: 'raison' }, { text: 'habe.', label: 'verbe conjugué', tone: 'verb' }] },
        ] },
      ],
      links: [
        { label: 'Les dates et les rangs', href: '/theorie/grammaire/dates-et-rangs/' },
        { label: 'Les phrases avec weil', href: '/theorie/syntaxe/weil/' },
      ],
    },
    exercise: {
      title: 'Die Stimmen der Klasse',
      instruction: 'Lis les résultats du sondage et les dates, puis complète en toutes lettres.',
      context: [
        { label: 'Klassenumfrage', text: 'Sehr wichtig: Freunde treffen (14 Stimmen), fit bleiben (19), Spass haben (22), gewinnen (7), abschalten (11).' },
        { label: 'Sportwoche', text: 'Unihockeyturnier: 3. Juni. Lauf: 25. Juni. Training für den Lauf: 12. Juni.' },
      ],
      items: [
        { cue: 'Quel motif arrive au premier rang ? Reprends l’expression en deux mots.', sentence: 'Auf dem ersten Platz steht «___».', gaps: [
          { answer: 'Spass haben', hint: 'Sur la ligne du sondage, cherche le motif avec le plus de voix.' },
        ] },
        { cue: 'Quel rang occupe le motif fit bleiben ? Écris l’ordinal qui suit dem.', sentence: 'Fit bleiben ist auf dem ___ Platz.', gaps: [
          { answer: 'zweiten', hint: '19 voix donnent la deuxième place. Après dem, la forme finit par -en.' },
        ] },
        { cue: 'Le motif Freunde treffen est derrière les deux motifs les plus cités. Quel est son rang ?', sentence: 'Freunde treffen steht auf dem ___ Platz.', gaps: [
          { answer: 'dritten', hint: 'C’est le troisième rang. 3 se dit drei, mais 3. commence par dritt-.' },
        ] },
        { cue: 'Quel motif occupe la quatrième place ? Écris le verbe allemand à l’infinitif.', sentence: 'Auf dem vierten Platz steht «___».', gaps: [
          { answer: 'abschalten', hint: 'Trie les voix dans l’ordre décroissant. Le quatrième motif a 11 voix.' },
        ] },
        { cue: 'Combien de voix a le dernier motif ? Écris le nombre en un mot.', sentence: 'Gewinnen bekommt nur ___ Stimmen.', gaps: [
          { answer: 'sieben', hint: 'Repère le chiffre à côté de gewinnen. C’est une quantité, comme dans sieben Spieler.' },
        ] },
        { cue: 'Sans préciser le numéro du rang, écris « à la dernière place » en complétant l’expression.', sentence: 'Gewinnen ist auf dem ___ Platz.', gaps: [
          { answer: 'letzten', hint: 'Pour « à la dernière place », le mot commence par letzt-.' },
        ] },
        { cue: 'Écris en lettres le jour du tournoi d’unihockey.', sentence: 'Das Unihockeyturnier ist am ___ Juni.', gaps: [
          { answer: 'dritten', hint: 'Le calendrier donne le 3 juin. 3. se construit avec dritt- et -en.' },
        ] },
        { cue: 'Écris le jour de l’entraînement pour la course.', sentence: 'Wir trainieren für den Lauf am ___ Juni.', gaps: [
          { answer: 'zwölften', hint: 'On est le 12 juin. Prends zwölf et ajoute -ten.' },
        ] },
        { cue: 'Écris le jour de la course. Fais attention à la terminaison après 20.', sentence: 'Der Lauf ist am ___ Juni.', gaps: [
          { answer: 'fünfundzwanzigsten', hint: '25 se dit fünfundzwanzig. Pour la date, ajoute -sten.' },
        ] },
        { cue: 'Mila retrouve ses amis quand elle fait du sport. Écris la raison avec Freunde, treffen et ich.', sentence: 'Mila sagt: «Ich mache Sport, weil ___.»', gaps: [
          { answer: 'ich Freunde treffe', hint: 'Après weil, place ich avant le complément Freunde. Le verbe est en dernière position.', variants: ['ich meine Freunde treffe'] },
        ] },
        { cue: 'Tariq manque de temps à cause de l’école. Écris « je n’ai pas le temps » après weil.', sentence: 'Tariq sagt: «Ich mache keinen Sport, weil ___.»', gaps: [
          { answer: 'ich keine Zeit habe', hint: 'Pour dire « pas le temps », prends keine Zeit. Le verbe de la raison va à la fin.' },
        ] },
        { cue: 'L’entraînement de volley coûte trop cher pour Pina. Complète l’explication avec teuer et sein.', sentence: 'Pina trainiert nicht im Verein, weil das Training ___.', gaps: [
          { answer: 'zu teuer ist', hint: '« Trop » se dit zu devant l’adjectif. Termine avec le verbe conjugué.' },
        ] },
      ],
    },
  },
  {
    id: 'sporttypen',
    menuLabel: 'Profils',
    titleDe: 'Welcher Sporttyp bist du?',
    titleFr: 'Relier des habitudes à un conseil',
    image: `${illustrations}/sporttypen.webp`,
    kursbuch: 'ex. 7 p. 21',
    arbeitsbuch: 'ex. 10–11 p. 19',
    objective: 'Tu repères les habitudes, les goûts et les obstacles d’une personne pour comprendre le conseil qui lui correspond.',
    rule: {
      title: 'Chercher ce qui aide la personne à se lancer',
      explanation: 'Dans un profil, repère les mots qui disent à quelle fréquence la personne bouge, ce qu’elle aime et ce qui la freine. Le bon conseil répond à ce frein en s’appuyant sur un goût ou un moment disponible.',
      examples: [
        { label: 'Fréquence', rows: [
          { label: 'Seulement', cells: [{ text: 'Sport mache ich nur in der Schule.', label: '« seulement »' }] },
          { label: 'Parfois', cells: [{ text: 'Am Samstag gehe ich manchmal spazieren.', label: '« parfois »' }] },
          { label: 'Régulièrement', cells: [{ text: 'Ich trainiere jeden Dienstag.', label: 'indice de fréquence' }] },
        ] },
        { label: 'Profil et conseil', rows: [
          { label: 'Habitude', cells: ['Ich laufe oft allein.'] },
          { label: 'Frein', cells: ['Allein macht es mir keinen Spass.'] },
          { label: 'Conseil', cells: ['Lauf mit einem Freund!'] },
        ], note: 'Le conseil garde la même activité et propose de la faire à deux.' },
      ],
    },
    exercise: {
      title: 'Was passt zu Nina, Luan und Salma?',
      instruction: 'Repère l’indice dans chaque profil et complète les conseils.',
      context: [
        { label: 'Nina', text: 'Sport mache ich nur in der Schule. Aber ich höre jeden Tag Musik! Am Montag bin ich nach der Schule frei.' },
        { label: 'Luan', text: 'Ich jogge am Mittwoch und am Samstag. Manchmal bleibe ich zu Hause, weil ich nicht gern allein laufe. Meine Schwester hat am Samstag Zeit.' },
        { label: 'Salma', text: 'Ich spiele jede Woche Tischtennis. Immer nur Tischtennis ist langweilig. Ich möchte auch neue Sportarten ausprobieren und draussen Sport machen.' },
        { label: 'Drei Ideen', text: 'Mit Musik trainieren · zu zweit laufen · verschiedene Sportarten ausprobieren.' },
      ],
      items: [
        { cue: 'Quel mot du profil précise que Nina fait du sport uniquement à l’école ?', sentence: 'Nina macht ___ in der Schule Sport.', gaps: [
          { answer: 'nur', hint: 'Nina n’en fait pas ailleurs. Le mot commence par n.' },
        ] },
        { cue: 'À quelle fréquence Nina écoute-t-elle de la musique ? Écris deux mots.', sentence: 'Nina hört ___ Musik.', gaps: [
          { answer: 'jeden Tag', hint: 'Son profil dit qu’elle en écoute « chaque jour ».' },
        ] },
        { cue: 'Que pourrait combiner Nina avec son entraînement ? Complète avec mit et son centre d’intérêt.', sentence: 'Nina kann ___ trainieren.', gaps: [
          { answer: 'mit Musik', hint: 'Repère l’activité qu’elle aime déjà, même en dehors du sport.' },
        ] },
        { cue: 'Quand Nina a-t-elle du temps libre ? Donne le jour avec am.', sentence: '___ kann Nina nach der Schule trainieren.', gaps: [
          { answer: 'Am Montag', hint: 'Le dernier indice du profil donne le jour.' },
        ] },
        { cue: 'Quel mot montre que Luan ne reste pas systématiquement chez lui ?', sentence: 'Luan bleibt ___ zu Hause.', gaps: [
          { answer: 'manchmal', hint: 'Cherche l’équivalent de « parfois », écrit au début d’une phrase.' },
        ] },
        { cue: 'Écris la raison pour laquelle Luan reste parfois à la maison. Il n’aime pas courir seul.', sentence: 'Luan bleibt zu Hause, weil er nicht gern ___.', gaps: [
          { answer: 'allein läuft', hint: 'Reprends les deux derniers mots de sa raison, avec läuft pour er.', variants: ['alleine läuft', 'allein joggt', 'alleine joggt'] },
        ] },
        { cue: 'Luan et sa sœur s’entraînent ensemble. Traduis « à deux ».', sentence: 'Am Samstag können Luan und seine Schwester ___ laufen.', gaps: [
          { answer: 'zu zweit', hint: 'Les deux peuvent courir le samedi. Reprends l’expression pour un groupe de deux.' },
        ] },
        { cue: 'À quelle fréquence Salma joue-t-elle au ping-pong ? Reprends son expression de deux mots.', sentence: 'Salma spielt ___ Tischtennis.', gaps: [
          { answer: 'jede Woche', hint: 'Son profil indique une activité qui se répète toutes les semaines.' },
        ] },
        { cue: 'Quel mot du profil dit pourquoi Salma veut varier les sports ?', sentence: 'Nur Tischtennis findet Salma ___.', gaps: [
          { answer: 'langweilig', hint: 'Elle trouve que faire toujours la même chose est ennuyeux.' },
        ] },
        { cue: 'Quel infinitif signifie « essayer » dans le profil de Salma ?', sentence: 'Salma möchte verschiedene Sportarten ___.', gaps: [
          { answer: 'ausprobieren', hint: 'Ce verbe commence par aus-. Après möchte, on écrit l’infinitif à la fin.', variants: ['probieren', 'testen'] },
        ] },
        { cue: 'Salma veut pratiquer aussi dehors. Transforme l’indice en proposition.', sentence: 'Du kannst im Sommer ___ Volleyball spielen.', gaps: [
          { answer: 'draussen', hint: 'Utilise l’adverbe de lieu opposé à drinnen.', variants: ['im Freien'] },
        ] },
        { cue: 'Rassemble les indices donnés au début. Complète chaque partie de la phrase par un prénom.', sentence: '___ hört jeden Tag Musik und ___ möchte neue Sportarten ausprobieren.', gaps: [
          { answer: 'Nina', hint: 'Trouve celle dont le profil parle de musique tous les jours.' },
          { answer: 'Salma', hint: 'Trouve celle qui s’ennuie et veut explorer de nouvelles activités.' },
        ] },
      ],
    },
  },
  {
    id: 'vergleichen',
    menuLabel: 'Comparaisons',
    titleDe: 'Grösser, schneller, besser',
    titleFr: 'Comparer des résultats sportifs',
    image: `${illustrations}/vergleichen.webp`,
    kursbuch: 'ex. 8 p. 22 et ex. 9–10 p. 23',
    arbeitsbuch: 'ex. 12–13 p. 20 et ex. 15 p. 21',
    objective: 'Tu lis des mesures et tu choisis la forme qui exprime une égalité, un écart ou le meilleur résultat.',
    rule: {
      title: 'Comparer une égalité, un écart et un record',
      explanation: 'Pour dire « aussi … que », garde la forme de base entre so et wie. Pour dire « plus … que », ajoute généralement -er et introduis la comparaison avec als. Pour dire « le plus vite », on prend am et la forme en -sten. Certaines formes sont à retenir, comme höher et am höchsten.',
      examples: [
        { label: 'Même résultat', rows: [
          { label: 'Aussi vite que', cells: ['Ina läuft', { text: 'so schnell wie', label: 'égalité' }, 'Tom.'] },
          { label: 'Moins vite que', cells: ['Tom läuft', { text: 'nicht so schnell wie', label: 'égalité niée' }, 'Pia.'] },
        ], note: 'Si la première personne a un résultat inférieur, tu peux dire « pas aussi … que » avec nicht so … wie.' },
        { label: 'Deux résultats', rows: [
          { label: 'Plus vite que', cells: ['Pia läuft', { text: 'schneller als', label: 'écart' }, 'Ina.'] },
          { label: 'Formes à retenir', cells: [{ text: 'gross → grösser', label: 'avec tréma' }, { text: 'hoch → höher', label: 'forme particulière' }] },
        ], note: '« Plus vite » s’écrit en un mot, schneller.' },
        { label: 'Tout le groupe', rows: [
          { label: 'Le plus vite', cells: ['Pia läuft', { text: 'am schnellsten', label: 'superlatif' }] },
          { label: 'Le plus haut', cells: [{ text: 'hoch → am höchsten', label: 'superlatif' }] },
        ], note: 'Sur la même distance, le temps le plus court donne la vitesse la plus élevée. Dans am weitesten, le e facilite la prononciation.' },
      ],
      links: [
        { label: 'Le comparatif', href: '/theorie/grammaire/le-comparatif/' },
        { label: 'Le superlatif', href: '/theorie/grammaire/le-superlatif/' },
      ],
    },
    exercise: {
      title: 'Wer springt höher? Wer läuft am schnellsten?',
      instruction: 'Lis les résultats, puis complète chaque comparaison.',
      context: [
        { label: '60-Meter-Lauf', text: 'Lea 13 s · Luca 14 s · Mina 13 s · Sami 12 s.' },
        { label: 'Hochsprung', text: 'Lea 1,25 m · Luca 1,35 m · Mina 1,20 m · Sami 1,25 m.' },
        { label: 'Weitsprung', text: 'Lea 3,20 m · Luca 3,10 m · Mina 3,45 m · Sami 3,20 m.' },
        { label: 'Bälle auf der Waage', text: 'Tischtennisball 3 g · Tennisball 58 g · Basketball 600 g.' },
      ],
      items: [
        { cue: 'Compare les temps de Lea et Luca. Écris « plus vite que ».', sentence: 'Lea läuft ___ Luca.', gaps: [
          { answer: 'schneller als', hint: 'Sur la même distance, 13 secondes, c’est plus vite que 14. Ajoute -er à schnell, puis le mot qui introduit la comparaison.' },
        ] },
        { cue: 'Mina et Lea terminent en même temps. Complète de chaque côté de schnell.', sentence: 'Mina läuft ___ schnell ___ Lea.', gaps: [
          { answer: 'so', hint: 'Le premier mot de la comparaison signifie ici « aussi ».' },
          { answer: 'wie', hint: 'Pour deux temps égaux, on finit l’expression avec wie.' },
        ] },
        { cue: 'Décris Luca par rapport à Sami. Pars de langsam.', sentence: 'Luca läuft ___ als Sami.', gaps: [
          { answer: 'langsamer', hint: 'Luca met deux secondes de plus. Ajoute la terminaison du comparatif à langsam.' },
        ] },
        { cue: 'Décris celui qui finit les 60 m en tête. Écris le superlatif de schnell avec am.', sentence: 'Sami läuft ___.', gaps: [
          { answer: 'am schnellsten', hint: 'Son temps est le plus court. Après am, ajoute -sten à schnell.' },
        ] },
        { cue: 'Compare la hauteur de saut de Lea et de Sami. Complète de chaque côté de hoch.', sentence: 'Lea springt ___ hoch ___ Sami.', gaps: [
          { answer: 'so', hint: 'Les deux hauteurs sont identiques. Utilise le premier mot de « aussi … que ».' },
          { answer: 'wie', hint: 'Après l’adjectif, l’égalité s’écrit avec wie.' },
        ] },
        { cue: 'Compare le saut en hauteur de Luca à celui de Mina. Écris « plus haut que ».', sentence: 'Luca springt ___ Mina.', gaps: [
          { answer: 'höher als', hint: 'Luca dépasse Mina de 15 cm. Le comparatif de hoch perd le c et prend ö.' },
        ] },
        { cue: 'Quel élève saute le plus haut ? Donne son prénom, puis le superlatif de hoch.', sentence: '___ springt ___.', gaps: [
          { answer: 'Luca', hint: 'Cherche la plus grande mesure sous Hochsprung.' },
          { answer: 'am höchsten', hint: 'Le groupe commence par am. La forme de hoch prend ö et finit par -sten.' },
        ] },
        { cue: 'Décris le saut en longueur de Lea. Écris « pas aussi loin que » avec wie.', sentence: 'Lea springt ___ Mina.', gaps: [
          { answer: 'nicht so weit wie', hint: 'Lea fait 3,20 m et Mina 3,45 m. Mets nicht devant so … wie.' },
        ] },
        { cue: 'Mina fait le meilleur saut en longueur. Écris « le plus loin ».', sentence: 'Mina springt ___.', gaps: [
          { answer: 'am weitesten', hint: 'Avec weit, il faut un e entre le t et -sten.' },
        ] },
        { cue: 'Compare le ballon de basket à la balle de tennis. Écris « plus lourd que ».', sentence: 'Der Basketball ist ___ der Tennisball.', gaps: [
          { answer: 'schwerer als', hint: 'Le plus lourd a la masse la plus élevée. Forme le comparatif de schwer.' },
        ] },
        { cue: 'Décris la balle la plus légère avec le superlatif de leicht.', sentence: 'Der Tischtennisball ist ___.', gaps: [
          { answer: 'am leichtesten', hint: 'Le suffixe est -esten pour leicht.' },
        ] },
        { cue: 'Le club rouge compte 42 membres, le bleu 35. Complète la comparaison avec gross.', sentence: 'Der rote Verein ist ___ als der blaue.', gaps: [
          { answer: 'grösser', hint: 'Le comparatif de gross se forme avec ö et la terminaison -er.' },
        ] },
      ],
    },
  },
  {
    id: 'rekorde',
    menuLabel: 'Records',
    titleDe: 'Absolute Spitze',
    titleFr: 'Raconter un résultat sportif',
    image: `${illustrations}/rekorde.webp`,
    kursbuch: 'ex. 11–12 p. 24',
    arbeitsbuch: 'ex. 14–16 p. 21',
    objective: 'Tu retrouves les faits d’un compte rendu sportif et utilises les formes irrégulières de gut, viel et gern.',
    rule: {
      title: 'Comparer un résultat, une quantité ou une préférence',
      explanation: 'Gut indique la qualité d’un résultat, viel la quantité et gern le plaisir de faire quelque chose. Ces trois mots ont des formes irrégulières. Pour dire « mieux que », « plus que » ou « je préfère … à … », utilise le comparatif avec als. Pour le superlatif, les trois formes commencent par am.',
      table: {
        caption: 'Trois séries à retenir',
        columns: ['Forme de base', 'Comparatif et superlatif'],
        rows: [
          ['gut', 'besser · am besten'],
          ['viel', 'mehr · am meisten'],
          ['gern', 'lieber · am liebsten'],
        ],
      },
      examples: [
        { rows: [
          { label: 'Qualité', cells: ['Nina spielt besser als Finn.'] },
          { label: 'Quantité', cells: ['Finn trainiert am meisten.'] },
          { label: 'Préférence', cells: ['Nina spielt am liebsten Badminton.'] },
        ], note: 'Mehr Training indique plus d’entraînement. Besser spielen indique un meilleur résultat.' },
      ],
      links: [
        { label: 'Le comparatif', href: '/theorie/grammaire/le-comparatif/' },
        { label: 'Le superlatif', href: '/theorie/grammaire/le-superlatif/' },
      ],
    },
    exercise: {
      title: 'Die Meldungen vom Sporttag',
      instruction: 'Complète les brèves en t’appuyant sur les résultats et les préférences.',
      context: [
        { label: 'Unihockeyfinale', text: 'Team Rot 5 : 3 Team Blau.' },
        { label: 'Training pro Woche', text: 'Juri 4 Stunden · Eda 3 Stunden · Miro 2 Stunden.' },
        { label: 'Zielwurf', text: 'Amir 9 von 10 Treffern · Ona 7 von 10 · Eva 5 von 10.' },
        { label: 'Lieblingssportarten', text: 'Eda: 1. Tischtennis, 2. Eislaufen, 3. Joggen. Miro: 1. Segeln, 2. Laufen, 3. Judo.' },
      ],
      items: [
        { cue: 'Quelle équipe a gagné la finale ? Complète avec sa couleur et le participe de gewinnen.', sentence: 'Team ___ hat das Finale ___.', gaps: [
          { answer: 'Rot', hint: 'Au score, 5 est supérieur à 3.' },
          { answer: 'gewonnen', hint: 'Le participe de gewinnen prend -o- et se termine en -en.' },
        ] },
        { cue: 'Que dit le compte rendu sur l’autre équipe ? Écris le participe de verlieren.', sentence: 'Team Blau hat das Finale ___.', gaps: [
          { answer: 'verloren', hint: 'Le participe de verlieren commence par ver-. Il n’a pas de ge-.' },
        ] },
        { cue: 'L’équipe rouge a marqué plus de buts. Donne le comparatif de viel devant Tore.', sentence: 'Team Rot hat ___ Tore geschossen als Team Blau.', gaps: [
          { answer: 'mehr', hint: 'Il s’agit du nombre de buts. Le comparatif de viel ne suit pas la règle habituelle.' },
        ] },
        { cue: 'Décris l’élève qui s’entraîne le plus. Écris son prénom et le superlatif de viel.', sentence: '___ trainiert von den dreien ___.', gaps: [
          { answer: 'Juri', hint: 'Compare les heures d’entraînement hebdomadaires.' },
          { answer: 'am meisten', hint: 'Après am, la forme de viel commence par mei-.' },
        ] },
        { cue: 'Eda s’entraîne-t-elle davantage que Miro ? Complète la comparaison.', sentence: 'Eda trainiert ___ Miro.', gaps: [
          { answer: 'mehr als', hint: 'Trois heures, c’est plus que deux. Après le comparatif de viel, ajoute le mot « que ».' },
        ] },
        { cue: 'Décris la précision d’Ona par rapport à Eva. Donne la forme de gut et le mot « que ».', sentence: 'Ona trifft ___ Eva.', gaps: [
          { answer: 'besser als', hint: 'Ona réussit plus de lancers qu’Eva. Pour « mieux que », pars de gut.' },
        ] },
        { cue: 'Qui réussit le mieux aux tirs de précision ? Écris son prénom et le superlatif de gut.', sentence: '___ trifft beim Zielwurf ___.', gaps: [
          { answer: 'Amir', hint: 'Repère le nombre de réussites le plus élevé.' },
          { answer: 'am besten', hint: 'Pour « le mieux », prends la forme irrégulière de gut.' },
        ] },
        { cue: 'Eva réussit moins bien qu’Ona. Complète avec le comparatif de schlecht.', sentence: 'Eva trifft ___ als Ona.', gaps: [
          { answer: 'schlechter', hint: 'Cinq réussites contre sept. Ajoute -er à schlecht.' },
        ] },
        { cue: 'Eda préfère le patinage au jogging. Donne le comparatif de gern.', sentence: 'Eda geht ___ eislaufen als joggen.', gaps: [
          { answer: 'lieber', hint: 'Le comparatif de gern commence par lie-.' },
        ] },
        { cue: 'Qu’est-ce que Miro préfère par-dessus tout ? Écris d’abord le superlatif de gern, puis le verbe de l’activité.', sentence: '___ ___ Miro.', gaps: [
          { answer: 'Am liebsten', hint: 'Pour dire « ce qu’il préfère », utilise le superlatif de gern avec am.' },
          { answer: 'segelt', hint: 'Son premier choix est Segeln. Mets segeln à la troisième personne du singulier.' },
        ] },
        { cue: 'Miro fait du judo, mais il préfère courir. Écris « préfère aller courir » avec gehen et le comparatif de gern.', sentence: 'Miro macht Judo, aber er ___.', gaps: [
          { answer: 'geht lieber laufen', hint: 'Conjugue gehen avec er. Place le comparatif de gern avant laufen.' },
        ] },
        { cue: 'Après la victoire, l’équipe rouge fête son résultat. Écris le nom « victoire ».', sentence: 'Nach dem ___ feiert Team Rot.', gaps: [
          { answer: 'Sieg', hint: 'Le nom masculin signifie « la victoire » et commence par S.' },
        ] },
      ],
    },
  },
  {
    id: 'praesentation',
    menuLabel: 'Présentation',
    titleDe: 'Wir stellen eine Sportart vor',
    titleFr: 'Assembler une présentation de sport',
    image: `${illustrations}/praesentation.webp`,
    kursbuch: 'ex. 13 p. 25 et bilan p. 26',
    arbeitsbuch: 'ex. 1 p. 22 (bilan)',
    objective: 'Tu reconstruis une présentation en annonçant le sport, en décrivant la pratique et en expliquant ce qui te plaît.',
    rule: {
      title: 'Annoncer le sport, préciser la pratique, donner un avis',
      explanation: 'Pour annoncer ton sujet avec vorstellen, mets stellen en deuxième position et vor à la fin. Ajoute une phrase pour dire comment on pratique le sport ou quel matériel il faut. Termine avec ce qui te plaît et donne une raison avec weil.',
      examples: [
        { label: 'Annoncer', rows: [
          { label: 'Verbe séparé', cells: ['Wir', { text: 'stellen', label: 'verbe conjugué', tone: 'verb' }, 'euch heute Unihockey', { text: 'vor.', label: 'particule séparée', tone: 'verb' }] },
          { label: 'Temps au début', cells: [{ text: 'Heute', label: 'repère de temps', tone: 'time' }, { text: 'stellen', label: 'verbe conjugué', tone: 'verb' }, 'wir euch Unihockey', { text: 'vor.', label: 'particule séparée', tone: 'verb' }] },
        ] },
        { label: 'Préciser', rows: [
          { label: 'Comment ?', cells: ['Unihockey spielt man', { text: 'im Team.', label: 'organisation' }] },
          { label: 'Avec quoi ?', cells: ['Für Unihockey braucht man', { text: 'einen Schläger.', label: 'matériel', tone: 'accusative' }] },
          { label: 'Où ?', cells: ['Wir spielen', { text: 'in der Turnhalle.', label: 'lieu', tone: 'dative' }] },
        ] },
        { label: 'Donner un avis', rows: [
          { label: 'Pourquoi ?', cells: ['Unihockey gefällt uns,', { text: 'weil man mit Freunden spielen', label: 'raison' }, { text: 'kann.', label: 'verbe conjugué', tone: 'verb' }] },
        ] },
      ],
      links: [
        { label: 'La place du verbe principal', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
        { label: 'Les phrases avec weil', href: '/theorie/syntaxe/weil/' },
      ],
    },
    exercise: {
      title: 'Zwei Infokarten für die Sportwoche',
      instruction: 'Transforme les notes des deux cartes en phrases en complétant les trous.',
      context: [
        { label: 'Karte Rot', text: 'Volleyball · Turnhalle · im Team · Ball + Netz · mit Freunden spielen.' },
        { label: 'Karte Blau', text: 'Snowboard · Skipiste · Winter · allein möglich · Helm · gern draussen sein.' },
      ],
      items: [
        { cue: 'La carte rouge ouvre la présentation. Sépare le verbe vorstellen.', sentence: 'Wir ___ euch heute Volleyball ___.', gaps: [
          { answer: 'stellen', hint: 'Conjugue la première partie du verbe avec wir.' },
          { answer: 'vor', hint: 'Place la particule du verbe à la fin de la phrase.' },
        ] },
        { cue: 'Où joue-t-on au volley d’après la carte rouge ? Écris le lieu complet.', sentence: 'Wir spielen ___.', gaps: [
          { answer: 'in der Turnhalle', hint: 'Le lieu est à l’intérieur. Turnhalle est féminin.', variants: ['in der Halle', 'in der Sporthalle'] },
        ] },
        { cue: 'Indique comment les joueurs s’organisent. Traduis « en équipe ».', sentence: 'Volleyball spielt man ___.', gaps: [
          { answer: 'im Team', hint: 'On joue dans une équipe. C’est une expression avec in.', variants: ['in einem Team', 'in einer Mannschaft', 'in der Mannschaft'] },
        ] },
        { cue: 'Complète avec le matériel de la carte rouge, d’abord le ballon, puis le filet. Ajoute les articles indéfinis.', sentence: 'Für Volleyball braucht man ___ und ___.', gaps: [
          { answer: 'einen Ball', hint: 'Ball est masculin. C’est un complément à l’accusatif.', variants: ['einen Volleyball'] },
          { answer: 'ein Netz', hint: 'Netz est neutre. À l’accusatif, l’article garde la forme ein.', variants: ['ein Volleyballnetz'] },
        ] },
        { cue: 'D’après la carte rouge, pourquoi le volley leur plaît-il ? Conjugue können après spielen.', sentence: 'Volleyball gefällt uns, weil wir mit Freunden ___.', gaps: [
          { answer: 'spielen können', hint: 'Après weil, l’infinitif précède le modal conjugué. Le sujet est wir.' },
        ] },
        { cue: 'La carte bleue commence par Heute. Place le verbe conjugué et le sujet dans le premier trou, puis la particule dans le deuxième.', sentence: 'Heute ___ euch Snowboardfahren ___.', gaps: [
          { answer: 'stellen wir', hint: 'Après Heute, place le verbe conjugué avant le sujet.' },
          { answer: 'vor', hint: 'La particule va à la fin de la phrase.' },
        ] },
        { cue: 'Écris le lieu de pratique de la carte bleue. Utilise le mot Skipiste avec préposition et article.', sentence: 'Wir fahren ___ Snowboard.', gaps: [
          { answer: 'auf der Skipiste', hint: 'Pour dire « sur la piste de ski » au sens de l’endroit où on pratique, on utilise auf der.' },
        ] },
        { cue: 'À quelle saison ? Complète avec la forme qui contient aussi la préposition.', sentence: '___ kann man Snowboard fahren.', gaps: [
          { answer: 'Im Winter', hint: 'Pour les saisons, on utilise in + dem, contractés en im.', variants: ['In der Wintersaison'] },
        ] },
        { cue: 'Dans ce sport, on peut pratiquer sans partenaire. Quel mot exprime cette idée ?', sentence: 'Man kann auch ___ Snowboard fahren.', gaps: [
          { answer: 'allein', hint: 'Cherche « seul », sans partenaire.', variants: ['alleine'] },
        ] },
        { cue: 'Il manque le matériel pour la tête. Ajoute le nom avec l’article indéfini.', sentence: 'Zum Snowboardfahren braucht man ___.', gaps: [
          { answer: 'einen Helm', hint: 'Helm est masculin. L’article prend -en à l’accusatif.', variants: ['einen Schutzhelm'] },
        ] },
        { cue: 'Ce qui plaît aux élèves, c’est d’être dehors. Complète la raison avec l’expression de la carte.', sentence: 'Snowboardfahren gefällt uns, weil wir gern ___.', gaps: [
          { answer: 'draussen sind', hint: 'Place le mot « dehors » avant la forme de sein pour wir.', variants: ['im Freien sind'] },
        ] },
        { cue: 'Tu changes de point de vue et parles seul. Écris le pronom de « ça me plaît », sans modifier le verbe.', sentence: 'Snowboardfahren gefällt ___, weil ich gern draussen bin.', gaps: [
          { answer: 'mir', hint: 'Dans Das gefällt mir, le pronom mir signifie « me » ou « à moi ».' },
        ] },
      ],
    },
  },
];
