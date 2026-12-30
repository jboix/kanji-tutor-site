/** The French text of the site. The shape, and the markup a string may use, are in `en.ts`. */
import type { Messages } from './en.ts';

export const fr: Messages = {
  meta: {
    title: 'Kanji Tutor : apprendre à lire les kanji dans de vraies phrases',
    description:
      'Kanji Tutor est une application web gratuite et open source pour lire les kanji japonais dans de vraies phrases, des premiers kanji au JLPT N3. Sans compte, et hors ligne.',
    imageAlt: 'Kanji Tutor : apprendre à lire les kanji dans de vraies phrases.',
    keywords: 'kanji, japonais, lecture, JLPT N3, furigana, répétition espacée, open source',
  },
  header: {
    skip: 'Aller au contenu',
    home: 'Kanji Tutor, haut de la page',
    open: 'Ouvrir l’app',
    scheme: {
      system: 'Thème : système. Passer au clair',
      light: 'Thème : clair. Passer au sombre',
      dark: 'Thème : sombre. Passer au système',
    },
  },
  hero: {
    title: 'Apprenez les kanji en les lisant',
    lead: 'De vraies phrases, de vos premiers kanji jusqu’au JLPT N3. Gratuit, open source, et tout se passe dans votre navigateur.',
    open: 'Ouvrir l’app',
    install: 'Comment l’installer',
    also: 'Aussi en',
    scroll: 'Faites défiler pour voir comment ça marche',
    pause: 'Mettre les animations en pause',
    drawn: 'Le kanji {char}, tracé trait par trait',
    meanings: ['eau', 'montagne', 'feu', 'rivière', 'arbre', 'personne'],
  },
  read: {
    eyebrow: 'Lire',
    title: 'D’abord une phrase. Les lectures quand il vous les faut.',
    first: 'Vous partez d’une phrase entière, pas d’une carte mémoire.',
    keepScrolling: 'Continuez à défiler.',
    second:
      'Dans une session, vous tapez la lecture d’un mot marqué. Le reste de la phrase lui sert de contexte.',
    third:
      '**« J’attends mon ami à la gare. »** Les révisions ramènent chaque mot peu avant que vous ne l’oubliiez.',
  },
  demo: {
    eyebrow: 'À vous',
    title: 'Essayez vous-même.',
    lead: 'Choisissez la lecture du mot marqué. Touchez un autre mot pour voir ce qu’il veut dire.',
    count: '{n} sur {total}',
    prompt: 'Comment se lit {word} ici ?',
    right: 'Juste',
    readAs: 'Se lit {answer}',
    notQuite: 'Pas tout à fait',
    picked: 'Vous avez choisi {picked}. Il se lit {answer}.',
    ask: 'Demander',
    askHint: 'Bloqué ? Demandez un indice au tuteur.',
    tutorLabel: 'Tuteur · exemple',
    sampleNote:
      'Sur cette page, la réponse est écrite à l’avance. Dans l’app, le tuteur répond en direct.',
    next: 'Phrase suivante',
    review: 'Voir le bilan',
    reviewTitle: 'Bilan',
    reviewRight: 'Lectures justes',
    reviewAgain: 'À revoir',
    reviewPicked: 'Vous avez choisi {picked}',
    again: 'Réessayer',
    sentences: [
      {
        translation: '« Je vous présente ma sœur. »',
        glosses: [
          'ma, mon',
          'grande sœur (celle que l’on présente)',
          'présentation',
          'faire, forme polie',
        ],
        hint: 'Un indice : il a quatre temps, et le premier kanji finit par une voyelle longue.',
        why: '[[紹]] a une voyelle longue, [[しょう]], et [[介]] se lit [[かい]] : [[しょうかい]]. On entend le même [[しょう]] dans [[招待]] ([[しょうたい]], une invitation), qui partage l’élément [[召]]. Sans le [[う]], cela devient [[しょかい]], [[初回]], « la première fois ».',
      },
      {
        translation: '« Un homme reste un enfant toute sa vie. »',
        glosses: ['un homme (le thème)', 'toute une vie', 'enfant', 'être, style écrit'],
        hint: 'Un indice : [[生]] a plusieurs lectures. Ici, il prend la longue, comme dans [[一生懸命]].',
        why: '[[生]] se lit ici [[しょう]], donc [[一生]] se lit [[いっしょう]] : un temps de plus que [[いっしょ]]. Ce mot plus court est [[一緒]], « ensemble ». Un son d’écart, et un autre mot.',
      },
      {
        translation: '« J’attends mon ami à la gare. »',
        glosses: ['à la gare', 'ami', 'marque ce que l’on attend', 'attendre, forme polie'],
        hint: 'Un indice : [[友]] garde sa lecture, [[とも]]. Écoutez ce qui arrive au premier son de [[達]] après lui.',
        why: '[[友]] se lit [[とも]]. Après lui, [[達]] s’adoucit de [[たち]] en [[だち]] : [[ともだち]]. Cet adoucissement du premier son de la seconde moitié d’un mot s’appelle le rendaku, et vous le rencontrerez souvent.',
      },
    ],
  },
  kanji: {
    eyebrow: 'Kanji',
    title: 'Chaque kanji, de près.',
    lead: 'Chacun a sa page : ses lectures, votre aisance avec chacune, les mots où vous l’avez rencontré, et les kanji qui partagent avec lui un élément et un son.',
    drawn: 'Le kanji 水, tracé un trait à la fois sur un carré d’écriture',
    order: 'L’ordre des traits de 水, en quatre étapes',
    wednesday: 'mercredi',
    waterSupply: 'eau courante',
    caption: 'eau · 4 traits, dans l’ordre',
  },
  screens: {
    eyebrow: 'L’app',
    title: 'Un coup d’œil à l’intérieur.',
    choose: 'Choisir une partie de l’app',
    show: 'Afficher : {name}',
    items: [
      {
        name: 'Accueil',
        title: 'Voyez où vous en êtes',
        text: 'Votre niveau en kanji, en mots et en grammaire, ce que vous savez déjà, et un court mélange pour aujourd’hui.',
        alt: 'L’écran d’accueil : votre niveau en kanji, en mots et en grammaire, les séries d’exercices et les leçons',
      },
      {
        name: 'Leçons',
        title: 'Suivez les leçons',
        text: 'Des unités thématiques dans l’ordre du JLPT, à partir du N5. Chacune a ses mots, sa grammaire, des exercices et un texte à lire.',
        alt: 'Une leçon de niveau N5 en cinq étapes : mots, grammaire, exercices, lecture et bilan',
      },
      {
        name: 'Lire',
        title: 'Lisez un mot dans une vraie phrase',
        text: 'Tapez sa lecture. Une erreur est expliquée sur-le-champ, et le tuteur est à un geste.',
        alt: 'Un exercice de lecture après une mauvaise réponse, avec l’explication en dessous',
      },
      {
        name: 'Kanji',
        title: 'Regardez un kanji de près',
        text: 'Ses lectures, les mots où vous l’avez rencontré, et les kanji qui partagent un élément et un son.',
        alt: 'La page du kanji 生 : ses lectures et votre aisance avec chacune',
      },
      {
        name: 'Écrire',
        title: 'Dessinez un kanji que vous ne savez pas taper',
        text: 'Tracez-le du doigt et choisissez-le parmi les candidats. La reconnaissance se fait sur votre téléphone.',
        alt: 'Le kanji 待 tracé à la main, avec les candidats reconnus par l’app',
      },
      {
        name: 'Tuteur',
        title: 'Apportez vos cours au tuteur',
        text: 'Il lit vos polycopiés, un panneau ou un menu, et une phrase que vous écrivez. Ou vous lui posez une question.',
        alt: 'L’onglet Tuteur : leçons scannées, sur le vif, écrire une phrase, demander au tuteur et les mots du cours',
      },
    ],
    english: 'Les captures montrent l’app en anglais. Elle existe aussi en français.',
  },
  tutor: {
    title: 'Un tuteur qui lit vos devoirs.',
    lead: 'Photographiez un polycopié, un panneau ou un menu. Écrivez une phrase à vous. Ou posez une question. Le tuteur part de ce que vous lui apportez.',
    keyNote:
      'Le tuteur fonctionne avec Gemini de Google et votre propre clé d’API de [Google AI Studio](https://aistudio.google.com/apikey). La clé reste dans votre navigateur. La lecture, le dictionnaire, les pages de kanji et l’écriture fonctionnent tous sans clé.',
    jobsLabel: 'Ce que fait le tuteur',
    jobs: [
      {
        name: 'Leçons scannées',
        title: 'Scannez vos devoirs',
        text: 'Photographiez un polycopié du cours. Le tuteur le lit et en fait une leçon : ses kanji, sa grammaire et ses exercices. Ce que vous y apprenez revient dans vos révisions du jour.',
        alt: 'Une leçon scannée avec ses kanji, sa grammaire et ses exercices',
      },
      {
        name: 'Sur le vif',
        title: 'Lisez un panneau ou un menu',
        text: 'Photographiez du japonais dans la rue. Le tuteur le lit, et vous voyez quels kanji vous connaissez déjà. Ajoutez les mots nouveaux pour vous, et travaillez-les avec les autres.',
        alt: 'La photo d’un panneau de gare avec chaque kanji entouré : vous en lisez cinq sur huit',
      },
      {
        name: 'Écrire une phrase',
        title: 'Écrivez une phrase à vous',
        text: 'Dites quelque chose de vrai sur vous avec un point de grammaire. Le tuteur la lit, dit ce qui marche et vous donne une chose à essayer.',
        alt: 'Une phrase à retravailler, avec une correction et la raison du tuteur',
      },
    ],
    askTitle: 'Bloqué ? Demandez au tuteur.',
    askLead:
      'Le sceau rouge est sur chaque écran. Touchez-le pour poser une question sur ce que vous regardez, puis continuez à demander.',
    sheetTitle: 'Votre tuteur',
    sheetAbout: '· À propos de [[{静|しず}か]]',
    replay: 'Rejouer',
    label: 'Tuteur · exemple',
    chatLabel: 'Un exemple de conversation avec le tuteur. Faites défiler pour la lire.',
    chat: [
      'Comment dit-on « c’était calme » ? [[静かかった]] ?',
      'Presque. [[{静|しず}か]] est un adjectif en [[な]], il ne prend donc pas [[かった]]. Il emprunte [[だ]] : [[{静|しず}かだった]], ou [[{静|しず}かでした]] à la forme polie. [[かった]] appartient aux adjectifs en [[い]] : [[{高|たか}い]] devient [[{高|たか}かった]].',
      'Comment savoir de quel type est un adjectif ?',
      'Regardez la terminaison. Un adjectif qui finit par [[い]], comme [[{高|たか}い]] ou [[{新|あたら}しい]], est presque toujours un adjectif en [[い]]. Deux pièges : [[きれい]] et [[{嫌|きら}い]] finissent par [[い]] mais sont des adjectifs en [[な]]. Donc [[きれいだった]], jamais [[きれかった]].',
      'Et le féminin ? Le pluriel ?',
      'Il n’y en a pas. Les adjectifs japonais n’ont ni genre ni nombre. [[{静|しず}かな{町|まち}]] veut dire « une ville calme » ou « des villes calmes » : le reste de la phrase vous le dit.',
    ],
  },
  accessibility: {
    eyebrow: 'Accessibilité',
    titleBefore: 'Conçu avec ',
    titleRing: 'l’accessibilité',
    titleAfter: ' en tête.',
    lead: 'Kanji Tutor vise le niveau AA des WCAG 2.2, et chaque changement est testé pour cela : chaque écran et ses principaux états, en thème clair et en thème sombre.',
    notes: 'Notes d’accessibilité',
    report: 'Signaler un obstacle',
    tryTitle: 'Essayez sur cette page',
    switches: [
      {
        label: 'Arrêter toutes les animations',
        text: 'L’app suit le réglage « réduire les animations » de votre appareil. Cette page aussi, et cet interrupteur fait de même à la main.',
      },
      {
        label: 'Enlever la couleur',
        text: 'Une réponse juste ou fausse se lit toujours : chacune a un mot et une marque.',
      },
      {
        label: 'Montrer chaque zone tactile',
        text: 'Dans l’app, chacune fait au moins 44 × 44 px, vérifié à chaque changement.',
      },
    ],
    tiles: [
      {
        title: 'Assez grand pour le doigt',
        text: 'Chaque zone tactile fait au moins 44 × 44 px. Le carré ci-dessus a cette taille.',
      },
      {
        title: 'Contraste vérifié',
        text: 'Chaque couleur de texte est testée contre son fond, en thème clair et en thème sombre.',
      },
      {
        title: 'Un focus bien visible',
        text: 'Parcourez l’app au clavier : vous voyez toujours où vous êtes.',
      },
      {
        title: 'Jamais la couleur seule',
        text: 'Une réponse juste ou fausse porte toujours un mot et une marque.',
      },
      {
        title: 'On peut toujours taper',
        text: 'Répondez au clavier à tout moment, plutôt qu’à la voix ou en dessinant.',
      },
      {
        title: 'Chaque graphique a son tableau',
        text: 'Les mêmes chiffres figurent en texte à côté de chaque graphique.',
      },
    ],
  },
  ticker: {
    label: 'Discret, et à vous',
    items: [
      'Fonctionne hors ligne',
      'Sans compte',
      'Ni séries ni points',
      'Vos données restent dans votre navigateur',
    ],
  },
  install: {
    eyebrow: 'Installer',
    title: 'Pas de boutique. Directement sur votre écran d’accueil.',
    lead: 'Kanji Tutor est une application web : il n’y a rien à télécharger dans une boutique. Sur votre écran d’accueil, elle s’ouvre en plein écran, fonctionne hors ligne et garde votre progression sur votre appareil.',
    group: 'Votre appareil',
    devices: { iphone: 'iPhone', android: 'Android', computer: 'Ordinateur' },
    tablet: 'iPad',
    picked: 'Choisi pour votre appareil : {device}, {browser}.',
    showing: 'Étapes pour : {device}, {browser}.',
    anyBrowser: 'votre navigateur',
    chromeOrEdge: 'Chrome ou Edge',
    shareIcon: 'l’icône Partager',
    menuIcon: 'trois points',
    steps: {
      'iphone.safari': [
        'Ouvrez **{app}** dans Safari.',
        'Touchez **Partager** {share}. Si vous ne le voyez pas, touchez d’abord ···.',
        'Choisissez **Sur l’écran d’accueil**, puis Ajouter.',
      ],
      'iphone.other': [
        'Ouvrez **{app}** dans {browser}.',
        'Touchez **Partager** {share}, dans la barre d’adresse ou dans le menu.',
        'Choisissez **Sur l’écran d’accueil**, puis Ajouter.',
      ],
      'android.chrome': [
        'Ouvrez **{app}** dans Chrome.',
        'Ouvrez le menu {menu} en haut à droite.',
        'Touchez **Ajouter à l’écran d’accueil**, ou Installer l’application.',
      ],
      'android.other': [
        'Ouvrez **{app}** dans {browser}.',
        'Ouvrez le menu du navigateur.',
        'Touchez **Ajouter à l’écran d’accueil**, ou Installer.',
      ],
      'computer.chrome': [
        'Ouvrez **{app}** dans {browser}.',
        'Cliquez sur l’icône d’installation, à droite de la barre d’adresse.',
        'Confirmez avec **Installer**. L’app s’ouvre dans sa propre fenêtre.',
      ],
      'computer.safari': [
        'Ouvrez **{app}** dans Safari.',
        'Dans la barre des menus, choisissez **Fichier**, puis Ajouter au Dock.',
        'Confirmez avec **Ajouter**. L’app s’ouvre dans sa propre fenêtre.',
      ],
      'computer.firefox': [
        'Ouvrez **{app}** dans Firefox. Elle fonctionne de la même façon dans un onglet.',
        'Ajoutez-la aux marque-pages ou épinglez l’onglet pour la garder sous la main.',
        'Pour une fenêtre à part, ouvrez-la dans Chrome ou Edge et installez-la de là.',
      ],
    },
    open: 'Ouvrir {app}',
  },
  openSource: {
    title: 'Open source',
    lead: 'Publié sous licence MIT. Lisez le code, lancez-le, ou envoyez un correctif.',
    github: 'Voir sur GitHub',
    credits:
      'Données de dictionnaire de JMdict, KANJIDIC2 et KRADFILE (EDRDG), phrases de Tatoeba, tracés des traits de KanjiVG.',
    licences: 'Licences',
  },
  closing: {
    title: 'Commencez à apprendre maintenant.',
    open: 'Ouvrir l’app',
  },
  footer: {
    links: 'Pied de page',
    open: 'Ouvrir l’app',
    accessibility: 'Accessibilité',
    github: 'GitHub',
    licences: 'Licences',
    site: 'Le code de ce site',
    language: 'Langue',
  },
  notFound: {
    title: 'Page introuvable',
    lead: 'Cette adresse n’a pas de page.',
    home: 'Aller à l’accueil',
  },
};
