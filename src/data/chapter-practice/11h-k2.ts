import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/11h-k2';

export const chapterElevenTwoPractice: ChapterPart[] = [
  {
    id: 'medien',
    menuLabel: 'Médias',
    titleDe: 'Medien früher und heute',
    titleFr: 'Les médias d’hier et d’aujourd’hui',
    image: `${illustrations}/medien.webp`,
    kursbuch: 'ex. 1 p. 15',
    arbeitsbuch: 'ex. 1 p. 15',
    objective: 'Tu identifies différents médias et tu dis à quoi ils servent ou à quelle fréquence on les utilise.',
    rule: {
      title: 'Parler des médias et de ses habitudes',
      explanation: 'Pour identifier un appareil, cherche à quoi il sert. Si la personne écoute un disque vinyle (eine Schallplatte), elle utilise un tourne-disque (einen Plattenspieler).',
      examples: [
        { label: 'Dire à quoi sert un appareil', rows: [
          { label: 'Appareil et action', cells: [{ text: 'Mit dem Radio', label: 'appareil', tone: 'preposition' }, { text: 'kann', label: 'verbe conjugué', tone: 'verb' }, { text: 'man', label: 'on', tone: 'nominative' }, { text: 'den Wetterbericht', label: 'bulletin météo', tone: 'accusative' }, { text: 'hören.', label: 'infinitif', tone: 'tail' }] },
        ], note: 'Mit dem Radio indique l’appareil. L’infinitif hören termine la phrase.' },
        { label: 'Comparer deux habitudes', rows: [
          { label: 'Avant', cells: [{ text: 'Früher', label: 'autrefois', tone: 'time' }, { text: 'las', label: 'lisait', tone: 'verb' }, 'meine Oma oft die Zeitung.'] },
          { label: 'Aujourd’hui', cells: [{ text: 'Heute', label: 'aujourd’hui', tone: 'time' }, { text: 'liest', label: 'lit', tone: 'verb' }, 'sie die Nachrichten online.'] },
        ], note: 'Quand tu commences par Früher ou Heute, place le verbe juste après. Pour préciser la fréquence, utilise oft (souvent), manchmal (parfois) ou selten (rarement).' },
      ],
      links: [
        { label: 'Les verbes de modalité dans la phrase', href: '/theorie/syntaxe/les-phrases-avec-verbe-de-modalite/' },
      ],
    },
    exercise: {
      title: 'Des indices pour retrouver le média',
      instruction: 'Complète avec le média ou l’action. Observe la planche quand la position est indiquée.',
      supportImage: {
        src: `${illustrations}/medien-planche.webp`,
        alt: 'En haut à gauche, un appareil avec un disque et un bras de lecture. En haut à droite, un journal plié. En bas à gauche, une tablette large à écran horizontal. En bas à droite, un téléphone étroit avec une bulle de message.',
        caption: 'Repère les appareils de gauche à droite, puis de haut en bas.',
        width: 960,
        height: 640,
      },
      items: [
        { cue: 'En haut à gauche. Emil pose un vinyle sur cet appareil.', sentence: 'Emil hört mit dem ___ Musik.', gaps: [
          { answer: 'Plattenspieler', hint: 'Schallplatten tournent sur cet appareil.' },
        ] },
        { cue: 'En haut à droite. Mina y lit les nouvelles du jour.', sentence: 'Mina liest morgens die ___.', gaps: [
          { answer: 'Zeitung', hint: 'C’est un journal imprimé.' },
        ] },
        { cue: 'En bas à gauche. Le grand écran tactile est posé à plat.', sentence: 'Den Film sehen wir auf dem ___ an.', gaps: [
          { answer: 'Tablet', hint: 'Plus large qu’un smartphone et sans clavier.' },
        ] },
        { cue: 'En bas à droite. Nino l’utilise pour répondre à un message.', sentence: 'Nino verschickt eine Nachricht mit dem ___.', gaps: [
          { answer: 'Handy', hint: 'Le natel a deux noms courants dans le chapitre.', variants: ['Smartphone'] },
        ] },
        { cue: 'Le match est retransmis en direct sur le grand écran du salon.', sentence: 'Meine Eltern sehen das Spiel im ___.', gaps: [
          { answer: 'Fernseher', hint: 'Cet appareil permet de regarder une émission à la maison.', variants: ['TV'] },
        ] },
        { cue: 'Mara écoute un bulletin météo sur un appareil près de la fenêtre.', sentence: 'Den Wetterbericht hört Mara im ___.', gaps: [
          { answer: 'Radio', hint: 'L’appareil diffuse du son et des émissions.' },
        ] },
        { cue: 'Ce magazine traite uniquement de sport. Écris son nom en un seul mot.', sentence: 'Am Kiosk kauft Emil eine ___.', gaps: [
          { answer: 'Sportzeitschrift', hint: 'Associe Sport et le mot qui désigne un magazine.', variants: ['Sport-Zeitschrift'] },
        ] },
        { cue: 'Indique que l’on prend des photos avec un appareil photo.', sentence: 'Mit dem Fotoapparat kann man Fotos ___.', gaps: [
          { answer: 'machen', hint: 'Quel verbe accompagne souvent Fotos ?', variants: ['aufnehmen', 'schiessen'] },
        ] },
        { cue: 'Max regarde le film chez lui en streaming. Utilise le verbe correspondant.', sentence: 'Max kann den Film zu Hause ___.', gaps: [
          { answer: 'streamen', hint: 'Cherche le mot proche de l’anglais pour ce mode de visionnage.' },
        ] },
        { cue: 'Autrefois, avant l’arrivée des smartphones.', sentence: '___ hatten meine Grosseltern kein Smartphone.', gaps: [
          { answer: 'Früher', hint: 'Le mot situe la phrase dans une période passée.', variants: ['Damals'] },
        ] },
        { cue: 'Lina n’écoute presque jamais la radio. Exprime cette fréquence en un mot.', sentence: 'Lina hört nur ___ Radio.', gaps: [
          { answer: 'selten', hint: 'Quel adverbe indique une fréquence très basse ?' },
        ] },
        { cue: 'Indique ce que Mia fait sur Internet. Elle cherche des renseignements pour un exposé.', sentence: 'Im Internet kann Mia Informationen ___.', gaps: [
          { answer: 'recherchieren', hint: 'Le Wortschatzheft associe Infos et Informationen à ce verbe.', variants: ['suchen', 'nachschlagen', 'finden', 'sammeln'] },
        ] },
      ],
    },
  },
  {
    id: 'apps',
    menuLabel: 'Applications',
    titleDe: 'Mein Smartphone und ich',
    titleFr: 'Décrire les fonctions d’une application',
    image: `${illustrations}/apps.webp`,
    kursbuch: 'ex. 2–3 p. 16',
    arbeitsbuch: 'ex. 2 p. 16 et ex. 2 p. 22',
    objective: 'Tu décris la fonction d’une app et tu expliques pourquoi tu t’en sers ou dans quel but.',
    rule: {
      title: 'Dire à quoi sert une application',
      explanation: 'Mit dieser App kann ich … indique ce que tu peux faire avec l’app. Pour expliquer dans quel but tu l’utilises, emploie damit. Pour donner une raison avec « parce que », emploie weil.',
      examples: [
        { label: 'Ce que je peux faire', rows: [
          { label: 'Avec l’app', cells: [{ text: 'Mit dieser App', label: 'avec cette app', tone: 'preposition' }, { text: 'kann', label: 'verbe conjugué', tone: 'verb' }, { text: 'ich', label: 'je', tone: 'nominative' }, { text: 'Schritte zählen.', label: 'compter mes pas', tone: 'tail' }] },
          { label: 'Sans l’app', cells: [{ text: 'Ohne diese App', label: 'sans cette app', tone: 'preposition' }, { text: 'kann', label: 'verbe conjugué', tone: 'verb' }, 'ich keine Fotos', { text: 'bearbeiten.', label: 'retoucher', tone: 'tail' }] },
        ] },
        { label: 'Mon but ou ma raison', rows: [
          { label: 'Mon but', cells: ['Ich nutze sie,', { text: 'damit', label: 'pour que' }, 'ich zu Hause Vokabeln lernen', { text: 'kann.', label: 'verbe conjugué', tone: 'verb' }] },
          { label: 'Ma raison', cells: ['Sie ist praktisch,', { text: 'weil', label: 'parce que' }, 'ich schnell ein Ticket', { text: 'finde.', label: 'verbe conjugué', tone: 'verb' }] },
        ], note: 'Après damit ou weil, place le verbe conjugué à la fin. Dans lernen kann, c’est kann qui est conjugué.' },
        { label: 'Cette app m’aide à…', rows: [
          { label: 'Retoucher', cells: ['Die App hilft mir,', 'Fotos', { text: 'zu bearbeiten.', label: 'zu + infinitif', tone: 'tail' }] },
          { label: 'Télécharger', cells: ['Die App hilft mir,', 'eine Fahrkarte', { text: 'herunterzuladen.', label: 'herunter + zu + laden', tone: 'tail' }] },
        ], note: 'Après hilft mir, complète avec un infinitif et zu. Le verbe herunterzuladen s’écrit en un seul mot.' },
      ],
      links: [
        { label: 'Les phrases avec damit', href: '/theorie/syntaxe/damit-wahrend-bevor-nachdem-als-obwohl/' },
        { label: 'Les phrases avec weil', href: '/theorie/syntaxe/weil/' },
        { label: 'Les groupes avec zu', href: '/theorie/syntaxe/les-infinitives/' },
      ],
    },
    exercise: {
      title: 'Quelle app pour quel usage ?',
      instruction: 'Lis le besoin, puis complète avec l’action ou la structure demandée.',
      items: [
        { cue: 'L’app transforme une photo en noir et blanc. Dis à quoi elle sert.', sentence: 'Mit dieser App kann ich Fotos ___.', gaps: [
          { answer: 'bearbeiten', hint: 'L’app change l’image déjà prise.', variants: ['verändern', 'ändern'] },
        ] },
        { cue: 'Un podomètre indique combien de pas tu fais.', sentence: 'Mit dieser App kann ich meine Schritte ___.', gaps: [
          { answer: 'zählen', hint: 'Elle donne le nombre de pas.' },
        ] },
        { cue: 'Le groupe de classe reçoit une note. Utilise l’expression du chapitre avec Nachrichten.', sentence: 'Mit dieser App kann ich Nachrichten ___.', gaps: [
          { answer: 'verschicken', hint: 'Les autres doivent recevoir le message.', variants: ['schicken', 'senden'] },
        ] },
        { cue: 'Sans l’app de la gare, les voyageurs ne peuvent pas acheter de billets sur leur natel.', sentence: 'Ohne diese App kann ich auf dem Handy keine ___ kaufen.', gaps: [
          { answer: 'Fahrkarten', hint: 'Ce qu’on achète pour avoir le droit de prendre le train.', variants: ['Tickets', 'Billette', 'Billetts'] },
        ] },
        { cue: 'Nora veut réviser des mots d’allemand dans le bus. Utilise la structure du but et lernen + können.', sentence: 'Ich nutze die App, ___ ich im Bus Vokabeln ___.', gaps: [
          { answer: 'damit', hint: 'Formule le but avec la conjonction du rappel.' },
          { answer: 'lernen kann', hint: 'Après damit, le verbe conjugué suit l’infinitif.' },
        ] },
        { cue: 'Eli explique l’utilité de son app météo. Termine avec la forme correcte de hören.', sentence: 'Sie ist praktisch, weil ich dort den Wetterbericht ___.', gaps: [
          { answer: 'höre', hint: 'Avec ich, hören prend la terminaison -e.' },
        ] },
        { cue: 'Tu cherches des infos pour un exposé. Complète avec recherchieren et zu.', sentence: 'Diese App hilft mir, Informationen ___.', gaps: [
          { answer: 'zu recherchieren', hint: 'Pour ce verbe, zu se place devant l’infinitif.' },
        ] },
        { cue: 'Écris l’action prendre des photos avec Fotos et machen. Pense à zu.', sentence: 'Diese App hilft mir, bessere ___.', gaps: [
          { answer: 'Fotos zu machen', hint: 'Garde Fotos devant le groupe avec zu.' },
        ] },
        { cue: 'Sans cette app, il ne peut pas regarder de films en streaming.', sentence: 'Ohne diese App kann er keine Filme ___.', gaps: [
          { answer: 'streamen', hint: 'Cherche le verbe proche de l’anglais.' },
        ] },
        { cue: 'Donne la raison avec le verbe können. L’action est déjà indiquée.', sentence: 'Die App ist nützlich, weil wir schnell ein Tutorial finden ___.', gaps: [
          { answer: 'können', hint: 'Wir → le verbe conjugué termine la subordonnée.' },
        ] },
        { cue: 'Fatima télécharge de nouveaux jeux. Utilise herunterladen et zu avec hilft.', sentence: 'Die App hilft mir, neue Spiele ___.', gaps: [
          { answer: 'herunterzuladen', hint: 'Le verbe est séparable. Insère zu entre herunter et laden.' },
        ] },
        { cue: 'Hugo utilise l’app du journal pour pouvoir lire la presse en voyage. Complète avec können.', sentence: 'Ich nutze die App, damit ich unterwegs Zeitung lesen ___.', gaps: [
          { answer: 'kann', hint: 'Le verbe conjugué correspond à ich.' },
        ] },
      ],
    },
  },
  {
    id: 'handygeschichte',
    menuLabel: 'Récit',
    titleDe: 'Eine Handygeschichte',
    titleFr: 'Lire un récit au prétérit',
    image: `${illustrations}/handygeschichte.webp`,
    kursbuch: 'ex. 4–5 p. 17 et bilan p. 22',
    arbeitsbuch: 'ex. 3 p. 17 et ex. 5 p. 22',
    objective: 'Tu suis un récit au passé et tu retrouves l’infinitif de verbes grâce au contexte.',
    rule: {
      title: 'Comprendre un verbe au prétérit',
      explanation: 'Le prétérit est un temps du passé qu’on rencontre dans les récits. Lis la phrase entière pour comprendre ce qui se passe, puis cherche l’infinitif du verbe.',
      examples: [
        { label: 'Un indice dans le verbe', rows: [
          { label: 'Dans le récit', cells: ['Mila', { text: 'wartete', label: 'attendait', tone: 'verb' }, 'am Bahnhof.'] },
          { label: 'Infinitif', cells: [{ text: 'warten', label: 'attendre', tone: 'tail' }] },
        ], note: 'Dans wartete, le début wart- vient de warten (attendre). Le -te final indique ici le passé.' },
        { label: 'Un indice dans la phrase', rows: [
          { label: 'Dans le récit', cells: ['Das Handy', { text: 'lag', tone: 'verb' }, 'auf dem Sitz.'] },
          { label: 'Infinitif', cells: [{ text: 'liegen', label: 'être posé', tone: 'tail' }] },
        ], note: 'Auf dem Sitz veut dire « sur le siège ». Cet indice montre où était le natel et t’aide à comprendre que lag signifie « était posé ».' },
        { label: 'Un verbe en deux morceaux', rows: [
          { label: 'Dans le récit', cells: ['Eli', { text: 'rief', label: 'verbe', tone: 'verb' }, 'seine Freundin', { text: 'an.', label: 'particule', tone: 'tail' }] },
          { label: 'Infinitif', cells: [{ text: 'anrufen', label: 'appeler', tone: 'tail' }] },
        ], note: 'La particule an va avec rief. À l’infinitif, elle revient au début du verbe.' },
      ],
      links: [
        { label: 'Le prétérit', href: '/theorie/conjugaison/preterit/' },
        { label: 'Les verbes à particule dans la phrase', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Ein leerer Akku',
      instruction: 'Lis le récit. Complète avec un indice du texte ou avec l’infinitif demandé.',
      context: [
        { label: 'Am Bahnhof', text: 'Noor fuhr mit dem Zug nach Yverdon. Sie wollte Lara am Bahnhof treffen. Als sie ankam, ging ihr Handy aus. Der Akku war leer. Sie suchte eine Steckdose, fand aber keine.' },
        { label: 'Die Nachricht', text: 'Am Schalter lag ein Zettel mit Noors Namen. Darauf stand «Ich warte beim Kiosk.» Er war von Lara. Noor las die Nachricht und ging zum Kiosk.' },
        { label: 'Beim Kiosk', text: 'Dort traf sie Lara. Lara gab ihr ein Ladekabel. Im Café konnten sie das Handy aufladen. Danach rief Noor ihre Mutter an.' },
      ],
      items: [
        { cue: 'Avec quel moyen de transport Noor a-t-elle rejoint Yverdon ?', sentence: 'Noor kam mit dem ___ an.', gaps: [
          { answer: 'Zug', hint: 'Cherche mit dem dans la première phrase.' },
        ] },
        { cue: 'Pourquoi n’a-t-elle pas pu téléphoner en arrivant ?', sentence: 'Sie konnte nicht telefonieren, weil der ___ leer war.', gaps: [
          { answer: 'Akku', hint: 'Quel élément du natel était à plat ?', variants: ['Handyakku'] },
        ] },
        { cue: 'À quel endroit Lara attendait-elle ? Mets le lieu au singulier.', sentence: 'Lara wartete beim ___.', gaps: [
          { answer: 'Kiosk', hint: 'Relis ce qui était écrit sur le billet.' },
        ] },
        { cue: 'Quel objet a permis de résoudre le problème ? Reprends le mot du texte.', sentence: 'Mit dem ___ konnte Noor ihr Handy aufladen.', gaps: [
          { answer: 'Ladekabel', hint: 'L’objet que Lara lui a donné sert à recharger le natel.' },
        ] },
        { cue: 'Infinitif de fuhr. Repère l’indice mit dem Zug.', sentence: 'Noor wollte mit dem Zug nach Yverdon ___.', gaps: [
          { answer: 'fahren', hint: 'Le verbe signifie se déplacer avec un moyen de transport.' },
        ] },
        { cue: 'Infinitif de ankam. Identifie le moment dans le récit.', sentence: 'Noor sollte um zehn Uhr in Yverdon ___.', gaps: [
          { answer: 'ankommen', hint: 'À l’infinitif, rattache an au début.' },
        ] },
        { cue: 'Infinitif de ging … aus. Garde la particule.', sentence: 'Bei einem leeren Akku kann das Handy ___.', gaps: [
          { answer: 'ausgehen', hint: 'Dans la scène, le natel s’éteint.' },
        ] },
        { cue: 'Infinitif de fand. Noor cherchait une prise, sans succès.', sentence: 'Sie konnte keine Steckdose ___.', gaps: [
          { answer: 'finden', hint: 'Suchte indique la recherche. Fand dit si la recherche a abouti.' },
        ] },
        { cue: 'Infinitif de lag. Le billet était posé au guichet.', sentence: 'Der Zettel sollte am Schalter ___.', gaps: [
          { answer: 'liegen', hint: 'Quel verbe décrit la position d’un objet posé ?' },
        ] },
        { cue: 'Infinitif de las. Que fait-on pour comprendre le billet écrit ?', sentence: 'Noor konnte Laras Nachricht auf Papier ___.', gaps: [
          { answer: 'lesen', hint: 'L’indice Nachricht désigne ici un message écrit.' },
        ] },
        { cue: 'Infinitif de traf. L’action avait été prévue avant le trajet.', sentence: 'Noor wollte Lara am Bahnhof ___.', gaps: [
          { answer: 'treffen', hint: 'Elle voulait retrouver Lara en personne.' },
        ] },
        { cue: 'Infinitif de rief … an. Reconstitue tout le verbe.', sentence: 'Später konnte Noor ihre Mutter ___.', gaps: [
          { answer: 'anrufen', hint: 'Rattache la particule an à l’infinitif de rief.' },
        ] },
      ],
    },
  },
  {
    id: 'netz',
    menuLabel: 'En ligne',
    titleDe: 'Spuren und Ärger im Netz',
    titleFr: 'Traces et problèmes en ligne',
    image: `${illustrations}/netz.webp`,
    kursbuch: 'ex. 6–7 p. 18 et ex. 8a–d p. 19',
    arbeitsbuch: 'ex. 4–5 p. 18',
    objective: 'Tu expliques ce que quelqu’un a partagé en ligne et tu comprends comment réagir à un problème.',
    rule: {
      title: 'Des expressions pour parler d’Internet',
      explanation: 'Pour dire avec qui tu partages une photo, utilise ein Foto mit … teilen. Pour réagir à un problème en ligne, choisis une réponse adaptée à ce qui se passe.',
      examples: [
        { label: 'Partager une photo', rows: [
          { label: 'Mettre en ligne', cells: ['Mara hat ein Foto', { text: 'ins Netz gestellt.', label: 'mis en ligne', tone: 'tail' }] },
          { label: 'Partager avec des amis', cells: ['Mara hat ein Foto nur mit Freunden', { text: 'geteilt.', label: 'partagé', tone: 'tail' }] },
        ], note: 'Nur mit Freunden veut dire « seulement avec des amis » et précise qui peut voir la photo.' },
        { label: 'Réagir à des commentaires', rows: [
          { label: 'Le problème', cells: ['Jemand schreibt', { text: 'gemeine Kommentare', label: 'commentaires méchants', tone: 'accusative' }, 'unter mein Video.'] },
          { label: 'Bloquer la personne', cells: ['Ich kann die Person', { text: 'blockieren.', label: 'bloquer', tone: 'tail' }] },
          { label: 'Demander de l’aide', cells: ['Ich kann eine Lehrperson', { text: 'um Hilfe bitten.', label: 'demander de l’aide', tone: 'tail' }] },
        ] },
        { label: 'Vérifier une information', rows: [
          { label: 'Un message dans le groupe', cells: ['Ich lese im Chat, dass wir morgen einen Test schreiben.'] },
          { label: 'Vérifier', cells: ['Stimmt das?', 'Ich frage die Lehrerin.'] },
        ], note: 'Pour dire que tu vérifies un message, tu peux utiliser eine Nachricht prüfen.' },
      ],
    },
    exercise: {
      title: 'Que s’est-il passé en ligne ?',
      instruction: 'Lis la situation, puis complète l’action, sa conséquence ou le conseil.',
      context: [
        { label: 'Romy', text: 'Romy hat ein Foto vom Turnier in der Gruppe geteilt. Nur die anderen aus ihrer Mannschaft können es sehen.' },
        { label: 'Dario', text: 'Unter seinem Video stehen gemeine Kommentare. Eine Person schickt ihm immer wieder solche Nachrichten. Dario möchte Hilfe.' },
        { label: 'Im Klassenchat', text: 'Im Chat steht, dass morgen kein Unterricht ist. Auf der Website der Schule steht nichts dazu. Zoe fragt ihre Lehrerin.' },
      ],
      items: [
        { cue: 'Qui voit la photo de Romy ? Complète avec le mot du texte qui désigne l’équipe.', sentence: 'Nur Romys ___ kann das Foto sehen.', gaps: [
          { answer: 'Mannschaft', hint: 'Relis qui était dans le groupe.' },
        ] },
        { cue: 'Romy explique avec qui elle partage son image. Utilise teilen au présent.', sentence: 'Ich ___ das Foto nur mit meiner Mannschaft.', gaps: [
          { answer: 'teile', hint: 'Conjugue teilen avec ich.' },
        ] },
        { cue: 'Une photo est disponible en ligne. Termine l’expression ins Netz stellen.', sentence: 'Kai hat das Foto ins Netz ___.', gaps: [
          { answer: 'gestellt', hint: 'Hat appelle ici le participe de stellen.' },
        ] },
        { cue: 'Retrouve les mots qui décrivent le contenu sous la vidéo de Dario.', sentence: 'Unter Darios Video stehen gemeine ___.', gaps: [
          { answer: 'Kommentare', hint: 'Ce sont les réactions écrites sous la vidéo.' },
        ] },
        { cue: 'Dario veut empêcher cette personne de lui envoyer d’autres messages.', sentence: 'Dario möchte diese Person ___.', gaps: [
          { answer: 'blockieren', hint: 'Le mot ressemble à « bloquer ».' },
        ] },
        { cue: 'Dario demande de l’aide à ses parents. Complète l’expression avec um.', sentence: 'Dario bittet seine Eltern um ___.', gaps: [
          { answer: 'Hilfe', hint: 'Reprends l’expression um … bitten.' },
        ] },
        { cue: 'Une autre personne publie régulièrement des commentaires. Utilise posten.', sentence: 'Er ___ fast jeden Tag einen Kommentar.', gaps: [
          { answer: 'postet', hint: 'Le sujet er commande la troisième personne du singulier.' },
        ] },
        { cue: 'Avant de transmettre le message sur les cours, Zoe veut vérifier l’information.', sentence: 'Zoe möchte die Nachricht zuerst ___.', gaps: [
          { answer: 'prüfen', hint: 'Demander à l’enseignante lui permet de vérifier.', variants: ['überprüfen', 'kontrollieren', 'checken'] },
        ] },
        { cue: 'Donne le nom général des informations personnelles à protéger.', sentence: 'Man soll seine persönlichen ___ schützen.', gaps: [
          { answer: 'Daten', hint: 'Dans le chapitre, le mot « données » s’emploie au pluriel.', variants: ['Informationen'] },
        ] },
        { cue: 'Elle a supprimé l’image de son profil. Complète avec le participe de löschen.', sentence: 'Sie hat das Foto von ihrem Profil ___.', gaps: [
          { answer: 'gelöscht', hint: 'À quoi ressemble le participe de machen ?' },
        ] },
        { cue: 'Pour s’entraîner avant la présentation, les élèves regardent un mode d’emploi en vidéo en ligne.', sentence: 'Vor dem Referat sehen wir uns ein ___ an.', gaps: [
          { answer: 'Tutorial', hint: 'C’est une vidéo qui montre comment faire.', variants: ['Lernvideo', 'Erklärvideo', 'Anleitungsvideo', 'Video'] },
        ] },
        { cue: 'La sécurité du compte est importante. Lina modifie son code d’accès.', sentence: 'Lina hat ihr Passwort ___.', gaps: [
          { answer: 'geändert', hint: 'Cherche le participe du verbe qui signifie « modifier ».', variants: ['gewechselt'] },
        ] },
      ],
    },
  },
  {
    id: 'statt',
    menuLabel: 'Alternatives',
    titleDe: 'Statt … zu …',
    titleFr: 'Exprimer ce qu’on fait à la place',
    image: `${illustrations}/statt.webp`,
    kursbuch: 'ex. 8e–f p. 19 et bilan p. 22',
    arbeitsbuch: 'ex. 6 p. 19',
    objective: 'Tu relies deux actions de la même personne avec statt ou anstatt et tu places correctement les verbes.',
    rule: {
      title: 'Dire « au lieu de » avec statt … zu',
      explanation: 'Statt ou anstatt introduit l’action qu’on laisse de côté. Termine le groupe par le verbe à l’infinitif avec zu.',
      examples: [
        { label: 'Où mettre zu ?', rows: [
          { label: 'Verbe simple', cells: ['Ich telefoniere,', { text: 'statt', label: 'au lieu de' }, 'eine Nachricht', { text: 'zu schreiben.', label: 'zu + infinitif', tone: 'tail' }] },
          { label: 'Verbe séparable', cells: ['Ich streame den Film,', { text: 'anstatt', label: 'au lieu de' }, 'ihn', { text: 'herunterzuladen.', label: 'herunter + zu + laden', tone: 'tail' }] },
        ], note: 'Avec un verbe séparable, écris zu entre la particule et le verbe. Le tout forme un seul mot.' },
        { label: 'Quand statt ouvre la phrase', rows: [
          { label: 'Groupe au début', cells: [{ text: 'Statt zu chatten,', label: 'au lieu de chatter', tone: 'time' }, { text: 'rufe', label: 'verbe conjugué', tone: 'verb' }, { text: 'ich', label: 'sujet', tone: 'nominative' }, 'meinen Freund', { text: 'an.', label: 'particule', tone: 'tail' }] },
        ], note: 'Place le verbe conjugué juste après la virgule, puis écris le sujet.' },
      ],
      links: [
        { label: 'Les infinitives avec zu', href: '/theorie/syntaxe/les-infinitives/' },
        { label: 'La place du verbe principal', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Une action à la place d’une autre',
      instruction: 'Complète l’alternative avec le verbe donné. Si le groupe commence la phrase, vérifie l’ordre après la virgule.',
      items: [
        { cue: 'Action choisie → écrire un message. Action écartée → téléphoner (telefonieren).', sentence: 'Ich schreibe eine Nachricht, statt ___.', gaps: [
          { answer: 'zu telefonieren', hint: 'Avec le verbe simple, zu s’écrit devant l’infinitif.' },
        ] },
        { cue: 'Action choisie → parler en personne. Action écartée → envoyer un mail (mailen).', sentence: 'Wir sprechen persönlich, anstatt ___.', gaps: [
          { answer: 'zu mailen', hint: 'Laisse l’action écartée à l’infinitif, avec zu.' },
        ] },
        { cue: 'Action choisie → partager au sein de la famille. Action écartée → publier (posten).', sentence: 'Wir teilen die Fotos in der Familie, ___ sie öffentlich ___.', gaps: [
          { answer: 'statt', hint: 'Choisis le mot qui signifie « au lieu de ».', variants: ['anstatt'] },
          { answer: 'zu posten', hint: 'Termine le groupe avec zu et l’infinitif.' },
        ] },
        { cue: 'Action écartée → regarder la vidéo (ansehen). Elle choisit de lire le texte.', sentence: 'Lina liest den Text, statt sich das Video ___.', gaps: [
          { answer: 'anzusehen', hint: 'Insère zu entre an et sehen.' },
        ] },
        { cue: 'Action écartée → télécharger le film (herunterladen). On choisit le streaming.', sentence: 'Wir streamen den Film, statt ihn ___.', gaps: [
          { answer: 'herunterzuladen', hint: 'Herunterladen est séparable. Le groupe s’écrit en un seul mot.' },
        ] },
        { cue: 'Action écartée → appeler (anrufen). Je demande à mon ami par message.', sentence: 'Ich frage ihn per Nachricht, anstatt ihn ___.', gaps: [
          { answer: 'anzurufen', hint: 'Rassemble an, zu et rufen.' },
        ] },
        { cue: 'Elle envoie un message vocal plutôt que de taper un message (tippen).', sentence: 'Statt eine Nachricht ___, verschickt Ana eine Sprachnachricht.', gaps: [
          { answer: 'zu tippen', hint: 'Zu reste devant ce verbe simple.' },
        ] },
        { cue: 'Il prend des photos plutôt que d’enregistrer une vidéo (aufnehmen).', sentence: 'Anstatt ein Video ___, macht Leo Fotos.', gaps: [
          { answer: 'aufzunehmen', hint: 'Sépare mentalement aufnehmen en auf et nehmen, puis place zu.' },
        ] },
        { cue: 'Nous lisons le journal plutôt que de regarder un tutoriel. Écris « nous lisons » après la virgule.', sentence: 'Statt ein Tutorial anzusehen, ___ die Zeitung.', gaps: [
          { answer: 'lesen wir', hint: 'Le groupe avec statt occupe déjà la première place.' },
        ] },
        { cue: 'Lina va à la bibliothèque. Commence la principale avec gehen et Lina.', sentence: 'Anstatt im Netz zu recherchieren, ___ in die Bibliothek.', gaps: [
          { answer: 'geht Lina', hint: 'Après la virgule, place d’abord le verbe conjugué.' },
        ] },
        { cue: 'Je lis un message au lieu de bavarder en ligne. Commence la principale avec lesen et ich.', sentence: '___ zu chatten, ___ eine Nachricht.', gaps: [
          { answer: 'Statt', hint: 'Écris la conjonction au début.', variants: ['Anstatt'] },
          { answer: 'lese ich', hint: 'L’infinitive vient déjà avant le verbe conjugué.' },
        ] },
        { cue: 'Tu veux connaître la réponse. Tu demandes à ta sœur. Commence la principale avec fragen et ich.', sentence: 'Statt die Antwort im Netz zu suchen, ___ meine Schwester.', gaps: [
          { answer: 'frage ich', hint: 'Le groupe initial remplit la première position.' },
        ] },
      ],
    },
  },
  {
    id: 'computerhilfe',
    menuLabel: 'Aide technique',
    titleDe: 'Was soll ich jetzt machen?',
    titleFr: 'Demander de l’aide et donner un conseil',
    image: `${illustrations}/computerhilfe.webp`,
    kursbuch: 'ex. 9 p. 20',
    arbeitsbuch: 'ex. 7 p. 19, ex. 8 p. 20 et ex. 3 p. 22',
    objective: 'Tu nommes le matériel concerné, tu ouvres un échange et tu proposes une solution adaptée.',
    rule: {
      title: 'Demander de l’aide et proposer un conseil',
      explanation: 'Dans un dialogue, une personne dit ce qui ne marche plus, puis pose une question. L’autre indique ce qu’on peut essayer ou vérifier.',
      examples: [
        { label: 'Demander de l’aide', rows: [
          { label: 'Décrire le souci', cells: ['Mein Bildschirm bleibt schwarz.'] },
          { label: 'Demander quoi faire', cells: [{ text: 'Was soll ich jetzt machen?', label: 'que dois-je faire ?' }] },
          { label: 'Demander de montrer', cells: ['Kannst du mir das bitte', { text: 'zeigen?', label: 'montrer', tone: 'tail' }] },
        ] },
        { label: 'Donner un conseil', rows: [
          { label: 'D’abord', cells: [{ text: 'Zuerst', label: 'première étape', tone: 'time' }, { text: 'kontrollierst', label: 'verbe conjugué', tone: 'verb' }, { text: 'du', label: 'sujet', tone: 'nominative' }, 'das Kabel.'] },
          { label: 'Le mieux à faire', cells: [{ text: 'Am besten', label: 'le mieux est de', tone: 'time' }, { text: 'schaust', label: 'verbe conjugué', tone: 'verb' }, { text: 'du', label: 'sujet', tone: 'nominative' }, 'im Papierkorb', { text: 'nach.', label: 'particule', tone: 'tail' }] },
          { label: 'Proposer d’essayer', cells: ['Probier es mal mit', 'einer anderen Maus.'] },
        ], note: 'Après Zuerst ou Am besten, place le verbe conjugué avant le sujet.' },
        { label: 'Nommer le matériel', rows: [
          { label: 'Écrire', cells: ['die Tastatur'] },
          { label: 'Se faire entendre', cells: ['das Mikrofon'] },
          { label: 'Voir l’autre personne', cells: ['die Webcam'] },
        ] },
      ],
      links: [
        { label: 'La place du verbe principal', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
        { label: 'Les questions', href: '/theorie/syntaxe/les-questions/' },
      ],
    },
    exercise: {
      title: 'Au secours, ça ne fonctionne plus !',
      instruction: 'Complète le nom du matériel ou la réplique. Utilise la planche quand la position est indiquée.',
      supportImage: {
        src: `${illustrations}/computerhilfe-planche.webp`,
        alt: 'En haut de gauche à droite, un écran sur pied, des touches pour écrire et un boîtier avec molette pour cliquer. En bas, un appareil sur pied pour enregistrer la voix, une petite caméra de visioconférence et un appareil d’où sort une feuille.',
        caption: 'Observe la planche du matériel informatique.',
        width: 960,
        height: 640,
      },
      items: [
        { cue: 'En haut à gauche. L’ordinateur tourne, mais son écran reste noir.', sentence: 'Ist der ___ denn an? Ich sehe gar nichts.', gaps: [
          { answer: 'Bildschirm', hint: 'L’écran de l’ordinateur.', variants: ['Monitor'] },
        ] },
        { cue: 'En haut au milieu. Les touches ne réagissent plus.', sentence: 'Meine ___ reagiert nicht. Ich kann nichts schreiben.', gaps: [
          { answer: 'Tastatur', hint: 'On s’en sert pour écrire sur l’ordinateur.' },
        ] },
        { cue: 'En haut à droite. La molette ne fonctionne plus.', sentence: 'Die ___ reagiert nicht. Ich kann nichts anklicken.', gaps: [
          { answer: 'Maus', hint: 'Elle permet de déplacer le curseur.' },
        ] },
        { cue: 'En bas à gauche. On voit Milo en appel vidéo, mais sa voix est inaudible.', sentence: 'Milo, ist dein ___ an? Wir können dich nicht hören.', gaps: [
          { answer: 'Mikrofon', hint: 'L’appareil capte la voix.', variants: ['Mikrophon', 'Mikro'] },
        ] },
        { cue: 'En bas au milieu. Le son marche, mais la classe ne voit pas Ida.', sentence: 'Ida, die anderen können dich nicht sehen. Ist deine ___ an?', gaps: [
          { answer: 'Webcam', hint: 'La petite caméra sert à la visioconférence.', variants: ['Kamera'] },
        ] },
        { cue: 'En bas à droite. Il ne reste plus de papier pour obtenir une copie du document.', sentence: 'Im ___ ist kein Papier mehr.', gaps: [
          { answer: 'Drucker', hint: 'L’appareil qui fait sortir le document sur du papier.' },
        ] },
        { cue: 'La personne a effacé un fichier par erreur. Où peut-elle regarder pour le retrouver ?', sentence: 'Schau zuerst im ___ nach.', gaps: [
          { answer: 'Papierkorb', hint: 'Les fichiers supprimés y sont souvent placés.' },
        ] },
        { cue: 'Demande à Lia de te montrer comment ouvrir le fichier. Utilise zeigen.', sentence: 'Kannst du mir ___, wie man die Datei öffnet?', gaps: [
          { answer: 'zeigen', hint: 'Avec kannst, l’autre verbe reste à l’infinitif.' },
        ] },
        { cue: 'L’ordinateur ne réagit plus. Demande ce que tu dois faire maintenant. Utilise sollen.', sentence: 'Was ___ ich jetzt machen?', gaps: [
          { answer: 'soll', hint: 'C’est le verbe de la question Was … ich jetzt machen?' },
        ] },
        { cue: 'On commence par vérifier le câble. Utilise le verbe kontrollieren conjugué et du.', sentence: 'Zuerst ___ das Kabel.', gaps: [
          { answer: 'kontrollierst du', hint: 'Zuerst est à la première place. Fais suivre le verbe par du.' },
        ] },
        { cue: 'La souris est en panne. Tu conseilles d’essayer avec une autre. Complète Probier es mal …', sentence: 'Probier es mal ___ einer anderen Maus.', gaps: [
          { answer: 'mit', hint: 'La préposition correspond à « avec ».' },
        ] },
        { cue: 'Le personnage ne peut plus se connecter à Internet. Utilise le nom du chapitre pour « accès à Internet ».', sentence: 'Wir haben hier keinen ___.', gaps: [
          { answer: 'Internetzugang', hint: 'C’est un nom composé de Internet et de « accès ».', variants: ['Internetanschluss'] },
        ] },
      ],
    },
  },
  {
    id: 'passiv',
    menuLabel: 'Passif',
    titleDe: 'Das meldet der Computer',
    titleFr: 'Décrire ce qui se passe avec le passif',
    image: `${illustrations}/passiv.webp`,
    kursbuch: 'ex. 10 p. 20 et bilan p. 22',
    arbeitsbuch: 'ex. 9 p. 20 et ex. 4 p. 22',
    objective: 'Tu construis des messages qui indiquent ce qui arrive à un fichier, à un appareil ou à des données.',
    rule: {
      title: 'Le passif dans un message d’ordinateur',
      explanation: 'Au passif, tu annonces ce qui arrive à un document ou à un appareil. Utilise wird pour un sujet au singulier comme das Dokument, ou werden pour un sujet au pluriel comme die Dokumente. Place le participe passé à la fin.',
      examples: [
        { label: 'Un document ou plusieurs', rows: [
          { label: 'Un document', cells: [{ text: 'Das Dokument', label: 'sujet singulier', tone: 'nominative' }, { text: 'wird', label: 'verbe conjugué', tone: 'verb' }, 'jetzt', { text: 'gedruckt.', label: 'participe passé', tone: 'tail' }] },
          { label: 'Des documents', cells: [{ text: 'Die Dokumente', label: 'sujet pluriel', tone: 'nominative' }, { text: 'werden', label: 'verbe conjugué', tone: 'verb' }, 'jetzt', { text: 'gedruckt.', label: 'participe passé', tone: 'tail' }] },
        ], note: 'Gedruckt (« imprimé ») garde la même forme dans les deux phrases.' },
        { label: 'Repérer le nouveau sujet', rows: [
          { label: 'Phrase active', cells: [{ text: 'Die Klasse', label: 'sujet', tone: 'nominative' }, { text: 'schaltet', label: 'verbe conjugué', tone: 'verb' }, { text: 'den Bildschirm', label: 'complément direct', tone: 'accusative' }, { text: 'aus.', label: 'particule', tone: 'tail' }] },
          { label: 'Phrase passive', cells: [{ text: 'Der Bildschirm', label: 'sujet', tone: 'nominative' }, { text: 'wird', label: 'verbe conjugué', tone: 'verb' }, { text: 'ausgeschaltet.', label: 'participe passé', tone: 'tail' }] },
        ], note: 'Au passif, l’écran devient le sujet. Den Bildschirm devient der Bildschirm.' },
        { label: 'Trouver le participe', rows: [
          { label: 'Imprimer', cells: ['drucken', { text: 'gedruckt', label: 'ge + druckt', tone: 'tail' }] },
          { label: 'Éteindre', cells: ['ausschalten', { text: 'ausgeschaltet', label: 'aus + ge + schaltet', tone: 'tail' }] },
          { label: 'Copier', cells: ['kopieren', { text: 'kopiert', label: 'verbe en -ieren', tone: 'tail' }] },
          { label: 'Retoucher', cells: ['bearbeiten', { text: 'bearbeitet', label: 'préfixe be-', tone: 'tail' }] },
        ], note: 'Le participe est le même qu’au passé composé. Pour une forme comme aufgenommen, tu peux vérifier dans le Wortschatzheft.' },
      ],
      links: [
        { label: 'Le passif au présent', href: '/theorie/syntaxe/le-passif/' },
        { label: 'Former le participe passé', href: '/theorie/conjugaison/passe-compose/' },
      ],
    },
    exercise: {
      title: 'Les messages de l’ordinateur',
      instruction: 'Complète le passif au présent. Utilise le verbe indiqué pour le participe.',
      items: [
        { cue: 'Le logiciel est en train d’enregistrer la vidéo (speichern).', sentence: 'Das Video ___ gerade ___.', gaps: [
          { answer: 'wird', hint: 'Le sujet désigne une seule vidéo.' },
          { answer: 'gespeichert', hint: 'Speichern est régulier. Forme son participe.' },
        ] },
        { cue: 'Le logiciel est en train d’enregistrer les vidéos (speichern).', sentence: 'Die Videos ___ gerade ___.', gaps: [
          { answer: 'werden', hint: 'Le sujet est au pluriel.' },
          { answer: 'gespeichert', hint: 'Le participe garde la même forme au pluriel.' },
        ] },
        { cue: 'Le journal de la classe est imprimé (drucken).', sentence: 'Die Schülerzeitung ___ heute ___.', gaps: [
          { answer: 'wird', hint: 'Le journal de la classe est au singulier.' },
          { answer: 'gedruckt', hint: 'Ajoute ge au début du participe de drucken.' },
        ] },
        { cue: 'Plusieurs fichiers sont copiés sur un autre ordinateur (kopieren).', sentence: 'Die Dateien ___ auf den anderen Computer ___.', gaps: [
          { answer: 'werden', hint: 'Dateien désigne plusieurs fichiers.' },
          { answer: 'kopiert', hint: 'Les verbes en -ieren forment leur participe sans ge-.' },
        ] },
        { cue: 'Le navigateur télécharge le document (herunterladen). Le message indique ce qui arrive au document.', sentence: 'Das Dokument ___ im Browser ___.', gaps: [
          { answer: 'wird', hint: 'Accorde werden avec das Dokument.' },
          { answer: 'heruntergeladen', hint: 'Le participe de laden est geladen. Conserve herunter devant.' },
        ] },
        { cue: 'Le groupe enregistre deux podcasts (aufnehmen).', sentence: 'Zwei Podcasts ___ im Musikzimmer ___.', gaps: [
          { answer: 'werden', hint: 'Le nombre zwei indique le pluriel.' },
          { answer: 'aufgenommen', hint: 'Le participe de nehmen est genommen. Ajoute la particule.' },
        ] },
        { cue: 'On efface maintenant le commentaire (löschen).', sentence: 'Der Kommentar ___ jetzt ___.', gaps: [
          { answer: 'wird', hint: 'Le sujet est der Kommentar.' },
          { answer: 'gelöscht', hint: 'Forme le participe régulier en ge-.' },
        ] },
        { cue: 'Toute l’équipe modifie les photos pour le journal (bearbeiten).', sentence: 'Die Fotos ___ für die Zeitung ___.', gaps: [
          { answer: 'werden', hint: 'Le sujet de ce message est die Fotos, au pluriel.' },
          { answer: 'bearbeitet', hint: 'Le préfixe be- de bearbeiten reste attaché.' },
        ] },
        { cue: 'L’app compte automatiquement les pas (zählen).', sentence: 'Die Schritte ___ automatisch ___.', gaps: [
          { answer: 'werden', hint: 'Combien de pas le sujet désigne-t-il ?' },
          { answer: 'gezählt', hint: 'Cherche le participe de zählen.' },
        ] },
        { cue: 'Les élèves envoient les messages depuis leur natel (verschicken).', sentence: 'Die Nachrichten ___ mit dem Handy ___.', gaps: [
          { answer: 'werden', hint: 'Repère le sujet du message. Mit dem Handy indique le moyen.' },
          { answer: 'verschickt', hint: 'Ver- reste attaché au début du participe.' },
        ] },
        { cue: 'Fais de den Bildschirm le sujet du message. Utilise ausschalten pour le participe.', sentence: '___ wird nach dem Film ___.', gaps: [
          { answer: 'Der Bildschirm', hint: 'Jusqu’ici, den Bildschirm était un complément. Il devient sujet.' },
          { answer: 'ausgeschaltet', hint: 'Place ge entre aus et le reste du participe.' },
        ] },
        { cue: 'Fais de den Papierkorb le sujet du message. Utilise leeren pour le participe.', sentence: '___ wird am Abend ___.', gaps: [
          { answer: 'Der Papierkorb', hint: 'Quel article masculin est au nominatif ?' },
          { answer: 'geleert', hint: 'Forme le participe de leeren.' },
        ] },
      ],
    },
  },
  {
    id: 'schule',
    menuLabel: 'École de demain',
    titleDe: 'Wie lernen wir in Zukunft?',
    titleFr: 'Donner son avis sur l’école de demain',
    image: `${illustrations}/schule.webp`,
    kursbuch: 'ex. 11 p. 21 et bilan p. 22',
    arbeitsbuch: 'ex. 10 p. 21',
    objective: 'Tu repères une prise de position et tu relies un avantage ou un inconvénient à un argument concret.',
    rule: {
      title: 'Donner son avis et expliquer pourquoi',
      explanation: 'Quand tu lis un avis, repère ce que la personne préfère, puis cherche la raison qu’elle donne. Pour compléter un argument, appuie-toi sur un exemple concret du témoignage.',
      examples: [
        { label: 'Repérer un avis', rows: [
          { label: 'Ce que je préfère', cells: ['Ich', { text: 'lerne lieber', label: 'je préfère apprendre', tone: 'verb' }, 'mit anderen im Klassenzimmer.'] },
          { label: 'Ma raison', cells: ['Wenn ich eine Frage habe, kann ich gleich mit der Lehrerin sprechen.'] },
        ], note: 'Lieber indique ici la préférence. La deuxième phrase explique l’intérêt d’être en classe.' },
        { label: 'Donner un avis', rows: [
          { label: 'À notre avis', cells: [{ text: 'Unserer Meinung nach', label: 'à notre avis', tone: 'time' }, { text: 'sind', label: 'verbe conjugué', tone: 'verb' }, 'Bücher im Unterricht wichtig.'] },
          { label: 'Je trouve que', cells: ['Ich finde,', { text: 'dass', label: 'que' }, 'ein Tablet im Unterricht praktisch', { text: 'ist.', label: 'verbe conjugué', tone: 'verb' }] },
        ], note: 'Après Unserer Meinung nach, place le verbe tout de suite. Après dass, le verbe conjugué termine le groupe.' },
        { label: 'Présenter un argument', rows: [
          { label: 'Un avantage', cells: ['Dafür spricht, dass man zu Hause in Ruhe arbeiten', { text: 'kann.', label: 'verbe conjugué', tone: 'verb' }] },
          { label: 'Un inconvénient', cells: ['Ein Nachteil ist, dass manche Schüler keinen Internetzugang', { text: 'haben.', label: 'verbe conjugué', tone: 'verb' }] },
        ], note: 'Dafür spricht, dass … signifie « Un point positif, c’est que… ». Ein Nachteil ist, dass … signifie « Un inconvénient, c’est que… ».' },
      ],
      links: [
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
        { label: 'La place du verbe principal', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Quel avenir pour les cours en ligne ?',
      instruction: 'Lis les avis. Complète avec l’indice du texte ou la structure demandée.',
      context: [
        { label: 'Lina', text: 'An zwei Tagen pro Woche möchte ich zu Hause lernen. Mein Schulweg ist lang. Mit der Lernplattform kann ich gleich anfangen und die Kommentare meiner Gruppe lesen.' },
        { label: 'Jan', text: 'Ich lerne lieber mit anderen im Klassenzimmer. Zu Hause funktioniert mein Internet oft nicht. In der Schule kann ich die Lehrerin direkt fragen.' },
        { label: 'Mila und Sam', text: 'Wir wollen Tablets für Fotos und kurze Tutorials benutzen. Bei langen Texten lesen wir lieber auf Papier. Auf dem Tablet gehen wir beim Lesen zu oft in andere Apps.' },
      ],
      items: [
        { cue: 'Pourquoi deux jours à la maison feraient gagner du temps à Lina ? Cherche le mot du témoignage.', sentence: 'Lina findet Online-Lernen praktisch, weil ihr ___ lang ist.', gaps: [
          { answer: 'Schulweg', hint: 'C’est le trajet entre la maison et l’école.' },
        ] },
        { cue: 'Grâce à quel outil Lina garde-t-elle le lien avec sa classe ?', sentence: 'Lina liest die Kommentare ihrer Gruppe auf der ___.', gaps: [
          { answer: 'Lernplattform', hint: 'C’est l’espace en ligne où le groupe travaille.', variants: ['Plattform'] },
        ] },
        { cue: 'Quel problème technique complique le travail de Jan à la maison ?', sentence: 'Jan lernt lieber in der Schule, weil sein ___ oft nicht funktioniert.', gaps: [
          { answer: 'Internet', hint: 'C’est ce qui lui permet de suivre le cours en ligne.', variants: ['Internetzugang', 'Internetanschluss', 'WLAN'] },
        ] },
        { cue: 'Quel support Mila et Sam préfèrent-ils quand les textes sont longs ?', sentence: 'Lange Texte lesen Mila und Sam lieber auf ___.', gaps: [
          { answer: 'Papier', hint: 'Cherche la phrase sur les textes longs.' },
        ] },
        { cue: 'Lina présente un argument en faveur des cours en ligne. Complète avec können conjugué.', sentence: 'Dafür spricht, dass ich sofort mit der Arbeit anfangen ___.', gaps: [
          { answer: 'kann', hint: 'Dans la subordonnée avec dass, place la forme correspondant à ich à la fin.' },
        ] },
        { cue: 'Jan présente l’absence de connexion comme un point faible. Écris le nom correspondant.', sentence: 'Ein ___ ist, dass das Internet manchmal nicht funktioniert.', gaps: [
          { answer: 'Nachteil', hint: 'Cherche le mot pour « inconvénient ».' },
        ] },
        { cue: 'Mila présente les tutoriels comme un point fort. Écris le nom correspondant.', sentence: 'Ein ___ ist, dass wir ein Tutorial noch einmal ansehen können.', gaps: [
          { answer: 'Vorteil', hint: 'Cherche le mot pour « avantage ».' },
        ] },
        { cue: 'Jan parle seul. Complète l’amorce « À mon avis » avec le mot manquant.', sentence: '___ Meinung nach ist der Kontakt in der Klasse wichtig.', gaps: [
          { answer: 'Meiner', hint: 'L’avis appartient à une seule personne qui parle pour elle-même.' },
        ] },
        { cue: 'Mila et Sam parlent ensemble. Complète « À notre avis » et place le verbe sein.', sentence: '___ Meinung nach ___ die Tablets für kurze Tutorials nützlich.', gaps: [
          { answer: 'Unserer', hint: 'C’est l’avis du groupe qui parle.' },
          { answer: 'sind', hint: 'Après l’amorce, conjugue sein avec die Tablets.' },
        ] },
        { cue: 'Mila précise son avis sur les textes longs. Relie les propositions et termine avec sein.', sentence: 'Ich finde, ___ Papier für lange Texte praktischer ___.', gaps: [
          { answer: 'dass', hint: 'Après ich finde, utilise le mot qui signifie « que ».' },
          { answer: 'ist', hint: 'Le verbe conjugué vient à la fin du groupe avec dass.' },
        ] },
        { cue: 'Jan apprécie la possibilité de poser des questions en classe. Termine avec le verbe können conjugué.', sentence: 'Dafür spricht, dass die Schüler Fragen direkt stellen ___.', gaps: [
          { answer: 'können', hint: 'Die Schüler est au pluriel.' },
        ] },
        { cue: 'Mila et Sam prennent position pour l’utilisation de tutoriels. Termine avec sollten et ansehen dans le bon ordre.', sentence: 'Wir finden, dass die Schüler kurze Tutorials im Unterricht ___.', gaps: [
          { answer: 'ansehen sollten', hint: 'Le verbe conjugué sollten se place à la fin après l’infinitif.' },
        ] },
      ],
    },
  },
];
