import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/11h-k5';

export const chapterElevenFivePractice: ChapterPart[] = [
  {
    id: 'traeume',
    menuLabel: 'Rêves',
    titleDe: 'Wovon träumst du?',
    titleFr: 'Parler de ses rêves',
    image: `${illustrations}/traeume.webp`,
    kursbuch: 'ex. 1 p. 45',
    arbeitsbuch: 'ex. 1 p. 45',
    objective: 'Tu exprimes le même souhait avec sich wünschen et träumen von.',
    rule: {
      title: 'Un rêve, deux façons de le dire',
      explanation: 'Pour dire « je voudrais », dis ich wünsche mir. Le pronom au datif change avec le sujet, par exemple du wünschst dir ou er wünscht sich. Ce que tu souhaites est à l’accusatif. Avec träumen, place von devant le nom et passe au datif.',
      examples: [
        {
          label: 'Un objet',
          rows: [
            { label: 'Je voudrais…', cells: ['Ich', { text: 'wünsche', label: 'verbe conjugué', tone: 'verb' }, { text: 'mir', label: 'pour moi', tone: 'dative' }, { text: 'einen Computer.', label: 'accusatif', tone: 'accusative' }] },
            { label: 'Je rêve de…', cells: ['Ich', { text: 'träume', label: 'verbe conjugué', tone: 'verb' }, { text: 'von einem Computer.', label: 'von + datif', tone: 'dative' }] },
          ],
          note: 'Le même nom masculin passe de einen à einem après von.',
        },
        {
          label: 'Un voyage',
          rows: [
            { label: 'Ton souhait', cells: ['Du wünschst', { text: 'dir', label: 'datif', tone: 'dative' }, { text: 'eine Reise.', label: 'accusatif', tone: 'accusative' }] },
            { label: 'Leur souhait', cells: ['Sie wünschen', { text: 'sich', label: 'datif', tone: 'dative' }, { text: 'eine Reise.', label: 'accusatif', tone: 'accusative' }] },
            { label: 'Notre rêve', cells: ['Wir träumen', { text: 'von einer Reise.', label: 'von + datif', tone: 'dative' }] },
          ],
          note: 'Pour « nous », dis wir wünschen uns. Pour « vous », dis ihr wünscht euch.',
        },
      ],
      links: [
        { label: 'Les verbes réfléchis', href: '/theorie/conjugaison/les-verbes-reflexifs/' },
        { label: 'Les cas', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
      ],
    },
    exercise: {
      title: 'Quatre images sur le mur des rêves',
      instruction: 'Aide-toi des images pour les sept premières phrases. Complète ensuite les autres souhaits.',
      supportImage: {
        src: `${illustrations}/traeume-planche.webp`,
        alt: 'En haut, un chiot brun à gauche et un vélo rouge à droite. En bas, une guitare à gauche et une plage au bord de la mer à droite.',
        caption: 'Lis chaque rangée de gauche à droite.',
        width: 960,
        height: 640,
      },
      items: [
        { cue: 'En haut à gauche. Utilise der Hund avec un article indéfini.', sentence: 'Ich wünsche ___ ___.', gaps: [
          { answer: 'mir', hint: 'Le souhait est pour moi. Utilise le datif de ich.' },
          { answer: 'einen Hund', hint: 'Le chien est ce que tu aimerais avoir. Quel est l’accusatif masculin de ein ?' },
        ] },
        { cue: 'En haut à gauche. Complète après von avec un article indéfini et le nom de l’animal.', sentence: 'Mila träumt von ___.', gaps: [
          { answer: 'einem Hund', hint: 'Après von, mets le nom masculin au datif.', variants: ['einem Welpen'] },
        ] },
        { cue: 'En haut à droite. Nomme le moyen de transport avec un article indéfini.', sentence: 'Was wünschst du ___? – ___!', gaps: [
          { answer: 'dir', hint: 'On interroge une seule personne avec du.' },
          { answer: 'Ein Fahrrad', hint: 'Le mot recherché est neutre et désigne un deux-roues sans moteur.', variants: ['Ein Velo', 'Ein Rad'] },
        ] },
        { cue: 'En haut à droite. Ajoute la préposition, l’article indéfini et le nom du véhicule.', sentence: 'Wir träumen ___.', gaps: [
          { answer: 'von einem Fahrrad', hint: 'Après träumen, utilise von et le datif neutre.', variants: ['von einem Velo', 'von einem Rad'] },
        ] },
        { cue: 'En bas à gauche. Nomme l’instrument avec un article indéfini.', sentence: 'Wir wünschen ___ ___.', gaps: [
          { answer: 'uns', hint: 'Le pronom doit correspondre à wir.' },
          { answer: 'eine Gitarre', hint: 'L’instrument a six cordes. Le nom est féminin.', variants: ['eine akustische Gitarre'] },
        ] },
        { cue: 'En bas à gauche. Ajoute la préposition, l’article indéfini et le nom de l’instrument.', sentence: 'Ihr träumt ___.', gaps: [
          { answer: 'von einer Gitarre', hint: 'Après von, le féminin eine prend un r.', variants: ['von einer akustischen Gitarre'] },
        ] },
        { cue: 'En bas à droite. Écris « de vacances à la mer », avec Ferien.', sentence: 'Noah träumt ___.', gaps: [
          { answer: 'von Ferien am Meer', hint: 'Commence par la préposition de träumen. Pour « à la mer », utilise am.' },
        ] },
        { cue: 'La classe voudrait une aventure. Utilise das Abenteuer avec un article indéfini.', sentence: 'Die Jugendlichen wünschen ___ ___.', gaps: [
          { answer: 'sich', hint: 'À la troisième personne, le pronom réfléchi est identique au singulier et au pluriel.' },
          { answer: 'ein Abenteuer', hint: 'À l’accusatif, l’article neutre reste identique au nominatif.' },
        ] },
        { cue: 'À vous deux, que souhaitez-vous ? Conjugue sich wünschen.', sentence: 'Was ___ ihr ___ zum Geburtstag?', gaps: [
          { answer: 'wünscht', hint: 'Le présent de ihr se termine ici par -t.' },
          { answer: 'euch', hint: 'Le souhait concerne les deux personnes auxquelles on parle.' },
        ] },
        { cue: 'Donne le mot composé qui désigne l’argent de poche.', sentence: 'Für das neue Handy wünsche ich mir mehr ___.', gaps: [
          { answer: 'Taschengeld', hint: 'Le mot finit par Geld. Imagine où tu ranges tes pièces.' },
        ] },
        { cue: 'Demande « De quoi rêves-tu ? » avec träumen.', sentence: '___ träumst du?', gaps: [
          { answer: 'Wovon', hint: 'Pour interroger sur une chose, ajoute la préposition de träumen à wo.' },
        ] },
        { cue: 'Réponds avec « d’un voyage en Suisse » en utilisant Reise.', sentence: 'Ich träume ___.', gaps: [
          { answer: 'von einer Reise in die Schweiz', hint: 'Reise est féminin. Après von, utilise le datif, puis indique la destination avec in die.' },
        ] },
      ],
    },
  },
  {
    id: 'gefuehle',
    menuLabel: 'Réactions',
    titleDe: 'Was für eine Überraschung!',
    titleFr: 'Réagir à un cadeau',
    image: `${illustrations}/gefuehle.webp`,
    kursbuch: 'ex. 2 p. 46',
    arbeitsbuch: 'ex. 2–3 p. 46 et ex. 1 p. 52',
    objective: 'Tu repères dans un témoignage qui a offert quoi et comment la personne a réagi.',
    rule: {
      title: 'Comment raconter ce qu’on a ressenti ?',
      explanation: 'Après ich war, donne ton état. Si c’est la situation qui t’a gêné, prends das comme sujet et précise à qui c’est arrivé avec mir. Pour raconter ce qui t’a fait plaisir, utilise sich freuen über.',
      examples: [
        {
          label: 'Heureux ou déçu ?',
          rows: [
            { label: 'Une joie', cells: ['Ich war', { text: 'total glücklich.', label: 'très heureux' }] },
            { label: 'Un espoir déçu', cells: ['Ich war', { text: 'ein bisschen enttäuscht.', label: 'un peu déçu' }] },
            { label: 'Une remarque vexante', cells: ['Ich war', { text: 'beleidigt.', label: 'vexé' }] },
          ],
          note: 'Enttäuscht signifie que tu espérais autre chose. Beleidigt signifie que tu as pris une remarque ou un geste comme une offense.',
        },
        {
          label: 'Gêne ou plaisir ?',
          rows: [
            { label: 'J’ai eu honte', cells: ['Das war', { text: 'mir', label: 'à moi', tone: 'dative' }, 'peinlich.'] },
            { label: 'Ça m’a fait plaisir', cells: ['Ich habe', { text: 'mich', label: 'pronom réfléchi', tone: 'accusative' }, { text: 'über die Karte', label: 'über + accusatif', tone: 'accusative' }, { text: 'gefreut.', label: 'participe passé', tone: 'tail' }] },
          ],
          note: 'Avec du, dis Das war dir peinlich ou Du hast dich gefreut.',
        },
      ],
      links: [
        { label: 'Les verbes réfléchis', href: '/theorie/conjugaison/les-verbes-reflexifs/' },
        { label: 'Les pronoms personnels', href: '/theorie/grammaire/les-pronoms-personnels/' },
      ],
    },
    exercise: {
      title: 'Sur le forum des anniversaires',
      instruction: 'Lis les messages. Retrouve les cadeaux, puis complète les réactions en allemand.',
      context: [
        { label: 'Mina', text: 'Zum Geburtstag habe ich von meinem Bruder zwei Konzertkarten bekommen. Meine Lieblingsband kommt endlich nach Bern! Ich bin vor Freude in die Luft gesprungen.' },
        { label: 'Ben', text: 'Ich wollte so gern einen Ring. Aber von meiner Tante bekam ich einen Gutschein. «Schon wieder so ein Ding!», sagte ich vor allen. Meine Tante sprach kein Wort mehr mit mir. Das war mir vor allen Leuten sehr unangenehm.' },
      ],
      items: [
        { cue: 'Qui a offert les billets à Mina ? Adapte le possessif pour parler de son frère.', sentence: 'Mina hat die Karten von ___ bekommen.', gaps: [
          { answer: 'ihrem Bruder', hint: 'Remplace le possessif de Mina par celui qui signifie « son » à elle. Après von, utilise le datif.' },
        ] },
        { cue: 'Quel cadeau Mina a-t-elle reçu ? Reprends le nombre et le nom composé.', sentence: 'Ihr Bruder hat ihr ___ geschenkt.', gaps: [
          { answer: 'zwei Konzertkarten', hint: 'Il lui a permis d’aller écouter son groupe préféré à deux.' },
        ] },
        { cue: 'Exprime la joie de Mina au parfait avec sich freuen.', sentence: 'Mina hat ___ über die Karten ___.', gaps: [
          { answer: 'sich', hint: 'À la troisième personne, quel pronom va avec freuen ?' },
          { answer: 'gefreut', hint: 'Construis le participe avec ge- et la terminaison -t.' },
        ] },
        { cue: 'Mina décrit son état. Traduis « vraiment heureuse » avec total.', sentence: 'Ich war ___!', gaps: [
          { answer: 'total glücklich', hint: 'Place le mot qui renforce l’adjectif en premier.' },
        ] },
        { cue: 'Qu’espérait recevoir Ben ? Nomme l’objet avec un article indéfini.', sentence: 'Ben hat sich ___ gewünscht.', gaps: [
          { answer: 'einen Ring', hint: 'Il espérait un bijou pour le doigt. Ring est masculin.' },
        ] },
        { cue: 'Quel cadeau a-t-il réellement reçu ? Utilise un article indéfini.', sentence: 'Ben hat ___ bekommen.', gaps: [
          { answer: 'einen Gutschein', hint: 'Le bon permet de choisir plus tard. Le nom est masculin.' },
        ] },
        { cue: 'Ben n’a pas reçu ce qu’il espérait. Écris « déçu ».', sentence: 'Zuerst war Ben ziemlich ___.', gaps: [
          { answer: 'enttäuscht', hint: 'Cherche l’adjectif pour un espoir qui ne se réalise pas.' },
        ] },
        { cue: 'Ben parle de sa gêne après sa remarque. Complète avec le pronom et l’adjectif.', sentence: 'Das war ___ wirklich ___.', gaps: [
          { answer: 'mir', hint: 'Ben dit « à moi » au datif.' },
          { answer: 'peinlich', hint: 'Il aurait préféré ne pas avoir dit cela devant tout le monde.' },
        ] },
        { cue: 'La tante prend la remarque comme une offense. Traduis « vexée ».', sentence: 'Seine Tante war ___.', gaps: [
          { answer: 'beleidigt', hint: 'Pense à une personne blessée par les paroles de quelqu’un.', variants: ['gekränkt'] },
        ] },
        { cue: 'Demande à Mina si les billets lui ont fait plaisir. Utilise sich freuen über.', sentence: 'Hast du ___ ___ die Karten gefreut?', gaps: [
          { answer: 'dich', hint: 'Ici, le pronom réfléchi correspond à du à l’accusatif.' },
          { answer: 'über', hint: 'Il s’agit de réagir à un cadeau déjà reçu.' },
        ] },
        { cue: 'Tu racontes la gêne de Ben. Remplace son prénom par le pronom.', sentence: 'Das war ___ peinlich.', gaps: [
          { answer: 'ihm', hint: 'Ben est masculin. Il faut dire « à lui ».' },
        ] },
        { cue: 'Les amis de Mina sont arrivés sans prévenir. Écris le nom de cet évènement inattendu.', sentence: 'Das war eine tolle ___!', gaps: [
          { answer: 'Überraschung', hint: 'Le nom féminin est de la famille de überraschen.' },
        ] },
      ],
    },
  },
  {
    id: 'schenken',
    menuLabel: 'Pronoms',
    titleDe: 'Wem schenkst du was?',
    titleFr: 'Placer les compléments dans le bon ordre',
    image: `${illustrations}/schenken.webp`,
    kursbuch: 'ex. 3 p. 47',
    arbeitsbuch: 'ex. 4–5 p. 47',
    objective: 'Tu remplaces le cadeau ou la personne par un pronom et tu adaptes leur ordre.',
    rule: {
      title: 'Qui reçoit quoi ?',
      explanation: 'Pose deux questions. Wem? désigne la personne qui reçoit le cadeau, au datif. Was? désigne ici le cadeau, à l’accusatif. L’ordre habituel change quand on remplace les noms par des pronoms.',
      examples: [
        {
          label: 'Deux noms',
          rows: [
            { label: 'À qui ? Quoi ?', cells: ['Ich schenke', { text: 'der Oma', label: 'à la grand-mère', tone: 'dative' }, { text: 'den Schal.', label: 'l’écharpe', tone: 'accusative' }] },
          ],
          note: 'Avec deux noms, commence par la personne au datif.',
        },
        {
          label: 'Un pronom',
          rows: [
            { label: 'La personne', cells: ['Ich schenke', { text: 'ihr', label: 'à elle', tone: 'dative' }, { text: 'den Schal.', label: 'accusatif', tone: 'accusative' }] },
            { label: 'Le cadeau', cells: ['Ich schenke', { text: 'ihn', label: 'le', tone: 'accusative' }, { text: 'der Oma.', label: 'datif', tone: 'dative' }] },
          ],
          note: 'S’il y a un seul pronom, il passe devant le nom.',
        },
        {
          label: 'Deux pronoms',
          rows: [
            { label: 'Les deux', cells: ['Ich schenke', { text: 'ihn', label: 'den Schal', tone: 'accusative' }, { text: 'ihr.', label: 'der Oma', tone: 'dative' }] },
            { label: 'Autre cadeau', cells: ['Ich schenke', { text: 'es', label: 'das Buch', tone: 'accusative' }, { text: 'ihm.', label: 'dem Opa', tone: 'dative' }] },
          ],
          note: 'Avec deux pronoms, commence par le cadeau à l’accusatif. Pour la personne, pense à ihm, ihr ou ihnen.',
        },
      ],
      links: [
        { label: 'Les pronoms personnels', href: '/theorie/grammaire/les-pronoms-personnels/' },
        { label: 'Les cas', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
      ],
    },
    exercise: {
      title: 'Les cadeaux du groupe',
      instruction: 'Écris les deux compléments dans l’ordre du rappel. Remplace seulement ce qui est demandé.',
      items: [
        { cue: 'die Karte · dem Vater. Garde les deux noms.', sentence: 'Lara zeigt ___.', gaps: [
          { answer: 'dem Vater die Karte', hint: 'Commence par celui à qui Lara montre la carte.' },
        ] },
        { cue: 'der Mutter · das Foto. Remplace uniquement la mère.', sentence: 'Ben schickt ___.', gaps: [
          { answer: 'ihr das Foto', hint: 'Le pronom qui veut dire « à elle » passe en premier.' },
        ] },
        { cue: 'der Mutter · das Foto. Remplace uniquement la photo.', sentence: 'Ben schickt ___.', gaps: [
          { answer: 'es der Mutter', hint: 'Le pronom accusatif neutre passe devant le nom.' },
        ] },
        { cue: 'der Mutter · das Foto. Remplace les deux groupes.', sentence: 'Ben schickt ___.', gaps: [
          { answer: 'es ihr', hint: 'D’abord la photo, puis le pronom qui signifie « à elle ».' },
        ] },
        { cue: 'dem Bruder · den Ring. Remplace uniquement la bague.', sentence: 'Mina zeigt ___.', gaps: [
          { answer: 'ihn dem Bruder', hint: 'Der Ring devient un pronom masculin à l’accusatif.' },
        ] },
        { cue: 'dem Bruder · den Ring. Remplace les deux groupes.', sentence: 'Mina zeigt ___.', gaps: [
          { answer: 'ihn ihm', hint: 'Pour le masculin, distingue ce que Mina montre et celui à qui elle le montre.' },
        ] },
        { cue: 'den Freunden · die Karten. Remplace uniquement les amis.', sentence: 'Ich bringe ___ mit.', gaps: [
          { answer: 'ihnen die Karten', hint: 'Au datif pluriel, le pronom se termine par -nen.' },
        ] },
        { cue: 'den Freunden · die Karten. Remplace les deux groupes.', sentence: 'Ich bringe ___ mit.', gaps: [
          { answer: 'sie ihnen', hint: 'Les billets sont au pluriel. Les amis aussi, mais ils sont au datif.' },
        ] },
        { cue: 'der Tante · die Ohrringe. Remplace les deux groupes.', sentence: 'Wir haben ___ geschenkt.', gaps: [
          { answer: 'sie ihr', hint: 'Les boucles d’oreilles sont au pluriel. Une seule tante les reçoit.' },
        ] },
        { cue: 'dem Kind · die Gitarre. Remplace les deux groupes.', sentence: 'Nele leiht ___.', gaps: [
          { answer: 'sie ihm', hint: 'Die Gitarre est féminin et das Kind est neutre. Utilise le datif pour l’enfant.' },
        ] },
        { cue: 'Leihst du mir dein Handy? Réponds à la personne qui te parle avec deux pronoms.', sentence: 'Ja, ich leihe ___ gern.', gaps: [
          { answer: 'es dir', hint: 'Das Handy est neutre. Celui qui dit mir devient « toi » dans ta réponse.' },
        ] },
        { cue: 'Zeigst du uns den Gutschein? Réponds au groupe avec deux pronoms.', sentence: 'Ja, ich zeige ___ gleich.', gaps: [
          { answer: 'ihn euch', hint: 'Der Gutschein est masculin. Tu réponds à plusieurs camarades à qui tu dis ihr.' },
        ] },
      ],
    },
  },
  {
    id: 'shopping',
    menuLabel: 'Achats',
    titleDe: 'Online oder im Laden?',
    titleFr: 'Repérer les arguments pour et contre les achats en ligne',
    image: `${illustrations}/shopping.webp`,
    kursbuch: 'ex. 4 p. 48 et ex. 5 p. 48–49',
    arbeitsbuch: 'ex. 6 et 7a–b p. 48',
    objective: 'Tu repères ce qui attire chaque personne dans les achats en ligne et ce qui la fait hésiter.',
    rule: {
      title: 'Quel argument explique le choix de la personne ?',
      explanation: 'Repère l’avis annoncé par ich finde (« je trouve ») ou ich meine (« je pense »). Cherche ensuite ce qui explique le choix de la personne. Les mots zwar … aber (« certes… mais ») et trotzdem (« pourtant ») signalent un contraste.',
      examples: [
        {
          label: 'Un avantage et une limite',
          rows: [
            { label: 'Un avis', cells: ['Ich', { text: 'finde', label: 'je trouve', tone: 'verb' }, 'Online-Shopping praktisch.'] },
            { label: 'Pourquoi ?', cells: ['Ich kann', { text: 'auch am Sonntag', label: 'même le dimanche', tone: 'time' }, 'bestellen.'] },
            { label: 'Une limite', cells: [{ text: 'Aber', label: 'mais' }, 'ich muss auf das Paket warten.'] },
          ],
          note: 'Note un mot-clé par argument. Sonntag est un avantage pour cette personne. Warten est un inconvénient.',
        },
        {
          label: 'Le choix final',
          rows: [
            { label: 'Un avantage', cells: ['Online ist das Spiel', { text: 'günstiger.', label: 'moins cher' }] },
            { label: 'La décision', cells: [{ text: 'Trotzdem', label: 'pourtant' }, { text: 'kaufe', label: 'verbe', tone: 'verb' }, 'ich es im Laden.'] },
            { label: 'Pourquoi ?', cells: ['Ich brauche es', { text: 'heute.', label: 'aujourd’hui', tone: 'time' }] },
          ],
          note: 'La personne reconnaît que le prix est intéressant en ligne. Après trotzdem, tu découvres qu’elle choisit le magasin pour avoir le jeu tout de suite.',
        },
      ],
      links: [
        { label: 'Les phrases avec trotzdem et deshalb', href: '/theorie/syntaxe/trotzdem-deshalb/' },
        { label: 'Les phrases avec aber', href: '/theorie/syntaxe/und-oder-aber-denn-also/' },
      ],
    },
    exercise: {
      title: 'L’enquête de la classe',
      instruction: 'Lis les résultats et les deux avis. Complète avec les mots du texte en adaptant les verbes.',
      context: [
        { label: 'Unsere Umfrage', text: 'In unserer Klasse bestellen 60 Prozent der Jugendlichen Bücher online. Bei Schuhen sind es nur 25 Prozent.' },
        { label: 'Nora', text: 'Die Auswahl im Internet ist zwar gross, aber ich kaufe meine Schuhe im Laden in der Fussgängerzone. Dort kann ich sie anprobieren. Ausserdem finde ich die Beratung super.' },
        { label: 'Elio', text: 'Nach dem Training sind die Läden schon zu. Online kann ich rund um die Uhr bestellen und die Preise vergleichen. Manchmal muss ich ein Paket zurückschicken. Trotzdem kaufe ich meine Schuhe lieber im Internet.' },
      ],
      items: [
        { cue: 'Quel article la majorité commande-t-elle en ligne ?', sentence: 'Mehr als die Hälfte der Klasse bestellt ___ im Internet.', gaps: [
          { answer: 'Bücher', hint: 'Cherche le résultat supérieur à 50 %.' },
        ] },
        { cue: 'Que commande un quart de la classe en ligne ?', sentence: 'Ein Viertel bestellt ___ online.', gaps: [
          { answer: 'Schuhe', hint: 'Un quart correspond à 25 %.' },
        ] },
        { cue: 'Quel avantage Nora reconnaît-elle à Internet ?', sentence: 'Ein Vorteil ist für Nora die grosse ___.', gaps: [
          { answer: 'Auswahl', hint: 'Relis le début de sa phrase, avant aber.' },
        ] },
        { cue: 'Quel mot, placé avant aber, annonce que Nora va nuancer cet avantage ?', sentence: 'Die Auswahl ist ___ gross, aber Nora kauft im Laden.', gaps: [
          { answer: 'zwar', hint: 'Le premier mot du duo signifie « certes ».' },
        ] },
        { cue: 'Où se trouve le magasin que Nora choisit ?', sentence: 'Nora kauft ihre Schuhe in einem Laden in der ___.', gaps: [
          { answer: 'Fussgängerzone', hint: 'Repère le lieu où les piétons circulent.' },
        ] },
        { cue: 'Quel geste permet à Nora de vérifier la taille ?', sentence: 'Im Laden kann Nora die Schuhe ___.', gaps: [
          { answer: 'anprobieren', hint: 'Elle les met aux pieds avant de les acheter.' },
        ] },
        { cue: 'Qu’apprécie-t-elle en plus de pouvoir essayer les chaussures ?', sentence: 'Nora ist mit der ___ im Laden sehr zufrieden.', gaps: [
          { answer: 'Beratung', hint: 'Relis ce qui suit ausserdem. Le personnel peut la conseiller.' },
        ] },
        { cue: 'Après quelle activité Elio trouve-t-il les magasins fermés ?', sentence: 'Die Läden sind nach dem ___ schon geschlossen.', gaps: [
          { answer: 'Training', hint: 'Cherche ce qu’Elio fait avant de rentrer.' },
        ] },
        { cue: 'Reprends les quatre mots qui signifient « à toute heure ».', sentence: 'Im Internet kann Elio ___ bestellen.', gaps: [
          { answer: 'rund um die Uhr', hint: 'L’expression se termine par le mot qui signifie « horloge ».' },
        ] },
        { cue: 'Qu’est-ce qu’Elio peut comparer en ligne ?', sentence: 'Vor dem Kauf vergleicht Elio die ___.', gaps: [
          { answer: 'Preise', hint: 'Il cherche à savoir combien coûtent les chaussures.' },
        ] },
        { cue: 'Quel inconvénient Elio mentionne-t-il ?', sentence: 'Manchmal muss Elio ein Paket ___.', gaps: [
          { answer: 'zurückschicken', hint: 'Le colis doit repartir chez le vendeur.' },
        ] },
        { cue: 'Reprends le mot qui annonce le choix final d’Elio et précise où il achète ses chaussures.', sentence: 'Elio muss manchmal ein Paket zurückschicken. ___ kauft er lieber ___.', gaps: [
          { answer: 'Trotzdem', hint: 'Elio garde la même préférence malgré cet inconvénient.' },
          { answer: 'im Internet', hint: 'Relis la dernière phrase d’Elio.', variants: ['online'] },
        ] },
      ],
    },
  },
  {
    id: 'obwohl',
    menuLabel: 'Weil ou obwohl',
    titleDe: 'Warum kaufst du das?',
    titleFr: 'Donner une raison ou exprimer une contradiction',
    image: `${illustrations}/obwohl.webp`,
    kursbuch: 'ex. 6 p. 49',
    arbeitsbuch: 'ex. 7c–d et 8 p. 49',
    objective: 'Tu relies un achat à sa raison avec weil ou à un obstacle qui n’empêche pas l’achat avec obwohl.',
    rule: {
      title: 'Le prix explique-t-il l’achat ou le rend-il surprenant ?',
      explanation: 'Weil (« parce que ») introduit la raison de la décision. Obwohl (« bien que ») introduit un fait qui ferait attendre la décision contraire. Après les deux mots, place le verbe conjugué à la fin.',
      examples: [
        {
          label: 'Même achat, deux prix',
          rows: [
            { label: 'Raison', cells: ['Ich kaufe die Jacke,', { text: 'weil', label: 'parce que' }, 'sie billig', { text: 'ist.', label: 'verbe à la fin', tone: 'verb' }] },
            { label: 'Contradiction', cells: ['Ich kaufe die Jacke,', { text: 'obwohl', label: 'bien que' }, 'sie teuer', { text: 'ist.', label: 'verbe à la fin', tone: 'verb' }] },
          ],
          note: 'Un prix bas explique mon achat. Si la veste est chère, on pourrait s’attendre à ce que je la laisse en magasin. Je l’achète quand même.',
        },
        {
          label: 'Avec une particule ou un verbe de modalité',
          rows: [
            { label: 'Particule', cells: ['Ich zahle weniger, weil ich online', { text: 'einkaufe.', label: 'ein reste attaché', tone: 'verb' }] },
            { label: 'Deux verbes', cells: ['Ich bestelle die Jeans, obwohl ich sie nicht', { text: 'anprobieren', label: 'infinitif', tone: 'tail' }, { text: 'kann.', label: 'verbe conjugué', tone: 'verb' }] },
          ],
          note: 'Avec können, l’infinitif précède le verbe conjugué. Dans les deux exemples, le dernier mot s’accorde avec ich.',
        },
      ],
      links: [
        { label: 'Exprimer l’opposition avec obwohl', href: '/theorie/syntaxe/damit-wahrend-bevor-nachdem-als-obwohl/' },
        { label: 'Donner une raison avec weil', href: '/theorie/syntaxe/weil/' },
      ],
    },
    exercise: {
      title: 'Des décisions parfois surprenantes',
      instruction: 'Relie les deux idées avec weil ou obwohl. Reprends les mots de la phrase donnée et replace le verbe.',
      items: [
        { cue: 'Die Schuhe sind zu klein.', sentence: 'Ich schicke die Schuhe zurück, ___ sie zu klein ___.', gaps: [
          { answer: 'weil', hint: 'La taille explique le retour des chaussures.' },
          { answer: 'sind', hint: 'Le sujet sie reprend die Schuhe au pluriel.' },
        ] },
        { cue: 'Die Schuhe passen mir perfekt.', sentence: 'Ich schicke die Schuhe zurück, ___ sie mir perfekt ___.', gaps: [
          { answer: 'obwohl', hint: 'D’habitude, on garde des chaussures qui vont parfaitement.' },
          { answer: 'passen', hint: 'Reprends le verbe au pluriel.' },
        ] },
        { cue: 'Die Verkäuferin berät mich gut.', sentence: 'Ich kaufe hier gern ein, ___ die Verkäuferin mich gut ___.', gaps: [
          { answer: 'weil', hint: 'Les bons conseils expliquent la préférence pour ce magasin.' },
          { answer: 'berät', hint: 'Garde la voyelle de la forme conjuguée de beraten.' },
        ] },
        { cue: 'Der Laden ist weit weg.', sentence: 'Ich gehe jeden Samstag in diesen Laden, ___ er weit weg ___.', gaps: [
          { answer: 'obwohl', hint: 'La distance pourrait me décourager de faire le trajet.' },
          { answer: 'ist', hint: 'Er reprend le nom singulier der Laden.' },
        ] },
        { cue: 'Mein altes Handy funktioniert noch gut.', sentence: 'Ich wünsche mir ein neues Handy, ___ mein altes noch gut ___.', gaps: [
          { answer: 'obwohl', hint: 'Le premier téléphone marche encore. Le souhait est donc surprenant.' },
          { answer: 'funktioniert', hint: 'Déplace le verbe qui suit Handy.' },
        ] },
        { cue: 'Du gibst zu viel Geld aus.', sentence: 'Du kannst kaum sparen, ___ du zu viel Geld ___.', gaps: [
          { answer: 'weil', hint: 'Tes dépenses expliquent la difficulté à économiser.' },
          { answer: 'ausgibst', hint: 'Rattache la particule aus devant la forme conjuguée de geben.' },
        ] },
        { cue: 'Der Bus fährt gleich ab.', sentence: 'Wir gehen noch in den Laden, ___ der Bus gleich ___.', gaps: [
          { answer: 'obwohl', hint: 'Le départ imminent du bus devrait nous faire hésiter à entrer.' },
          { answer: 'abfährt', hint: 'Réunis la particule ab et la forme conjuguée dans un seul mot.' },
        ] },
        { cue: 'Wir können dort die Preise vergleichen.', sentence: 'Wir kaufen online ein, ___ wir dort die Preise ___.', gaps: [
          { answer: 'weil', hint: 'Pouvoir comparer les prix motive ce choix.' },
          { answer: 'vergleichen können', hint: 'Écris l’infinitif, puis le verbe de modalité accordé avec wir.' },
        ] },
        { cue: 'Ihr müsst lange auf die Lieferung warten.', sentence: 'Ihr bestellt wieder dort, ___ ihr lange auf die Lieferung ___.', gaps: [
          { answer: 'obwohl', hint: 'Un long délai de livraison pourrait vous faire changer de magasin.' },
          { answer: 'warten müsst', hint: 'Commence par l’infinitif et termine par müssen conjugué avec ihr.' },
        ] },
        { cue: 'Sie gefällt mir nicht. Écris toute la suite après la virgule.', sentence: 'Ich behalte die Jacke, ___.', gaps: [
          { answer: 'obwohl sie mir nicht gefällt', hint: 'La veste me déplaît et je la garde quand même. Place gefällt à la fin.' },
        ] },
        { cue: 'Ich brauche das Buch heute. Écris toute la suite après la virgule.', sentence: 'Ich kann nicht bis morgen warten, ___.', gaps: [
          { answer: 'weil ich das Buch heute brauche', hint: 'Le besoin est immédiat. Termine par le verbe qui suit ich.', variants: ['weil ich heute das Buch brauche'] },
        ] },
        { cue: 'Ich habe schon zwei Gitarren. Écris toute la suite après la virgule.', sentence: 'Ich kaufe noch eine Gitarre, ___.', gaps: [
          { answer: 'obwohl ich schon zwei Gitarren habe', hint: 'Avoir déjà deux guitares rend l’achat surprenant. Termine par la forme de haben.' },
        ] },
      ],
    },
  },
  {
    id: 'verzichten',
    menuLabel: 'Vivre avec moins',
    titleDe: 'Weniger Platz, mehr Zeit?',
    titleFr: 'De quoi peut-on se passer ?',
    image: `${illustrations}/verzichten.webp`,
    kursbuch: 'ex. 7 p. 50',
    arbeitsbuch: 'ex. 9 p. 50',
    objective: 'Tu repères ce que les habitants d’une petite maison décident de garder et tu dis à quoi ils renoncent.',
    rule: {
      title: 'Dire « se passer de » avec verzichten auf',
      explanation: 'Apprends verzichten avec sa préposition auf. Le nom qui suit se met à l’accusatif. Au masculin, der devient den et ein devient einen.',
      examples: [
        {
          label: 'À quoi renoncer ?',
          rows: [
            { label: 'Masculin', cells: ['Ich verzichte', { text: 'auf', label: 'préposition', tone: 'preposition' }, { text: 'meinen Schreibtisch.', label: 'mon bureau', tone: 'accusative' }] },
            { label: 'Féminin', cells: ['Ich verzichte', { text: 'auf', label: 'préposition', tone: 'preposition' }, { text: 'meine Uhr.', label: 'ma montre', tone: 'accusative' }] },
            { label: 'Pluriel', cells: ['Ich verzichte', { text: 'auf', label: 'préposition', tone: 'preposition' }, { text: 'meine Spiele.', label: 'mes jeux', tone: 'accusative' }] },
          ],
          note: 'Pour poser la question, utilise « Worauf verzichtest du? » (« À quoi renonces-tu ? »).',
        },
        {
          label: 'Facile ou impossible ?',
          rows: [
            { label: 'Sans problème', cells: ['Ich kann', { text: 'gut', label: 'facilement', tone: 'verb' }, 'auf einen Fernseher', { text: 'verzichten.', label: 'infinitif', tone: 'tail' }] },
            { label: 'Hors de question', cells: ['Ich kann', { text: 'auf keinen Fall', label: 'en aucun cas', tone: 'verb' }, 'auf mein Handy', { text: 'verzichten.', label: 'infinitif', tone: 'tail' }] },
          ],
          note: 'Dans la deuxième phrase, auf apparaît deux fois. Auf keinen Fall indique que c’est impossible. Auf mein Handy désigne l’objet dont on parle.',
        },
      ],
      links: [
        { label: 'Les cas', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
        { label: 'Les déterminants à l’accusatif', href: '/theorie/grammaire/tableaux-de-declinaisons/' },
        { label: 'Les phrases avec un verbe de modalité', href: '/theorie/syntaxe/les-phrases-avec-verbe-de-modalite/' },
      ],
    },
    exercise: {
      title: 'Une visite chez Nele et son père',
      instruction: 'Lis les deux témoignages et complète les phrases. Avec verzichten, écris aussi la préposition si elle manque.',
      context: [
        { label: 'Nele', text: 'Mein Vater und ich wohnen auf 28 Quadratmetern. Für einen Kleiderschrank ist kein Platz. Unsere Kleidung liegt unter den Betten. Viele Bücher habe ich verschenkt. Aber meine Gitarre bleibt hier. Ich spiele jeden Tag!' },
        { label: 'Neles Vater', text: 'Wir teilen den Garten mit den Nachbarn. Einen Fernseher brauchen wir nicht. Wir sehen Filme auf meinem Laptop. Jetzt putzen wir weniger und haben mehr Zeit für den Garten. Nur das kleine Bad stört mich.' },
      ],
      items: [
        { cue: 'Écris en lettres la surface du logement.', sentence: 'Das Tiny House ist ___ Quadratmeter gross.', gaps: [
          { answer: 'achtundzwanzig', hint: 'Dans ce nombre, commence par les unités, puis ajoute und et les dizaines.' },
        ] },
        { cue: 'Nele a-t-elle assez de place pour une armoire ? Complète avec la forme de kein et le nom qui signifie « place ».', sentence: 'Für einen Kleiderschrank hat Nele ___.', gaps: [
          { answer: 'keinen Platz', hint: 'Platz est masculin et le complément de haben se met à l’accusatif.' },
        ] },
        { cue: 'Où la famille range-t-elle les vêtements ? Reprends le groupe de lieu complet.', sentence: 'Die Kleidung liegt ___.', gaps: [
          { answer: 'unter den Betten', hint: 'Cherche la phrase où Nele parle des vêtements. Commence par unter.', variants: ['unter ihren Betten'] },
        ] },
        { cue: 'Qu’a fait Nele de ses livres ? Reprends le participe du texte.', sentence: 'Nele hat viele Bücher ___.', gaps: [
          { answer: 'verschenkt', hint: 'Le verbe signifie « offrir, donner ». Son participe commence par ver-.' },
        ] },
        { cue: 'Qui partage le jardin avec la famille ? Complète après mit.', sentence: 'Die beiden teilen den Garten mit ___.', gaps: [
          { answer: 'den Nachbarn', hint: 'Après mit, reprends le groupe au datif pluriel.', variants: ['ihren Nachbarn'] },
        ] },
        { cue: 'Quel travail prend moins de temps ? Utilise le verbe du père à l’infinitif.', sentence: 'Die beiden müssen weniger ___.', gaps: [
          { answer: 'putzen', hint: 'Repère weniger dans le témoignage du père.' },
        ] },
        { cue: 'Quel inconvénient le père mentionne-t-il ? Reprends le groupe avec son article.', sentence: 'Den Vater stört ___.', gaps: [
          { answer: 'das kleine Bad', hint: 'Cherche ce qui dérange le père dans la dernière phrase.', variants: ['das kleine Badezimmer'] },
        ] },
        { cue: 'Ils peuvent se passer d’un téléviseur. Utilise ein et le nom du texte.', sentence: 'Sie können gut ___ verzichten.', gaps: [
          { answer: 'auf einen Fernseher', hint: 'Der Fernseher est masculin. Après auf, utilise l’accusatif.' },
        ] },
        { cue: 'Ils n’ont pas d’armoire. Reprends der Kleiderschrank avec l’article défini.', sentence: 'Die Familie verzichtet ___.', gaps: [
          { answer: 'auf den Kleiderschrank', hint: 'Il faut la préposition du verbe et l’article masculin à l’accusatif.' },
        ] },
        { cue: 'Nele parle de sa guitare. Utilise meine et nomme l’instrument.', sentence: 'Ich kann auf keinen Fall ___ verzichten.', gaps: [
          { answer: 'auf meine Gitarre', hint: 'Le premier auf fait partie de « en aucun cas ». Ajoute celui qui introduit l’instrument.' },
        ] },
        { cue: 'Le père veut garder son ordinateur pour les films. Utilise mein et Laptop au masculin.', sentence: 'Auf den Fernseher kann ich verzichten, aber nicht ___.', gaps: [
          { answer: 'auf meinen Laptop', hint: 'Reprends la préposition de la première partie et accorde mein avec der Laptop.' },
        ] },
        { cue: 'Demande à Nele de quoi elle peut se passer. Utilise verzichten.', sentence: '___ kannst du gut ___?', gaps: [
          { answer: 'Worauf', hint: 'Combine wo et auf avec un r entre les deux.' },
          { answer: 'verzichten', hint: 'Après kannst, l’infinitif se place à la fin.' },
        ] },
      ],
    },
  },
  {
    id: 'wuensche',
    menuLabel: 'Souhaits',
    titleDe: 'So würde ich gern leben',
    titleFr: 'Exprimer un souhait au Konjunktiv II',
    image: `${illustrations}/wuensche.webp`,
    kursbuch: 'ex. 8 p. 50',
    arbeitsbuch: 'ex. 10 p. 50 et ex. 3 p. 52',
    objective: 'Tu exprimes ce que tu aimerais avoir, où tu aimerais être et ce que tu aimerais faire.',
    rule: {
      title: 'Quand dire hätte, wäre ou würde ?',
      explanation: 'Pars du verbe au présent. Pour dire « j’aimerais avoir », transforme habe en hätte. Pour « j’aimerais être », transforme bin en wäre. Pour une action comme wohnen, utilise würde et place l’infinitif à la fin.',
      examples: [
        {
          label: 'Trois souhaits',
          rows: [
            { label: 'Avoir', cells: ['Ich', { text: 'hätte', label: 'habe → hätte', tone: 'verb' }, 'gern einen Balkon.'] },
            { label: 'Être', cells: ['Ich', { text: 'wäre', label: 'bin → wäre', tone: 'verb' }, 'gern auf dem Balkon.'] },
            { label: 'Faire', cells: ['Ich', { text: 'würde', label: 'verbe conjugué', tone: 'verb' }, 'gern auf dem Balkon', { text: 'lesen.', label: 'action à l’infinitif', tone: 'tail' }] },
          ],
          note: 'Avec hätte et wäre, le sens « avoir » ou « être » est déjà compris dans le verbe.',
        },
        {
          label: 'Au singulier',
          rows: [
            { label: 'ich', cells: ['Ich', { text: 'hätte', label: 'avoir', tone: 'verb' }, 'gern ein Fahrrad.'] },
            { label: 'du', cells: ['Du', { text: 'wärst', label: 'être', tone: 'verb' }, 'gern am See.'] },
            { label: 'er, sie, es', cells: ['Er', { text: 'würde', label: 'verbe conjugué', tone: 'verb' }, 'gern mehr', { text: 'sparen.', label: 'infinitif', tone: 'tail' }] },
          ],
          note: 'Avec ich et er, sie, es, utilise hätte, wäre ou würde. Avec du, écris hättest, wärst ou würdest.',
        },
        {
          label: 'Au pluriel',
          rows: [
            { label: 'wir', cells: ['Wir', { text: 'hätten', label: 'avoir', tone: 'verb' }, 'gern mehr Licht.'] },
            { label: 'ihr', cells: ['Ihr', { text: 'wärt', label: 'être', tone: 'verb' }, 'gern draussen.'] },
            { label: 'sie', cells: ['Die Kinder', { text: 'würden', label: 'verbe conjugué', tone: 'verb' }, 'gern im Garten', { text: 'spielen.', label: 'infinitif', tone: 'tail' }] },
          ],
          note: 'Avec wir et sie au pluriel, utilise hätten, wären ou würden. Avec ihr, écris hättet, wärt ou würdet.',
        },
      ],
      links: [
        { label: 'Le Konjunktiv II', href: '/theorie/conjugaison/konjunktiv-ii/' },
        { label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'La maison et la vie dont on rêve',
      instruction: 'Transforme chaque phrase au présent en souhait. Garde le même verbe et adapte sa forme au sujet.',
      items: [
        { cue: 'Ich habe ein Zimmer für mich.', sentence: 'Ich ___ gern ein Zimmer für mich.', gaps: [
          { answer: 'hätte', hint: 'Tu souhaites avoir une chambre à toi. Pars de habe.' },
        ] },
        { cue: 'Ich bin näher bei meinen Freunden.', sentence: 'Ich ___ gern näher bei meinen Freunden.', gaps: [
          { answer: 'wäre', hint: 'Bin est une forme de sein. Tu aimerais être plus près de tes amis.' },
        ] },
        { cue: 'Ich wohne am Meer.', sentence: 'Ich ___ gern am Meer ___.', gaps: [
          { answer: 'würde', hint: 'Pour exprimer cette action avec ich, conjugue werden au Konjunktiv II.' },
          { answer: 'wohnen', hint: 'Termine par l’infinitif de wohne.' },
        ] },
        { cue: 'Du hast mehr Zeit für Musik.', sentence: 'Du ___ gern mehr Zeit für Musik.', gaps: [
          { answer: 'hättest', hint: 'Tu aimerais avoir du temps. La forme avec du se termine par -est.' },
        ] },
        { cue: 'Du bist jetzt im Garten.', sentence: 'Du ___ jetzt gern im Garten.', gaps: [
          { answer: 'wärst', hint: 'Bist vient de sein. Utilise la forme du modèle avec du.', variants: ['wärest'] },
        ] },
        { cue: 'Nele lebt in einer kleinen Stadt.', sentence: 'Nele ___ gern in einer kleinen Stadt ___.', gaps: [
          { answer: 'würde', hint: 'Nele correspond à sie au singulier. Le verbe de départ est leben.' },
          { answer: 'leben', hint: 'Garde le sens de lebt et cherche son infinitif.' },
        ] },
        { cue: 'Wir sind öfter zusammen.', sentence: 'Wir ___ gern öfter zusammen.', gaps: [
          { answer: 'wären', hint: 'Nous aimerions être plus souvent ensemble. Avec wir, la forme se termine par -en.' },
        ] },
        { cue: 'Ihr habt mehr Platz für eure Bücher.', sentence: 'Ihr ___ gern mehr Platz für eure Bücher.', gaps: [
          { answer: 'hättet', hint: 'Transforme habt. La forme avec ihr se termine par -et.' },
        ] },
        { cue: 'Ihr seid am Wochenende zu Hause.', sentence: 'Ihr ___ am Wochenende gern zu Hause.', gaps: [
          { answer: 'wärt', hint: 'Le présent seid vient de sein. Pense à la terminaison avec ihr.', variants: ['wäret'] },
        ] },
        { cue: 'Meine Eltern geben weniger Geld aus.', sentence: 'Meine Eltern ___ gern weniger Geld ___.', gaps: [
          { answer: 'würden', hint: 'Il s’agit de deux personnes et d’une action. Cherche la forme au pluriel.' },
          { answer: 'ausgeben', hint: 'Réunis la particule aus et le verbe à l’infinitif en un seul mot.' },
        ] },
        { cue: 'Ihr teilt die Küche mit Freunden.', sentence: 'Ihr ___ gern die Küche mit Freunden ___.', gaps: [
          { answer: 'würdet', hint: 'Pour l’action de partager, choisis la forme de würden qui va avec ihr.' },
          { answer: 'teilen', hint: 'Retrouve l’infinitif de teilt.' },
        ] },
        { cue: 'Du kaufst seltener online ein.', sentence: 'Du ___ gern seltener online ___.', gaps: [
          { answer: 'würdest', hint: 'La forme de würden qui accompagne du se termine par -est.' },
          { answer: 'einkaufen', hint: 'Recolle la particule ein à l’infinitif de kaufst.' },
        ] },
      ],
    },
  },
  {
    id: 'wenn',
    menuLabel: 'Hypothèses',
    titleDe: 'Was wäre, wenn …?',
    titleFr: 'Imaginer ce qui changerait',
    image: `${illustrations}/wenn.webp`,
    kursbuch: 'ex. 9–10 p. 51',
    arbeitsbuch: 'ex. 11–12 p. 51 et ex. 4 p. 52',
    objective: 'Tu construis une hypothèse avec wenn et tu en déduis une conséquence au Konjunktiv II.',
    rule: {
      title: 'Où placer les deux verbes conjugués ?',
      explanation: 'Imagine une situation différente de la réalité. Dans la partie qui commence par wenn (« si »), le verbe conjugué va à la fin. Si cette partie vient en premier, la suite commence par le deuxième verbe conjugué, puis le sujet.',
      examples: [
        {
          label: 'Si j’avais…',
          rows: [
            { label: 'Condition', cells: ['Wenn ich Zeit', { text: 'hätte,', label: 'avoir', tone: 'verb' }] },
            { label: 'Conséquence', cells: [{ text: 'würde', label: 'avant le sujet', tone: 'verb' }, 'ich mehr', { text: 'lesen.', label: 'infinitif', tone: 'tail' }] },
          ],
          note: 'Pour former une chaîne, reprends ensuite l’idée de la lecture. Wenn ich mehr lesen würde, …',
        },
        {
          label: 'Possibilité ou permission ?',
          rows: [
            { label: 'Capacité', cells: ['Wenn ich singen', { text: 'könnte,', label: 'si je savais', tone: 'verb' }] },
            { label: 'Permission', cells: ['Wenn ich hier üben', { text: 'dürfte,', label: 'si j’avais le droit', tone: 'verb' }] },
            { label: 'Obligation', cells: ['Wenn ich weniger arbeiten', { text: 'müsste,', label: 'si je devais', tone: 'verb' }] },
            { label: 'Suite possible', cells: [{ text: 'wäre', label: 'verbe conjugué', tone: 'verb' }, 'ich glücklich.'] },
          ],
          note: 'Avec du, ajoute -st aux formes en -e. Avec wir, ajoute -n. Après le verbe de modalité, garde l’autre verbe à l’infinitif dans la principale, par exemple Ich könnte singen.',
        },
      ],
      links: [
        { label: 'Le Konjunktiv II', href: '/theorie/conjugaison/konjunktiv-ii/' },
        { label: 'Les phrases avec wenn', href: '/theorie/syntaxe/wenn/' },
        { label: 'Les verbes de modalité', href: '/theorie/conjugaison/verbes-de-modalite/' },
      ],
    },
    exercise: {
      title: 'Un concert en rêve',
      instruction: 'Imagine le concert du groupe. Conjugue les verbes indiqués et replace le sujet si nécessaire.',
      items: [
        { cue: 'haben · würde + spielen. Le groupe manque de temps.', sentence: 'Wenn wir mehr Zeit ___, ___ wir öfter zusammen spielen.', gaps: [
          { answer: 'hätten', hint: 'La condition porte sur wir. Pars de hätte au pluriel.' },
          { answer: 'würden', hint: 'La suite commence par le verbe conjugué avec wir.' },
        ] },
        { cue: 'sein · haben. La salle est petite.', sentence: 'Wenn der Raum grösser ___, ___ wir mehr Platz.', gaps: [
          { answer: 'wäre', hint: 'Der Raum est au singulier. Utilise le souhait avec sein.' },
          { answer: 'hätten', hint: 'Le sujet est wir. Il est après la virgule.' },
        ] },
        { cue: 'können. Toi, tu imagines savoir jouer de la guitare.', sentence: 'Wenn du Gitarre spielen ___, wärst du in der Band.', gaps: [
          { answer: 'könntest', hint: 'Il s’agit d’une capacité. Adapte könnte à du.' },
        ] },
        { cue: 'dürfen. On n’a pas la permission de jouer le soir.', sentence: 'Wenn wir abends spielen ___, hätten wir mehr Zeit.', gaps: [
          { answer: 'dürften', hint: 'Ajoute la marque du pluriel à dürfte.' },
        ] },
        { cue: 'müssen. Tu imagines avoir moins de devoirs.', sentence: 'Wenn du weniger Hausaufgaben machen ___, könntest du länger üben.', gaps: [
          { answer: 'müsstest', hint: 'Il s’agit d’une obligation. Pars de müsste et accorde avec du.' },
        ] },
        { cue: 'würde + üben. Place les deux verbes à la fin de la condition.', sentence: 'Wenn ihr öfter ___, wärt ihr bald bereit.', gaps: [
          { answer: 'üben würdet', hint: 'Après wenn, l’infinitif précède la forme conjuguée avec ihr.' },
        ] },
        { cue: 'können + wir. Le local est enfin disponible dans cette hypothèse.', sentence: 'Wenn der Raum frei wäre, ___ dort proben.', gaps: [
          { answer: 'könnten wir', hint: 'Commence la conséquence par le verbe qui indique une possibilité.' },
        ] },
        { cue: 'dürfen + ich. J’imagine que mes parents m’autoriseraient à sortir.', sentence: 'Wenn morgen keine Schule wäre, ___ länger bleiben.', gaps: [
          { answer: 'dürfte ich', hint: 'Après la virgule, mets le verbe de permission avant le sujet.' },
        ] },
        { cue: 'müssen + ihr. Il n’y aurait plus de bus.', sentence: 'Wenn der letzte Bus schon weg wäre, ___ zu Fuss gehen.', gaps: [
          { answer: 'müsstet ihr', hint: 'Exprime l’obligation à la deuxième personne du pluriel, puis ajoute le sujet.' },
        ] },
        { cue: 'Reprends le verbe de la conséquence comme condition. Wir würden ein Konzert geben.', sentence: 'Wenn wir ein Konzert ___, könnten wir Geld verdienen.', gaps: [
          { answer: 'geben würden', hint: 'Place l’infinitif avant le verbe conjugué au pluriel.' },
        ] },
        { cue: 'Même chaîne. Wir könnten Geld verdienen.', sentence: 'Wenn wir Geld ___, würden wir neue Instrumente kaufen.', gaps: [
          { answer: 'verdienen könnten', hint: 'Garde l’idée de possibilité avec können au pluriel.' },
        ] },
        { cue: 'Dernier maillon. Wir würden neue Instrumente kaufen. Continue avec sein + wir.', sentence: 'Wenn wir neue Instrumente ___, ___ sehr glücklich.', gaps: [
          { answer: 'kaufen würden', hint: 'Le verbe conjugué vient juste avant la virgule.' },
          { answer: 'wären wir', hint: 'Place le verbe être avant le sujet au pluriel.' },
        ] },
      ],
    },
  },
];
