import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/10h-k1';

export const chapterTenOnePractice: ChapterPart[] = [
  {
    id: 'souvenirs',
    menuLabel: 'Souvenirs',
    titleDe: 'Aus den Ferien mitgebracht',
    titleFr: 'Associer un souvenir à une activité',
    image: `${illustrations}/souvenirs.webp`,
    kursbuch: 'ex. 1 p. 7',
    arbeitsbuch: 'ex. 1–2 p. 7',
    objective: 'Tu te sers d’un objet pour faire une supposition, puis tu vérifies le lieu et l’activité dans les notes.',
    rule: {
      title: 'Partir d’un indice et vérifier son idée',
      explanation: 'Un objet donne une piste. Pour la vérifier, repère dans la note qui parle, où la personne était et ce qu’elle a fait. Avec Vielleicht, tu présentes une supposition. Après vérification, tu peux raconter le fait.',
      examples: [
        { rows: [
          { label: 'L’indice', cells: ['Eine Ansichtskarte mit Schnee.'] },
          { label: 'Je suppose', cells: ['Vielleicht war Jona in den Bergen.'] },
          { label: 'Je vérifie', cells: ['In den Ferien war Jona bei Freunden in Bern. Die Karte war ein Geschenk.'] },
          { label: 'Je retiens', cells: ['Wer? Jona · Wo? in Bern · Was? eine Karte bekommen'] },
        ], note: 'Une carte avec de la neige peut venir d’un autre endroit que celui du séjour.' },
      ],
      links: [{ label: 'La place du verbe conjugué', href: '/theorie/syntaxe/la-place-du-verbe-principal/' }],
    },
    exercise: {
      title: 'Wem gehört welches Souvenir?',
      instruction: 'Observe les quatre objets. Lis les notes et complète avec l’indice qui convient.',
      supportImage: {
        src: `${illustrations}/souvenirs-planche.webp`,
        alt: 'Objet A en haut à gauche, un coquillage. Objet B en haut à droite, un panier de champignons. Objet C en bas à gauche, des lunettes de natation. Objet D en bas à droite, un livre ouvert.',
        caption: 'De gauche à droite en haut, A et B. De gauche à droite en bas, C et D.',
        width: 960,
        height: 640,
      },
      context: [
        { label: 'Liv', text: 'Im Juli war ich auf einer Insel. Am Strand habe ich eine Muschel gefunden. Ich habe sie meiner Schwester mitgebracht.' },
        { label: 'Mischa', text: 'Ich war mit meiner Familie in den Bergen. Am Morgen sind wir gewandert. Am Nachmittag haben wir Pilze gesammelt.' },
        { label: 'Sam', text: 'Erst war ich zu Hause. Dann war ich jeden Morgen im Schwimmbad und bin dort eine Stunde geschwommen.' },
        { label: 'Eda', text: 'Ich war bei meiner Grossmutter. Ich habe viel gelesen. Das Buch habe ich am letzten Ferientag fertig gelesen.' },
      ],
      items: [
        { cue: 'Quel objet de la planche correspond à Liv ? Écris son nom avec l’article indéfini.', sentence: 'Liv hat ___ gefunden.', gaps: [
          { answer: 'eine Muschel', hint: 'Liv a trouvé au bord de l’eau l’objet en haut à gauche.' },
        ] },
        { cue: 'Où Liv était-elle en vacances ? Reprends le lieu en trois mots.', sentence: 'Im Juli war Liv ___.', gaps: [
          { answer: 'auf einer Insel', hint: 'La première phrase de Liv indique qu’elle était sur une île.' },
        ] },
        { cue: 'À qui destine-t-elle son souvenir ? Écris le nom de la personne après ihrer.', sentence: 'Liv hat die Muschel ihrer ___ mitgebracht.', gaps: [
          { answer: 'Schwester', hint: 'Cherche à qui Liv dit qu’elle a rapporté l’objet.' },
        ] },
        { cue: 'Quel verbe au parfait explique le panier en haut à droite ? Écris seulement le participe.', sentence: 'Mischa und seine Familie haben Pilze ___.', gaps: [
          { answer: 'gesammelt', hint: 'Dans sa note, Mischa fait cette activité l’après-midi.' },
        ] },
        { cue: 'Où Mischa était-il ? Complète comme dans sa note.', sentence: 'Mischa war ___.', gaps: [
          { answer: 'in den Bergen', hint: 'Repère le premier lieu du texte de Mischa.' },
        ] },
        { cue: 'Complète l’activité du matin au parfait. Le verbe est wandern.', sentence: 'Am Morgen ___ Mischa und seine Familie ___.', gaps: [
          { answer: 'sind', hint: 'Avec wandern dans ce récit de déplacement, utilise sein. Le sujet est au pluriel.' },
          { answer: 'gewandert', hint: 'Le participe régulier commence par ge- et finit par -t.' },
        ] },
        { cue: 'Les lunettes de natation donnent plusieurs pistes. Quel lieu la note de Sam confirme-t-elle ?', sentence: 'Sam war jeden Morgen ___.', gaps: [
          { answer: 'im Schwimmbad', hint: 'Cherche l’endroit où il était tous les matins.', variants: ['in dem Schwimmbad'] },
        ] },
        { cue: 'Combien de temps Sam nageait-il chaque matin ?', sentence: 'Sam ist jeden Morgen ___ geschwommen.', gaps: [
          { answer: 'eine Stunde', hint: 'Le temps est indiqué juste avant le participe.', variants: ['eine ganze Stunde', '1 Stunde'] },
        ] },
        { cue: 'À qui l’objet D peut-il appartenir ? Écris le prénom et le participe du verbe lesen.', sentence: '___ hat in den Ferien viel ___.', gaps: [
          { answer: 'Eda', hint: 'Qui parle de finir un livre ?' },
          { answer: 'gelesen', hint: 'Le participe de lesen garde le e du verbe.' },
        ] },
        { cue: 'Où Eda a-t-elle passé ses vacances ? Rapporte son lieu du point de vue d’une autre personne.', sentence: 'Eda war bei ___.', gaps: [
          { answer: 'ihrer Grossmutter', hint: 'Eda dit meiner. Pour parler de la grand-mère d’Eda, utilise ihr-.', variants: ['ihrer Oma'] },
        ] },
        { cue: 'Une élève n’a vu que les lunettes. Commence sa supposition par le mot du rappel.', sentence: '___ war Sam am Meer. Die Notiz sagt aber: im Schwimmbad.', gaps: [
          { answer: 'Vielleicht', hint: 'L’image seule ne permet pas d’être certain. Commence par « peut-être ».' },
        ] },
      ],
    },
  },
  {
    id: 'ferien',
    menuLabel: 'Vacances',
    titleDe: 'Wo warst du in den Ferien?',
    titleFr: 'Raconter où on était et ce qu’on a fait',
    image: `${illustrations}/ferien.webp`,
    kursbuch: 'ex. 2–3 p. 8',
    arbeitsbuch: 'ex. 3–4 p. 8 et ex. 1 p. 14 (bilan)',
    objective: 'Tu reconstruis un court récit de vacances en distinguant le lieu, le moment, le temps qu’il faisait et les activités.',
    rule: {
      title: 'Poser le cadre, puis raconter les activités',
      explanation: 'Avec war ou hatte, tu peux décrire le lieu, la météo ou l’impression du moment. Avec habe ou bin et un participe, tu racontes une activité. Si tu commences par un repère de temps, place le verbe conjugué juste après.',
      examples: [
        { label: 'Le lieu et le temps qu’il faisait', rows: [
          { label: 'Quand et où ?', cells: [
            { text: 'Im August', label: 'Moment', tone: 'time' },
            { text: 'war', label: 'Sein au passé', tone: 'verb' },
            'ich am Meer.',
          ] },
          { label: 'La météo', cells: ['Es', { text: 'war', label: 'Météo', tone: 'verb' }, 'windig. Dann hat es geregnet.'] },
          { label: 'Mon impression', cells: ['Ich', { text: 'hatte', label: 'Haben au passé', tone: 'verb' }, 'trotzdem viel Spass.'] },
        ] },
        { label: 'Les activités et leur ordre', rows: [
          { label: 'Une activité', cells: [
            { text: 'Zuerst', label: 'D’abord', tone: 'time' },
            { text: 'bin', label: 'Auxiliaire', tone: 'verb' },
            'ich',
            { text: 'geschwommen.', label: 'Participe', tone: 'verb' },
          ] },
          { label: 'Une autre activité', cells: [
            { text: 'Danach', label: 'Ensuite', tone: 'time' },
            { text: 'habe', label: 'Auxiliaire', tone: 'verb' },
            'ich ein Buch',
            { text: 'gelesen.', label: 'Participe', tone: 'verb' },
          ] },
        ], note: 'Le participe se place à la fin. Le chapitre reprend ich bin geschwommen et ich habe gelesen.' },
      ],
      links: [
        { label: 'Choisir haben ou sein au parfait', href: '/theorie/conjugaison/passe-compose/' },
        { label: 'Placer l’auxiliaire et le participe', href: '/theorie/syntaxe/les-phrases-au-passe-compose/' },
        { label: 'War et hatte au prétérit', href: '/theorie/conjugaison/preterit/' },
      ],
    },
    exercise: {
      title: 'Zwei Ferientagebücher',
      instruction: 'Transforme les notes en phrases de vacances. Garde le lieu, le moment et le bon verbe.',
      context: [
        { label: 'Ruben', text: '8.–12. Juli · am See mit zwei Freunden · zuerst windig, dann sonnig · am Morgen schwimmen · am Abend Karten spielen · viel Spass' },
        { label: 'Clara', text: 'im Februar · in den Bergen bei ihrer Tante · kalt, Schnee am ersten Tag · mit ihrer Schwester Schlitten fahren · danach einen Film sehen · wunderbar' },
      ],
      items: [
        { cue: 'Ruben indique la période de son séjour. Écris le groupe avec vom et bis zum.', sentence: 'Ich war ___ am See.', gaps: [
          { answer: 'vom 8. bis zum 12. Juli', hint: 'La note donne deux dates du même mois. Écris vom, le 8 avec un point, bis zum et le 12 avec un point.', variants: ['vom 8. Juli bis zum 12. Juli', 'vom 8. bis 12. Juli'] },
        ] },
        { cue: 'En racontant comme Ruben, complète avec le verbe au passé et le lieu indiqué.', sentence: 'Im Juli ___ ich mit zwei Freunden ___.', gaps: [
          { answer: 'war', hint: 'Tu racontes où tu étais. Utilise sein au prétérit avec ich.' },
          { answer: 'am See', hint: 'Reprends le lieu près de l’eau qui figure dans la note de Ruben.' },
        ] },
        { cue: 'Quel temps faisait-il au début, puis ensuite ? Utilise les adjectifs de la note.', sentence: 'Zuerst war es ___. Dann war es ___.', gaps: [
          { answer: 'windig', hint: 'Le vent soufflait au début du séjour.' },
          { answer: 'sonnig', hint: 'La note dit qu’il y avait du soleil ensuite.' },
        ] },
        { cue: 'Ruben a nagé le matin. Écris l’auxiliaire et le participe au parfait.', sentence: 'Am Morgen ___ ich ___.', gaps: [
          { answer: 'bin', hint: 'Le modèle du chapitre associe schwimmen à sein. Conjugue avec ich.' },
          { answer: 'geschwommen', hint: 'Le participe de schwimmen contient o.' },
        ] },
        { cue: 'Ruben parle de lui et de ses amis. Complète le parfait de Karten spielen.', sentence: 'Am Abend ___ wir Karten ___.', gaps: [
          { answer: 'haben', hint: 'Karten spielen se construit avec haben au pluriel.' },
          { answer: 'gespielt', hint: 'Le participe régulier de spielen finit en -t.' },
        ] },
        { cue: 'Ruben dit qu’il s’est bien amusé. Utilise haben au prétérit.', sentence: 'Ich ___ viel Spass.', gaps: [
          { answer: 'hatte', hint: 'Pour dire « j’ai eu beaucoup de plaisir », utilise hatte avec ich.' },
        ] },
        { cue: 'Complète le moment et le lieu des vacances de Clara.', sentence: '___ war Clara ___.', gaps: [
          { answer: 'Im Februar', hint: 'Reprends le mois indiqué dans la note.' },
          { answer: 'in den Bergen', hint: 'La note indique un séjour à la montagne.' },
        ] },
        { cue: 'Clara raconte son séjour chez sa tante. Écris le groupe avec bei du point de vue de Clara.', sentence: 'Ich war ___.', gaps: [
          { answer: 'bei meiner Tante', hint: 'Clara parle de sa propre tante. Avec bei, le possessif féminin est meiner.' },
        ] },
        { cue: 'Il a neigé le premier jour. Complète le verbe au parfait et le sujet dans cet ordre.', sentence: 'Am ersten Tag ___ geschneit.', gaps: [
          { answer: 'hat es', hint: 'Le moment vient en tête, suivi du verbe conjugué puis du sujet es.' },
        ] },
        { cue: 'Clara et sa sœur racontent leur sortie en luge. Choisis l’auxiliaire et le participe de fahren.', sentence: 'Wir ___ Schlitten ___.', gaps: [
          { answer: 'sind', hint: 'Schlitten fahren correspond à un déplacement. Conjugue sein avec wir.' },
          { answer: 'gefahren', hint: 'Le participe de fahren garde a et se termine en -en.' },
        ] },
        { cue: 'Après la luge, Clara a regardé un film. Utilise sehen au parfait.', sentence: 'Danach ___ Clara einen Film ___.', gaps: [
          { answer: 'hat', hint: 'Sehen est employé avec haben et Clara est à la troisième personne du singulier.' },
          { answer: 'gesehen', hint: 'Le participe irrégulier de sehen commence par ge-.' },
        ] },
        { cue: 'Raconte l’impression générale de Clara avec le mot exact de sa note.', sentence: 'Die Ferien waren ___.', gaps: [
          { answer: 'wunderbar', hint: 'Le dernier mot de la note de Clara signifie « merveilleux ».' },
        ] },
      ],
    },
  },
  {
    id: 'typisch',
    menuLabel: 'Régions',
    titleDe: 'Was passt zu welcher Region?',
    titleFr: 'Classer des indices et présenter une région',
    image: `${illustrations}/typisch.webp`,
    kursbuch: 'ex. 4–6 p. 9',
    arbeitsbuch: 'ex. 5–6 p. 9 et ex. 4 p. 14 (bilan)',
    objective: 'Tu relies des mots à un thème et tu utilises les formules qui présentent un plat, une fête ou une habitude.',
    rule: {
      title: 'Passer des mots-clés à une phrase précise',
      explanation: 'Classe d’abord les mots par thème, par exemple Essen, Feste ou Alltag. Utilise In … gibt es … pour signaler ce qu’on trouve et … ist in … bekannt pour présenter quelque chose de connu. Un lieu ou un exemple précis suffit.',
      examples: [
        { label: 'Classer les indices', rows: [
          { label: 'Essen · ce qu’on mange', cells: ['die Wurst · die Kartoffeln'] },
          { label: 'Feste · les événements', cells: ['der Karneval · der Weihnachtsmarkt'] },
          { label: 'Alltag · les habitudes', cells: ['den Müll trennen · Velo fahren'] },
        ] },
        { label: 'Présenter avec une phrase', rows: [
          { label: 'Signaler ce qu’on trouve', cells: [
            { text: 'In der Stadt', label: 'Lieu', tone: 'tail' },
            { text: 'gibt', label: 'Verbe', tone: 'verb' },
            'es im Winter einen Weihnachtsmarkt.',
          ] },
          { label: 'Nommer une spécialité', cells: ['Das Gericht ist in unserer Region bekannt.'] },
          { label: 'Parler d’une habitude', cells: ['An unserer Schule trennen viele Schüler den Abfall.'] },
        ], note: 'Dans In der Stadt gibt es …, le lieu occupe la première place. Gibt vient ensuite, puis es.' },
      ],
      links: [{ label: 'La place du verbe conjugué', href: '/theorie/syntaxe/la-place-du-verbe-principal/' }],
    },
    exercise: {
      title: 'Zwei Plakate für eine Ausstellung',
      instruction: 'Lis les notes des deux classes. Complète les thèmes et les phrases pour les présenter.',
      context: [
        { label: 'Plakat aus Deutschland', text: 'Essen: Currywurst am Stand. Feste: Weihnachtsmarkt im Dezember. Alltag: Mülltrennung, Papier und Glas kommen in verschiedene Container. Sport: Fussball auf dem Sportplatz.' },
        { label: 'Plakat aus der Romandie', text: 'Am Schulfest in Yverdon gibt es Raclette. In unserem Text steht: Raclette kommt aus dem Wallis. Elise zeigt ein Foto vom Neuenburgersee. Dort hat ihre Klasse einen Ausflug gemacht.' },
      ],
      items: [
        { cue: 'Quel thème convient à Currywurst ? Reprends le nom employé sur la première affiche.', sentence: 'Die Currywurst passt zum Thema ___.', gaps: [
          { answer: 'Essen', hint: 'Le mot du thème est celui qui regroupe les plats.' },
        ] },
        { cue: 'Sur la première affiche, quel nom désigne l’événement du mois de décembre ?', sentence: 'Im Dezember gibt es einen ___.', gaps: [
          { answer: 'Weihnachtsmarkt', hint: 'Cherche le mot composé qui désigne un marché de Noël.' },
        ] },
        { cue: 'Donne le groupe verbal de deux mots qui signifie « il y a », après le lieu.', sentence: 'In der Stadt ___ im Dezember einen Weihnachtsmarkt.', gaps: [
          { answer: 'gibt es', hint: 'Le lieu est en première position. Le verbe vient avant es.' },
        ] },
        { cue: 'La première affiche montre des conteneurs séparés pour le papier et le verre. Reprends le mot composé qui nomme cette pratique.', sentence: 'Das Thema auf dem Plakat ist die ___.', gaps: [
          { answer: 'Mülltrennung', hint: 'Associe Müll (déchets) à Trennung (séparation).', variants: ['Abfalltrennung'] },
        ] },
        { cue: 'Complète le verbe qui signifie « trier » dans cet exemple de la vie quotidienne.', sentence: 'Die Schüler ___ Papier und Glas.', gaps: [
          { answer: 'trennen', hint: 'Le nom Mülltrennung contient le verbe qu’il faut employer avec un sujet pluriel.' },
        ] },
        { cue: 'Quel sport est mentionné sur l’affiche allemande ?', sentence: 'Auf dem Sportplatz spielt man ___.', gaps: [
          { answer: 'Fussball', hint: 'Le même mot désigne le ballon et ce sport.' },
        ] },
        { cue: 'Sur l’autre affiche, quel plat sert-on lors de la fête de l’école ?', sentence: 'Am Schulfest in Yverdon gibt es ___.', gaps: [
          { answer: 'Raclette', hint: 'Repère le plat mentionné dans la première phrase.' },
        ] },
        { cue: 'De quel canton vient ce plat selon le texte de la classe ?', sentence: 'Das Raclette kommt aus dem ___.', gaps: [
          { answer: 'Wallis', hint: 'Relis la phrase qui commence par In unserem Text steht.' },
        ] },
        { cue: 'Écris l’activité de la classe d’Elise au parfait en complétant son participe.', sentence: 'Am Neuenburgersee hat ihre Klasse einen Ausflug ___.', gaps: [
          { answer: 'gemacht', hint: 'La tournure du chapitre est einen Ausflug machen.' },
        ] },
        { cue: 'Pour présenter un plat connu, complète l’adjectif qui signifie « connu ».', sentence: 'Das Raclette ist in der Schweiz ___.', gaps: [
          { answer: 'bekannt', hint: 'L’adjectif du modèle permet de dire qu’un plat est bien connu.', variants: ['sehr bekannt', 'gut bekannt'] },
        ] },
        { cue: 'Complète la phrase de la classe pour signaler les deux affiches dès l’entrée.', sentence: 'Im Eingang ___ zwei Plakate.', gaps: [
          { answer: 'gibt es', hint: 'Reprends la construction « il y a » après le lieu.' },
        ] },
      ],
    },
  },
  {
    id: 'austausch',
    menuLabel: 'Échanges',
    titleDe: 'Drei Berichte vom Austausch',
    titleFr: 'Comparer trois expériences d’échange',
    image: `${illustrations}/austausch.webp`,
    kursbuch: 'ex. 7 p. 10–11',
    arbeitsbuch: 'ex. 7–8 p. 10–11 et ex. 2 p. 14 (bilan)',
    objective: 'Tu relèves les mots-clés d’un témoignage et tu attribues chaque information à la bonne personne.',
    rule: {
      title: 'Noter des indices avant de résumer',
      explanation: 'Pour comparer des séjours, garde les mêmes questions pour chaque témoignage. Wo? demande le lieu, Wann? le moment et Wie lange? la durée. Note aussi un détail qui distingue le séjour. Il servira à vérifier à qui une phrase correspond.',
      examples: [
        { rows: [
          { label: 'Le témoignage', cells: ['Am Montag war Aya einen Tag in Luzern. Zum ersten Mal hat sie mit der Partnerklasse Musik gemacht.'] },
          { label: 'Le lieu et le moment', cells: [{ text: 'in Luzern', label: 'Wo?' }, { text: 'am Montag', label: 'Wann?', tone: 'time' }] },
          { label: 'La durée et l’indice', cells: [
            { text: 'einen Tag', label: 'Wie lange?', tone: 'time' },
            { text: 'Musik mit der Partnerklasse', label: 'Was?' },
          ] },
          { label: 'Reformuler', cells: ['Aya war am Montag in Luzern. Sie hat mit der Partnerklasse Musik gemacht.'] },
        ] },
      ],
      links: [{ label: 'Construire une question', href: '/theorie/syntaxe/les-questions/' }],
    },
    exercise: {
      title: 'Wer war wo und wie lange?',
      instruction: 'Lis les trois témoignages. Retrouve la personne, le lieu ou le détail qui répond à chaque question.',
      context: [
        { label: 'Lea', text: 'Im Mai war ich mit meiner Klasse einen Tag in Bern. Mittags haben wir mit der Partnerklasse gegessen. Danach haben die anderen Schüler einen Film auf Deutsch gezeigt.' },
        { label: 'Amir', text: 'Im Herbst bin ich mit dem Bus nach Innsbruck gefahren. Ich war eine Woche bei einer Gastfamilie. Mit meinem Austauschpartner habe ich das Zimmer geteilt. Am letzten Tag haben wir zusammen gekocht.' },
        { label: 'Zoé', text: 'Im Juli war ich zwei Wochen in Dublin und bin in eine Sprachschule gegangen. Der Unterricht hat erst um zehn angefangen. Am Nachmittag habe ich bei den Ausflügen viele neue Leute kennengelernt.' },
      ],
      items: [
        { cue: 'Qui était en échange le moins longtemps ? Écris son prénom et la durée du séjour.', sentence: '___ war nur ___ in der anderen Stadt.', gaps: [
          { answer: 'Lea', hint: 'Compare einen Tag, eine Woche et zwei Wochen.' },
          { answer: 'einen Tag', hint: 'Reprends l’expression qui indique la durée du séjour de Lea.', variants: ['1 Tag'] },
        ] },
        { cue: 'Quand la classe de Lea a-t-elle participé à l’échange ?', sentence: 'Sie war ___ in Bern.', gaps: [
          { answer: 'im Mai', hint: 'Repère le moment au début de son témoignage.' },
        ] },
        { cue: 'Avec qui la classe de Lea a-t-elle déjeuné ? Écris les deux mots au datif après mit.', sentence: 'Leas Klasse hat mit ___ gegessen.', gaps: [
          { answer: 'der Partnerklasse', hint: 'Lea nomme l’autre classe dans sa deuxième phrase.' },
        ] },
        { cue: 'Qu’est-ce que les élèves ont montré ensuite ? Reprends l’article et le nom.', sentence: 'Die anderen Schüler haben ___ auf Deutsch gezeigt.', gaps: [
          { answer: 'einen Film', hint: 'Ce document se regarde. Avec zeigen le complément est à l’accusatif.' },
        ] },
        { cue: 'Qui est allé à Innsbruck à l’automne ? Écris la forme conjuguée et le prénom après le moment.', sentence: 'Im Herbst ___ nach Innsbruck gefahren.', gaps: [
          { answer: 'ist Amir', hint: 'Le témoignage parle d’un trajet d’Amir. Place l’auxiliaire avant le sujet après Im Herbst.' },
        ] },
        { cue: 'Où Amir était-il logé ? Complète le groupe avec bei.', sentence: 'In Innsbruck hat Amir ___ gewohnt.', gaps: [
          { answer: 'bei einer Gastfamilie', hint: 'Cherche les mots qui désignent la famille qui l’a accueilli.', variants: ['bei seiner Gastfamilie'] },
        ] },
        { cue: 'Qu’a-t-il partagé avec son partenaire ? Écris seulement le nom.', sentence: 'Amir hat das ___ mit seinem Austauschpartner geteilt.', gaps: [
          { answer: 'Zimmer', hint: 'Relis la phrase de la note où apparaît geteilt.' },
        ] },
        { cue: 'Qui a fréquenté une école de langues, et durant combien de temps ?', sentence: '___ hat ___ eine Sprachschule besucht.', gaps: [
          { answer: 'Zoé', hint: 'Quel témoignage mentionne des cours à Dublin ?', variants: ['Zoe'] },
          { answer: 'zwei Wochen', hint: 'Le témoignage de cette élève donne une durée de quatorze jours.', variants: ['2 Wochen'] },
        ] },
        { cue: 'Que désigne le repère « um zehn » pour Zoé ? Complète le participe de anfangen.', sentence: 'Der Unterricht hat erst um zehn ___.', gaps: [
          { answer: 'angefangen', hint: 'Anfangen est séparable. Ge- se place après an- dans le participe.' },
        ] },
        { cue: 'Qu’a fait Zoé l’après-midi pendant les excursions ? Complète le participe.', sentence: 'Zoé hat viele neue Leute ___.', gaps: [
          { answer: 'kennengelernt', hint: 'Le participe de kennenlernen permet de dire qu’elle a fait de nouvelles rencontres.', variants: ['kennen gelernt'] },
        ] },
        { cue: 'Formule la question qui donne comme réponse « nach Innsbruck ». Il s’agit d’une destination.', sentence: '___ ist Amir mit dem Bus gefahren?', gaps: [
          { answer: 'Wohin', hint: 'Quel mot interrogatif demande vers quel lieu quelqu’un est allé ?' },
        ] },
        { cue: 'Que demande-t-on lorsque la réponse est « eine Woche » ?', sentence: '___ war Amir bei der Gastfamilie?', gaps: [
          { answer: 'Wie lange', hint: 'La réponse indique une durée et non le moment dans l’année.' },
        ] },
      ],
    },
  },
  {
    id: 'weil',
    menuLabel: 'Avec weil',
    titleDe: 'Warum einen Austausch?',
    titleFr: 'Donner une raison et placer le verbe',
    image: `${illustrations}/weil.webp`,
    kursbuch: 'ex. 8–11 p. 12',
    arbeitsbuch: 'ex. 9–10 p. 12 et ex. 3 p. 14 (bilan)',
    objective: 'Tu relies un choix à sa raison et places le verbe conjugué à la fin du groupe introduit par weil.',
    rule: {
      title: 'Donner la raison avec weil',
      explanation: 'Pour répondre à une question qui commence par Warum, introduis ta raison avec weil. Écris une virgule avant weil, puis le sujet et le reste de la raison. Le verbe conjugué termine ce groupe. Avec un modal, l’infinitif vient juste avant lui.',
      examples: [
        { label: 'Avec un seul verbe', rows: [
          { label: 'La raison seule', cells: ['Ich', { text: 'spreche', label: 'Verbe conjugué', tone: 'verb' }, 'gern Deutsch.'] },
          { label: 'Une seule phrase', cells: [
            'Ich mache mit,',
            { text: 'weil', label: 'Raison' },
            'ich gern Deutsch',
            { text: 'spreche.', label: 'Verbe à la fin', tone: 'verb' },
          ] },
          { label: 'Avec hatte', cells: [
            'Ich habe das Video noch nicht gesehen, weil ich gestern keine Zeit',
            { text: 'hatte.', label: 'Verbe à la fin', tone: 'verb' },
          ] },
        ] },
        { label: 'Avec un modal', rows: [
          { label: 'La raison seule', cells: [
            'Ich',
            { text: 'will', label: 'Modal conjugué', tone: 'verb' },
            'neue Leute',
            { text: 'kennenlernen.', label: 'Infinitif', tone: 'verb' },
          ] },
          { label: 'Une seule phrase', cells: [
            'Ich mache einen Austausch, weil ich neue Leute',
            { text: 'kennenlernen', label: 'Infinitif', tone: 'verb' },
            { text: 'will.', label: 'Modal à la fin', tone: 'verb' },
          ] },
        ], note: 'Repère le verbe qui change avec le sujet. Dans ich will, c’est will qui se place à la fin.' },
      ],
      links: [{ label: 'Construire une phrase avec weil', href: '/theorie/syntaxe/weil/' }],
    },
    exercise: {
      title: 'Was ist dein Grund?',
      instruction: 'Lis les raisons. Complète chaque phrase avec weil ou avec le groupe de mots qui manque.',
      context: [
        { label: 'Lina', text: 'Ich spreche gern Deutsch. Deshalb mache ich mit.' },
        { label: 'Amir', text: 'Ich will neue Leute kennenlernen. Deshalb fahre ich mit.' },
        { label: 'Zoé', text: 'Ich möchte mein Deutsch verbessern.' },
        { label: 'Mila', text: 'Ich bleibe lieber zu Hause.' },
        { label: 'Sam', text: 'Ich hatte gestern keine Zeit. Deshalb habe ich das Video noch nicht gesehen.' },
        { label: 'Céline', text: 'Ich kann bei einer Gastfamilie wohnen.' },
      ],
      items: [
        { cue: 'Lina explique pourquoi elle participe. Complète la conjonction et le verbe à la fin.', sentence: 'Ich mache mit, ___ ich gern Deutsch ___.', gaps: [
          { answer: 'weil', hint: 'La phrase donne la raison de sa participation.' },
          { answer: 'spreche', hint: 'Reprends sprechen à la première personne et place-le à la fin.' },
        ] },
        { cue: 'Présente le même choix en parlant de Lina à la troisième personne.', sentence: 'Lina macht mit, weil ___ gern Deutsch ___.', gaps: [
          { answer: 'sie', hint: 'Lina est la personne qui parle allemand.' },
          { answer: 'spricht', hint: 'Avec sie, la voyelle du verbe sprechen change.' },
        ] },
        { cue: 'Parle comme Amir. Complète les deux derniers verbes de sa raison.', sentence: 'Ich fahre mit, weil ich neue Leute ___.', gaps: [
          { answer: 'kennenlernen will', hint: 'L’action reste à l’infinitif. Place le modal conjugué après cet infinitif.', variants: ['kennen lernen will'] },
        ] },
        { cue: 'Zoé donne sa raison. Reprends ses mots et place ses deux verbes.', sentence: 'Ich mache den Austausch, weil ich mein Deutsch ___.', gaps: [
          { answer: 'verbessern möchte', hint: 'Repère ce que Zoé veut faire, puis place möchte tout à la fin.' },
        ] },
        { cue: 'Complète avec le verbe de Mila en l’accordant avec sie.', sentence: 'Mila fährt nicht mit, weil sie lieber zu Hause ___.', gaps: [
          { answer: 'bleibt', hint: 'Dans sa note, Mila dit bleibe avec ich. Adapte la terminaison à sie.' },
        ] },
        { cue: 'Sam justifie pourquoi il n’a pas vu la vidéo. Termine avec haben au prétérit.', sentence: 'Ich habe das Video noch nicht gesehen, weil ich gestern keine Zeit ___.', gaps: [
          { answer: 'hatte', hint: 'La phrase de Sam parle d’un manque de temps hier.' },
        ] },
        { cue: 'Présente la raison de Céline avec ses deux verbes. Céline parle à la première personne.', sentence: 'Ich mache den Austausch, weil ich bei einer Gastfamilie ___.', gaps: [
          { answer: 'wohnen kann', hint: 'Repère l’infinitif et le modal dans sa note. Kann vient à la fin.' },
        ] },
        { cue: 'Evan veut visiter le musée. La cause est « il aime l’histoire ». Utilise mögen au présent.', sentence: 'Evan möchte das Museum besuchen, weil er Geschichte ___.', gaps: [
          { answer: 'mag', hint: 'Le verbe conjugué de mögen avec er vient à la fin.' },
        ] },
        { cue: 'Tu veux partir parce que tu apprends une langue étrangère. Transforme « ich lerne eine Fremdsprache » en groupe après weil.', sentence: 'Ich möchte mitfahren, weil ___.', gaps: [
          { answer: 'ich eine Fremdsprache lerne', hint: 'Place le sujet ich d’abord, puis le complément, puis le verbe conjugué.' },
        ] },
        { cue: 'Jana est contente parce que son partenaire est sympathique. Choisis la forme de sein.', sentence: 'Jana ist froh, weil ihr Austauschpartner so sympathisch ___.', gaps: [
          { answer: 'ist', hint: 'Après weil, le verbe conjugué termine la raison.' },
        ] },
        { cue: 'Noé reste chez lui parce qu’il doit étudier. Écris la fin avec lernen et müssen.', sentence: 'Noé bleibt zu Hause, weil er für einen Test ___.', gaps: [
          { answer: 'lernen muss', hint: 'L’action est lernen. Conjugue müssen avec er, à la fin.' },
        ] },
        { cue: 'Nous faisons un échange pour découvrir une autre culture. Complète le groupe verbal avec wollen.', sentence: 'Wir machen einen Austausch, weil wir eine andere Kultur ___.', gaps: [
          { answer: 'kennenlernen wollen', hint: 'L’infinitif désigne l’action. Avec wir, le modal prend la forme wollen.', variants: ['kennen lernen wollen'] },
        ] },
      ],
    },
  },
  {
    id: 'jugendbuch',
    menuLabel: 'Lecture',
    titleDe: 'Der Koffer am Gleis',
    titleFr: 'Vérifier ses hypothèses dans un récit',
    image: `${illustrations}/jugendbuch.webp`,
    kursbuch: 'ex. 12–13 p. 13',
    arbeitsbuch: 'ex. 11 p. 13 (situation de rencontre)',
    objective: 'Tu fais une première hypothèse à partir de la couverture, puis tu retrouves les indices qui expliquent ce qui s’est passé.',
    rule: {
      title: 'Faire une hypothèse, puis chercher ce qui la confirme',
      explanation: 'Observe le titre et l’image pour imaginer le lieu et le sujet de l’histoire. Au fil du récit, repère l’action principale de chaque paragraphe. Si un mot est nouveau, poursuis la lecture. Un détail plus loin peut expliquer ce mot.',
      examples: [
        { rows: [
          { label: 'Ce que montre une autre couverture', cells: ['Eine Schlüsselkarte und viele Zimmertüren.'] },
          { label: 'Ce que je suppose', cells: ['Vielleicht spielt die Geschichte in einem Hotel.'] },
          { label: 'Ce que dit le texte', cells: ['Yara ist in einer Jugendherberge. Sie wartet vor Zimmer 12.'] },
          { label: 'Ce que je retiens', cells: [{ text: 'Les portes suggéraient un hébergement. Le récit donne le lieu précis.', lang: 'fr' }] },
        ], note: 'Pour trouver le titre d’un paragraphe, repère son action principale. Un détail aide ensuite à justifier ton choix.' },
      ],
    },
    exercise: {
      title: 'Der Koffer am Gleis',
      instruction: 'Observe la couverture, puis lis les trois paragraphes. Complète avec les indices de l’histoire.',
      supportImage: {
        src: `${illustrations}/jugendbuch-planche.webp`,
        alt: 'Sur un quai de gare, une valise rouge est posée près d’un banc sombre. Un train bleu et crème est arrêté près du quai.',
        caption: 'Couverture illustrée d’un récit fictif. Der Koffer am Gleis.',
        width: 960,
        height: 640,
      },
      context: [
        { label: '1', text: 'Am Bahnhof in Brienz stellt Nela ihren roten Koffer neben eine Bank. Sie wartet auf ihre Austauschpartnerin Leni. Vor dem Besuch haben sie sich geschrieben. Jetzt sehen sie sich zum ersten Mal.' },
        { label: '2', text: 'Nela geht kurz zum Fahrplan. Als sie zurückkommt, steht wieder ein roter Koffer neben der Bank. Aber am Griff hängt ein gelbes Band. Nelas Band ist blau. Sie schaut sich um: Wo ist ihr Koffer?' },
        { label: '3', text: 'Da kommt ein Mädchen mit dem anderen roten Koffer zurück. Am Griff hängt ein blaues Band. «Ich dachte, das ist mein Koffer», sagt sie. «Ich bin Leni.» Jetzt sehen beide die Verwechslung. Sie lachen und gehen zusammen zur Bushaltestelle.' },
      ],
      items: [
        { cue: 'Où l’histoire pourrait-elle commencer d’après la couverture ? Écris le groupe de lieu avec la forme courte de an dem.', sentence: 'Die Geschichte spielt vielleicht ___.', gaps: [
          { answer: 'am Bahnhof', hint: 'Le train à quai fait penser à une gare.' },
        ] },
        { cue: 'Quel objet attire l’attention au premier plan ? Nomme-le avec un article indéfini.', sentence: 'Neben der Bank steht ___.', gaps: [
          { answer: 'ein Koffer', hint: 'Der Koffer désigne une valise. Dans cette phrase, c’est le sujet.', variants: ['ein roter Koffer', 'ein Rollkoffer', 'ein roter Rollkoffer'] },
        ] },
        { cue: 'Quel nom confirme le lieu à la première phrase du récit ?', sentence: 'Die Geschichte beginnt am Bahnhof in ___.', gaps: [
          { answer: 'Brienz', hint: 'Le nom de la ville suit Bahnhof in.' },
        ] },
        { cue: 'Qui Nela attend-elle ? Complète le nom du lien entre les deux jeunes filles.', sentence: 'Nela wartet auf ihre ___ Leni.', gaps: [
          { answer: 'Austauschpartnerin', hint: 'Les deux jeunes filles doivent se rencontrer pour leur échange.' },
        ] },
        { cue: 'Comment les deux filles étaient-elles entrées en contact avant ce jour ? Complète le participe.', sentence: 'Vor der Reise haben sie sich ___.', gaps: [
          { answer: 'geschrieben', hint: 'Le premier paragraphe indique qu’elles se sont écrit.' },
        ] },
        { cue: 'Qu’est-ce que Nela part consulter au début du deuxième paragraphe ? Écris le mot après zum.', sentence: 'Nela geht kurz zum ___.', gaps: [
          { answer: 'Fahrplan', hint: 'Elle va consulter le tableau des horaires.' },
        ] },
        { cue: 'Dans quel paragraphe Nela remarque-t-elle le premier indice de la confusion ? Donne son numéro et la couleur du ruban.', sentence: 'In Abschnitt ___ sieht Nela: Das Band am Koffer neben der Bank ist ___.', gaps: [
          { answer: '2', hint: 'Prends le paragraphe où Nela revient du tableau des horaires et regarde la valise.', variants: ['zwei'] },
          { answer: 'gelb', hint: 'Repère la couleur du ruban de cette valise, juste après Griff.' },
        ] },
        { cue: 'Change de point de vue. Nela explique quelle couleur lui permet de reconnaître sa propre valise.', sentence: 'Ich erkenne meinen Koffer. Mein Band ist ___.', gaps: [
          { answer: 'blau', hint: 'Cherche la couleur du ruban de Nela, confirmée dans le troisième paragraphe.' },
        ] },
        { cue: 'Le texte parle d’une Verwechslung. Reprends la courte phrase par laquelle Leni explique pourquoi elle est partie avec cette valise.', sentence: 'Leni sagt: «Ich dachte, ___.»', gaps: [
          { answer: 'das ist mein Koffer', hint: 'Elle croyait que la valise lui appartenait. Relis les paroles de Leni.' },
        ] },
        { cue: 'Quel résumé de la confusion convient ? Complète avec le mot qui signifie « valises ».', sentence: 'Die Mädchen haben fast ihre ___ getauscht.', gaps: [
          { answer: 'Koffer', hint: 'Les deux objets se ressemblent. Le pluriel de der Koffer a la même forme.' },
        ] },
        { cue: 'Comment les deux filles réagissent-elles une fois l’erreur comprise ? Reprends le verbe au présent.', sentence: 'Am Ende ___ Nela und Leni zusammen.', gaps: [
          { answer: 'lachen', hint: 'Le dernier paragraphe dit qu’elles rient.' },
        ] },
        { cue: 'Quel est leur prochain arrêt, juste après la gare ?', sentence: 'Sie gehen zusammen zur ___.', gaps: [
          { answer: 'Bushaltestelle', hint: 'Cherche le dernier lieu du récit.', variants: ['Haltestelle'] },
        ] },
      ],
    },
  },
  {
    id: 'dach',
    menuLabel: 'D-A-CH',
    titleDe: 'Sprache und Alltag in D-A-CH',
    titleFr: 'Reconnaître les variantes et préciser de qui on parle',
    image: `${illustrations}/dach.webp`,
    kursbuch: 'ex. 14–16 p. 14',
    arbeitsbuch: 'ex. 12–13 p. 13',
    objective: 'Tu identifies des variantes de l’allemand et tu choisis niemand, manche, viele ou alle à partir d’un relevé.',
    rule: {
      title: 'Relier un mot à sa situation, puis mesurer une affirmation',
      explanation: 'Deux mots peuvent désigner la même chose, comme Velo et Fahrrad. Pour parler d’un groupe, précise combien de personnes sont concernées. Alle correspond au groupe entier, niemand à aucune personne.',
      table: {
        caption: 'Combien de personnes ont appelé ?',
        columns: ['Sur 20', 'Phrase en allemand'],
        rows: [
          [{ text: '0', lang: 'fr' }, 'Niemand hat angerufen.'],
          [{ text: '4', lang: 'fr' }, 'Manche haben angerufen.'],
          [{ text: '16', lang: 'fr' }, 'Viele haben angerufen.'],
          [{ text: '20', lang: 'fr' }, 'Alle haben angerufen.'],
        ],
      },
      examples: [
        { rows: [
          { label: 'Deux mots pour un objet', cells: ['das Velo (CH) · das Fahrrad (D/A)'] },
          { label: 'Saluer en dialecte', cells: ['Salü zämme!', { text: 'Bonjour à toutes et tous', lang: 'fr' }] },
          { label: 'Une phrase précise', cells: ['In unserer Gruppe fahren manche oft Velo.'] },
        ], note: 'Niemand prend un verbe au singulier. Manche, viele et alle prennent le pluriel.' },
      ],
      links: [{ label: 'Accorder le verbe au présent', href: '/theorie/conjugaison/present/' }],
    },
    exercise: {
      title: 'Nachrichten und Zahlen von der Partnerklasse',
      instruction: 'Lis les messages, puis retrouve les mots ou la proportion qui convient.',
      context: [
        { label: 'Eda · Deutschschweiz', text: 'Salü zämme! Ich komme morgen mit dem Velo. Das ist auf Hochdeutsch ein Fahrrad.' },
        { label: 'Tom · Deutschland', text: 'Hallo zusammen! Ich fahre auch mit dem Fahrrad. Dann trennen wir in der Schule Papier und Glas. Das nennt man bei uns Mülltrennung.' },
        { label: 'Mira · Österreich', text: 'Grüss Gott! Mein Gastvater hat im Café eine Melange bestellt. Das ist hier ein Kaffee mit Milch.' },
        { label: 'Unsere Austauschgruppe · 20 Schüler', text: '20 haben Nachrichten geschrieben. 16 haben Fotos geschickt. 4 haben nach dem Austausch angerufen. 0 haben einen Brief geschrieben.' },
      ],
      items: [
        { cue: 'Dans le message d’Eda, quel mot désigne son moyen de transport avec l’article dem ?', sentence: 'Eda fährt mit dem ___.', gaps: [
          { answer: 'Velo', hint: 'Repère le mot suisse repris dans le message d’Eda pour parler d’un vélo.' },
        ] },
        { cue: 'Pour le mot Velo, écris l’équivalent en allemand standard du message de Tom.', sentence: 'Auf Hochdeutsch sagt Tom «das ___».', gaps: [
          { answer: 'Fahrrad', hint: 'Le mot du message allemand réunit fahren et Rad.' },
        ] },
        { cue: 'Complète l’équivalent en allemand standard de Salü zämme dans la situation du message.', sentence: 'Eda schreibt «Salü zämme!». Tom schreibt «___!»', gaps: [
          { answer: 'Hallo zusammen', hint: 'Le début du message de Tom s’adresse à tout le groupe.', variants: ['Guten Tag zusammen'] },
        ] },
        { cue: 'Dans le message de Mira, quel mot désigne la boisson au café ?', sentence: 'Miras Gastvater bestellt eine ___.', gaps: [
          { answer: 'Melange', hint: 'Relis ce qui est commandé dans la deuxième phrase de Mira.' },
        ] },
        { cue: 'De quel pays vient le message qui contient le mot Melange ?', sentence: 'Diese Nachricht kommt aus ___.', gaps: [
          { answer: 'Österreich', hint: 'Regarde le nom indiqué à côté de Mira.' },
        ] },
        { cue: 'Dans le message de Tom, quel mot composé désigne le fait de séparer le verre et le papier ?', sentence: 'In Toms Nachricht heisst das ___.', gaps: [
          { answer: 'Mülltrennung', hint: 'Reprends le mot immédiatement après bei uns.' },
        ] },
        { cue: 'Toute la classe a envoyé des messages. Complète le sujet puis le participe.', sentence: '___ haben Nachrichten ___.', gaps: [
          { answer: 'Alle', hint: 'Le relevé indique 20 personnes sur 20.' },
          { answer: 'geschrieben', hint: 'Dans le rapport, il s’agit d’écrire des messages.' },
        ] },
        { cue: 'Quel mot décrit le mieux les 16 personnes sur 20 qui ont envoyé des photos ?', sentence: '___ haben Fotos geschickt.', gaps: [
          { answer: 'Viele', hint: 'Le résultat représente une grande partie du groupe.' },
        ] },
        { cue: 'Quel mot convient aux quatre personnes qui ont appelé ? Ajoute le participe repris dans le relevé.', sentence: '___ haben nach dem Austausch ___.', gaps: [
          { answer: 'Manche', hint: 'Quatre sur vingt représente une partie du groupe.', variants: ['Einige', 'Ein paar'] },
          { answer: 'angerufen', hint: 'Relis l’action faite par quatre élèves dans le relevé.' },
        ] },
        { cue: 'Aucune personne n’a écrit de lettre. Écris le sujet et l’auxiliaire conjugué.', sentence: '___ einen Brief geschrieben.', gaps: [
          { answer: 'Niemand hat', hint: 'Avec niemand, le verbe conjugué est au singulier.', variants: ['Keiner hat'] },
        ] },
        { cue: 'La phrase « Alle haben Fotos geschickt » dépasse le relevé. Indique le nombre exact.', sentence: '___ Schüler haben Fotos geschickt.', gaps: [
          { answer: '16', hint: 'Le nombre de personnes qui ont envoyé des photos est écrit dans le relevé.', variants: ['Sechzehn'] },
        ] },
        { cue: 'Donne le sujet de la phrase si tu parles uniquement du groupe d’échange. Quatre personnes ont appelé.', sentence: 'In unserer Austauschgruppe haben ___ angerufen.', gaps: [
          { answer: 'manche', hint: 'Le tableau donne le mot qui correspond à une petite partie du groupe.', variants: ['einige', 'ein paar', 'vier', '4'] },
        ] },
      ],
    },
  },
  {
    id: 'quiz',
    menuLabel: 'Défi D-A-CH',
    titleDe: 'Das D-A-CH-Quiz',
    titleFr: 'Réutiliser les repères et les expressions du chapitre',
    image: `${illustrations}/quiz.webp`,
    kursbuch: 'ex. 17 p. 15 et bilan p. 16',
    arbeitsbuch: 'ex. 2–5 p. 14 (bilan)',
    objective: 'Tu retrouves le renseignement demandé et tu réutilises le vocabulaire de l’échange dans un quiz par étapes.',
    rule: {
      title: 'Trouver l’information qui répond à la question',
      explanation: 'Repère ce que la question demande. Welcher See? attend le nom d’un lac. Wohin? attend une destination. Warum? attend une raison. Quand tu retrouves une action, apprends le nom et son verbe ensemble, comme einen Austausch machen.',
      examples: [
        { label: 'Lire la question', rows: [
          { label: 'Wohin? · une destination', cells: ['Nach Bern.'] },
          { label: 'Wie lange? · une durée', cells: ['Zwei Tage.'] },
          { label: 'Warum? · une raison', cells: ['Weil wir unsere Partnerklasse besuchen wollen.'] },
        ] },
        { label: 'Associer un nom et un verbe', rows: [
          { label: 'Organiser', cells: ['einen Austausch organisieren'] },
          { label: 'Passer du temps ensemble', cells: ['einen Tag zusammen verbringen'] },
          { label: 'Faire connaissance', cells: ['neue Leute kennenlernen'] },
        ], note: 'Lis le groupe entier avant de choisir le verbe. Avec neue Leute, le chapitre utilise kennenlernen.' },
      ],
      links: [
        { label: 'Construire une question', href: '/theorie/syntaxe/les-questions/' },
        { label: 'Construire une phrase avec weil', href: '/theorie/syntaxe/weil/' },
      ],
    },
    exercise: {
      title: 'Drei Stationen, ein Quiz',
      instruction: 'Lis les cartes. Complète le lieu, l’action ou la raison demandée.',
      context: [
        { label: 'Station 1 · Karte', text: 'Deutschland, Österreich und die Schweiz grenzen an den Bodensee. Im Norden grenzt Deutschland an zwei Meere: die Nordsee und die Ostsee.' },
        { label: 'Station 2 · Austauschplan', text: 'Frau Baum organisiert mit ihrer Klasse einen Austausch. Am 7. Mai fahren sie mit dem Zug nach Basel. Dort verbringen sie einen Tag mit der Partnerklasse. Vor dem Besuch schicken beide Klassen kurze Videos.' },
        { label: 'Station 3 · Gründe', text: 'Ayla will neue Leute kennenlernen. Ben möchte sein Deutsch verbessern. Mila ist am Meer am liebsten, dort kann sie schwimmen.' },
      ],
      items: [
        { cue: 'Welcher See? Nomme le lac mentionné sur la carte en un mot.', sentence: 'Die drei Länder grenzen an den ___.', gaps: [
          { answer: 'Bodensee', hint: 'Repère le nom du lac associé aux trois pays sur la carte.' },
        ] },
        { cue: 'De quel pays la carte nomme-t-elle les deux mers au nord ?', sentence: 'Die Nordsee und die Ostsee liegen an der Küste von ___.', gaps: [
          { answer: 'Deutschland', hint: 'Cherche le nom du pays qui suit von sur la carte.' },
        ] },
        { cue: 'Qu’organise Frau Baum ? Écris l’article et le mot du chapitre.', sentence: 'Frau Baum organisiert ___.', gaps: [
          { answer: 'einen Austausch', hint: 'Le complément du verbe organisieren est à l’accusatif.', variants: ['einen Schüleraustausch', 'einen Sprachaustausch'] },
        ] },
        { cue: 'Quelle question formulée avec un seul mot vise la destination du groupe ?', sentence: '___ fährt die Klasse von Frau Baum? Nach Basel.', gaps: [
          { answer: 'Wohin', hint: 'Le lieu où le groupe se rend est indiqué par nach.' },
        ] },
        { cue: 'Wann? Écris la date du trajet avec am.', sentence: 'Die Klasse fährt ___ nach Basel.', gaps: [
          { answer: 'am 7. Mai', hint: 'Reprends le quantième suivi d’un point et le mois.', variants: ['am siebten Mai'] },
        ] },
        { cue: 'Wie lange? Quelle durée retrouve-t-on dans le programme ?', sentence: 'Die beiden Klassen verbringen ___ zusammen.', gaps: [
          { answer: 'einen Tag', hint: 'Le mot Tag est masculin. Reprends la durée donnée dans le programme.', variants: ['1 Tag', 'den ganzen Tag'] },
        ] },
        { cue: 'Was? Par quel support les élèves font-ils connaissance à distance ? Écris le mot au pluriel.', sentence: 'Vor dem Besuch schicken die Klassen kurze ___.', gaps: [
          { answer: 'Videos', hint: 'Le support contient des images en mouvement et figure en fin de programme.', variants: ['Videoclips', 'Filme'] },
        ] },
        { cue: 'Écris le verbe qui accompagne einen Tag dans le programme.', sentence: 'In Basel wollen sie einen Tag zusammen ___.', gaps: [
          { answer: 'verbringen', hint: 'Reprends la formule du rappel pour dire « passer une journée ensemble ».' },
        ] },
        { cue: 'Présente la raison d’Ayla. Complète le groupe verbal avec wollen.', sentence: 'Ayla macht mit, weil sie neue Leute ___.', gaps: [
          { answer: 'kennenlernen will', hint: 'L’infinitif vient avant la forme de wollen avec sie.', variants: ['kennen lernen will'] },
        ] },
        { cue: 'Relie la décision de Ben à sa raison avec une virgule déjà posée. Écris tout le groupe à partir de weil.', sentence: 'Ben fährt mit, ___.', gaps: [
          { answer: 'weil er sein Deutsch verbessern möchte', hint: 'Utilise weil, puis le sujet er. Termine avec l’infinitif et le modal de sa note.' },
        ] },
        { cue: 'Reprends la raison de Mila. Choisis la bonne place pour l’infinitif et pour le modal.', sentence: 'Mila ist gern am Meer, weil sie dort ___.', gaps: [
          { answer: 'schwimmen kann', hint: 'Après weil, le verbe conjugué kann termine le groupe.' },
        ] },
        { cue: 'Complète un message après la rencontre. Écris le participe de kennenlernen.', sentence: 'In Basel haben wir viele neue Leute ___.', gaps: [
          { answer: 'kennengelernt', hint: 'Écris le participe du verbe qui signifie « faire connaissance ».', variants: ['kennen gelernt'] },
        ] },
      ],
    },
  },
];
