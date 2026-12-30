/** The Spanish text of the site. The shape, and the markup a string may use, are in `en.ts`. */
import type { Messages } from './en.ts';

export const es: Messages = {
  meta: {
    title: 'Kanji Tutor: aprende a leer kanji en frases reales',
    description:
      'Kanji Tutor es una aplicación web gratuita y de código abierto para leer kanji japoneses en frases reales, desde tus primeros kanji hasta el JLPT N3. Sin cuenta, y sin conexión.',
    imageAlt: 'Kanji Tutor: aprende a leer kanji en frases reales.',
    keywords: 'kanji, japonés, lectura, JLPT N3, furigana, repetición espaciada, código abierto',
  },
  header: {
    skip: 'Saltar al contenido',
    home: 'Kanji Tutor, inicio de la página',
    open: 'Abrir la app',
    scheme: {
      system: 'Tema: sistema. Cambiar a claro',
      light: 'Tema: claro. Cambiar a oscuro',
      dark: 'Tema: oscuro. Cambiar a sistema',
    },
  },
  hero: {
    title: 'Aprende kanji leyéndolos',
    lead: 'Frases reales, desde tus primeros kanji hasta el JLPT N3. Gratis, de código abierto, y funciona en tu navegador.',
    open: 'Abrir la app',
    install: 'Cómo instalarla',
    also: 'También en',
    scroll: 'Desplázate para ver cómo funciona',
    pause: 'Pausar el movimiento',
    drawn: 'El kanji {char}, escrito trazo a trazo',
    meanings: ['agua', 'montaña', 'fuego', 'río', 'árbol', 'persona'],
  },
  read: {
    eyebrow: 'Leer',
    title: 'Primero una frase. Las lecturas, cuando las necesites.',
    first: 'Empiezas con una frase entera, no con una tarjeta.',
    keepScrolling: 'Sigue bajando.',
    second:
      'En una sesión escribes la lectura de una palabra marcada. El resto de la frase es su contexto.',
    third:
      '**«Espero a mi amigo en la estación.»** Los repasos traen cada palabra de vuelta poco antes de que la olvides.',
  },
  demo: {
    eyebrow: 'Tu turno',
    title: 'Pruébalo tú mismo.',
    lead: 'Elige cómo se lee la palabra marcada. Toca cualquier otra palabra para ver qué significa.',
    count: '{n} de {total}',
    prompt: '¿Cómo se lee {word} aquí?',
    right: 'Correcto',
    readAs: 'Se lee {answer}',
    notQuite: 'No del todo',
    picked: 'Elegiste {picked}. Se lee {answer}.',
    ask: 'Preguntar',
    askHint: '¿Atascado? Pide una pista al tutor.',
    tutorLabel: 'Tutor · ejemplo',
    sampleNote:
      'En esta página la respuesta está escrita de antemano. En la app, el tutor responde en directo.',
    next: 'Siguiente frase',
    review: 'Ver el resumen',
    reviewTitle: 'Resumen',
    reviewRight: 'Lecturas correctas',
    reviewAgain: 'Para repasar',
    reviewPicked: 'Elegiste {picked}',
    again: 'Volver a intentarlo',
    sentences: [
      {
        translation: '«Te presento a mi hermana.»',
        glosses: [
          'mi',
          'hermana mayor (a quien se presenta)',
          'presentación',
          'hacer, forma cortés',
        ],
        hint: 'Una pista: tiene cuatro tiempos, y el primer kanji acaba en vocal larga.',
        why: '[[紹]] tiene una vocal larga, [[しょう]], y [[介]] se lee [[かい]]: [[しょうかい]]. El mismo [[しょう]] suena en [[招待]] ([[しょうたい]], una invitación), que comparte el componente [[召]]. Sin la [[う]] se convierte en [[しょかい]], [[初回]], «la primera vez».',
      },
      {
        translation: '«Un hombre es un niño toda su vida.»',
        glosses: ['un hombre (el tema)', 'toda una vida', 'niño', 'ser, estilo escrito'],
        hint: 'Una pista: [[生]] tiene varias lecturas. Aquí toma la larga, como en [[一生懸命]].',
        why: '[[生]] se lee aquí [[しょう]], así que [[一生]] es [[いっしょう]]: un tiempo más que [[いっしょ]]. Esa palabra más corta es [[一緒]], «juntos». Un sonido de diferencia, y otra palabra.',
      },
      {
        translation: '«Espero a mi amigo en la estación.»',
        glosses: ['en la estación', 'amigo', 'marca lo que se espera', 'esperar, forma cortés'],
        hint: 'Una pista: [[友]] conserva su lectura, [[とも]]. Fíjate en qué le pasa al primer sonido de [[達]] después.',
        why: '[[友]] se lee [[とも]]. Después, [[達]] se suaviza de [[たち]] a [[だち]]: [[ともだち]]. Esta suavización del primer sonido de la segunda mitad de una palabra se llama rendaku, y la verás a menudo.',
      },
    ],
  },
  kanji: {
    eyebrow: 'Kanji',
    title: 'Cada kanji, de cerca.',
    lead: 'Cada uno tiene su página: sus lecturas, lo bien que lees cada una, las palabras donde lo encontraste, y los kanji que comparten con él un componente y un sonido.',
    drawn: 'El kanji 水, escrito un trazo cada vez en un cuadro de práctica',
    order: 'El orden de los trazos de 水, en cuatro pasos',
    wednesday: 'miércoles',
    waterSupply: 'agua corriente',
    caption: 'agua · 4 trazos, en orden',
  },
  screens: {
    eyebrow: 'La app',
    title: 'Un vistazo por dentro.',
    choose: 'Elegir una parte de la app',
    show: 'Mostrar: {name}',
    items: [
      {
        name: 'Inicio',
        title: 'Mira dónde estás',
        text: 'Tu nivel en kanji, palabras y gramática, lo que ya sabes, y una mezcla corta para hoy.',
        alt: 'La pantalla de inicio: tu nivel en kanji, palabras y gramática, las series de práctica y las lecciones',
      },
      {
        name: 'Lecciones',
        title: 'Sigue las lecciones',
        text: 'Unidades temáticas en el orden del JLPT, desde el N5. Cada una tiene sus palabras, su gramática, práctica y un texto para leer.',
        alt: 'Una lección de nivel N5 en cinco pasos: palabras, gramática, práctica, lectura y repaso final',
      },
      {
        name: 'Leer',
        title: 'Lee una palabra en una frase real',
        text: 'Escribe su lectura. Un fallo se explica al momento, y el tutor está a un toque.',
        alt: 'Un ejercicio de lectura tras una respuesta equivocada, con la explicación debajo',
      },
      {
        name: 'Kanji',
        title: 'Mira un kanji de cerca',
        text: 'Sus lecturas, las palabras donde lo encontraste, y los kanji que comparten un componente y un sonido.',
        alt: 'La página del kanji 生: sus lecturas y lo bien que lees cada una',
      },
      {
        name: 'Escribir',
        title: 'Dibuja un kanji que no sabes teclear',
        text: 'Escríbelo con el dedo y elígelo entre los candidatos. El reconocimiento se hace en tu teléfono.',
        alt: 'El kanji 待 dibujado a mano, con los candidatos que reconoció la app',
      },
      {
        name: 'Tutor',
        title: 'Trae tus clases al tutor',
        text: 'Lee tus hojas de clase, un cartel o un menú, y una frase que escribes. O le haces una pregunta.',
        alt: 'La pestaña Tutor: lecciones escaneadas, en la calle, escribir una frase, preguntar al tutor y palabras de clase',
      },
    ],
    english: 'Las capturas muestran la app en inglés. También está en español.',
  },
  tutor: {
    title: 'Un tutor que lee tus deberes.',
    lead: 'Fotografía una hoja de clase, un cartel o un menú. Escribe una frase tuya. O haz una pregunta. El tutor parte de lo que le traes.',
    keyNote:
      'El tutor funciona con Gemini de Google y tu propia clave de API de [Google AI Studio](https://aistudio.google.com/apikey). La clave se queda en tu navegador. La lectura, el diccionario, las páginas de kanji y la escritura funcionan sin clave.',
    jobsLabel: 'Lo que hace el tutor',
    jobs: [
      {
        name: 'Lecciones escaneadas',
        title: 'Escanea tus deberes',
        text: 'Fotografía una hoja de clase. El tutor la lee y hace con ella una lección: sus kanji, su gramática y sus ejercicios. Lo que aprendes ahí vuelve en tus repasos diarios.',
        alt: 'Una lección escaneada con sus kanji, su gramática y sus ejercicios',
      },
      {
        name: 'En la calle',
        title: 'Lee un cartel o un menú',
        text: 'Fotografía japonés en la calle. El tutor lo lee y ves qué kanji ya conoces. Añade las palabras que son nuevas para ti y practícalas con las demás.',
        alt: 'La foto de un cartel de estación con cada kanji rodeado: lees cinco de los ocho',
      },
      {
        name: 'Escribir una frase',
        title: 'Escribe una frase tuya',
        text: 'Di algo cierto sobre ti con un punto de gramática. El tutor la lee, dice qué funciona y te da una cosa que probar.',
        alt: 'Una frase por mejorar, con una corrección y la razón del tutor',
      },
    ],
    askTitle: '¿Atascado? Pregunta al tutor.',
    askLead:
      'El sello rojo está en cada pantalla. Tócalo para preguntar sobre lo que estás viendo, y sigue preguntando.',
    sheetTitle: 'Tu tutor',
    sheetAbout: '· Sobre [[{静|しず}か]]',
    replay: 'Repetir',
    label: 'Tutor · ejemplo',
    chatLabel: 'Una conversación de ejemplo con el tutor. Desplázate para leerla.',
    chat: [
      '¿Cómo se dice «estaba tranquilo»? ¿[[静かかった]]?',
      'Casi. [[{静|しず}か]] es un adjetivo en [[な]], así que no admite [[かった]]. Toma prestado [[だ]]: [[{静|しず}かだった]], o [[{静|しず}かでした]] en la forma cortés. [[かった]] es de los adjetivos en [[い]]: [[{高|たか}い]] pasa a [[{高|たか}かった]].',
      '¿Cómo sé de qué tipo es un adjetivo?',
      'Mira la terminación. Uno que acaba en [[い]], como [[{高|たか}い]] o [[{新|あたら}しい]], es casi siempre un adjetivo en [[い]]. Dos trampas: [[きれい]] y [[{嫌|きら}い]] acaban en [[い]] pero son adjetivos en [[な]]. Así que [[きれいだった]], nunca [[きれかった]].',
      '¿Y el femenino? ¿El plural?',
      'No hay ninguno. Los adjetivos japoneses no tienen género ni número. [[{静|しず}かな{町|まち}]] es «una ciudad tranquila» o «ciudades tranquilas»: el resto de la frase te lo dice.',
    ],
  },
  accessibility: {
    eyebrow: 'Accesibilidad',
    titleBefore: 'Hecho con la ',
    titleRing: 'accesibilidad',
    titleAfter: ' en mente.',
    lead: 'Kanji Tutor apunta al nivel AA de las WCAG 2.2, y cada cambio se prueba para ello: cada pantalla y sus estados principales, en el tema claro y en el oscuro.',
    notes: 'Notas de accesibilidad',
    report: 'Avisar de una barrera',
    tryTitle: 'Pruébalo en esta página',
    switches: [
      {
        label: 'Detener todo el movimiento',
        text: 'La app sigue el ajuste de reducir movimiento de tu dispositivo. Esta página también, y este interruptor hace lo mismo a mano.',
      },
      {
        label: 'Quitar el color',
        text: 'Las respuestas correctas y las equivocadas se leen igual: cada una lleva una palabra y una marca.',
      },
      {
        label: 'Mostrar cada zona táctil',
        text: 'En la app cada una mide al menos 44 × 44 px, comprobado en cada cambio.',
      },
    ],
    tiles: [
      {
        title: 'Lo bastante grande para tocar',
        text: 'Cada zona táctil mide al menos 44 × 44 px. El cuadrado de arriba tiene ese tamaño.',
      },
      {
        title: 'Contraste comprobado',
        text: 'Cada color de texto se prueba contra su fondo, en el tema claro y en el oscuro.',
      },
      {
        title: 'Un foco que se ve',
        text: 'Recorre la app con el teclado y siempre ves dónde estás.',
      },
      {
        title: 'Nunca solo el color',
        text: 'Una respuesta correcta o equivocada siempre lleva una palabra y una marca.',
      },
      {
        title: 'Siempre puedes teclear',
        text: 'Responde con el teclado en cualquier momento, en vez de con la voz o dibujando.',
      },
      {
        title: 'Cada gráfico tiene su tabla',
        text: 'Los mismos números aparecen en texto junto a cada gráfico.',
      },
    ],
  },
  ticker: {
    label: 'Tranquila, y tuya',
    items: [
      'Funciona sin conexión',
      'Sin cuenta',
      'Sin rachas ni puntos',
      'Tus datos se quedan en tu navegador',
    ],
  },
  install: {
    eyebrow: 'Instalar',
    title: 'Sin tienda. Directo a tu pantalla de inicio.',
    lead: 'Kanji Tutor es una aplicación web, así que no hay nada que descargar de una tienda. En tu pantalla de inicio se abre a pantalla completa, funciona sin conexión y guarda tu progreso en tu dispositivo.',
    group: 'Tu dispositivo',
    devices: { iphone: 'iPhone', android: 'Android', computer: 'Ordenador' },
    tablet: 'iPad',
    picked: 'Elegido para tu dispositivo: {device}, {browser}.',
    showing: 'Pasos para: {device}, {browser}.',
    anyBrowser: 'tu navegador',
    chromeOrEdge: 'Chrome o Edge',
    shareIcon: 'el icono Compartir',
    menuIcon: 'tres puntos',
    steps: {
      'iphone.safari': [
        'Abre **{app}** en Safari.',
        'Toca **Compartir** {share}. Si no lo ves, toca ··· primero.',
        'Elige **Añadir a pantalla de inicio** y luego Añadir.',
      ],
      'iphone.other': [
        'Abre **{app}** en {browser}.',
        'Toca **Compartir** {share}, en la barra de direcciones o en el menú.',
        'Elige **Añadir a pantalla de inicio** y luego Añadir.',
      ],
      'android.chrome': [
        'Abre **{app}** en Chrome.',
        'Abre el menú {menu} arriba a la derecha.',
        'Toca **Añadir a pantalla de inicio**, o Instalar aplicación.',
      ],
      'android.other': [
        'Abre **{app}** en {browser}.',
        'Abre el menú del navegador.',
        'Toca **Añadir a pantalla de inicio**, o Instalar.',
      ],
      'computer.chrome': [
        'Abre **{app}** en {browser}.',
        'Haz clic en el icono de instalar, a la derecha de la barra de direcciones.',
        'Confirma con **Instalar**. Se abre en su propia ventana.',
      ],
      'computer.safari': [
        'Abre **{app}** en Safari.',
        'En la barra de menús, elige **Archivo** y luego Añadir al Dock.',
        'Confirma con **Añadir**. Se abre en su propia ventana.',
      ],
      'computer.firefox': [
        'Abre **{app}** en Firefox. Funciona igual en una pestaña.',
        'Guárdala en marcadores o fija la pestaña para tenerla a mano.',
        'Para una ventana propia, ábrela en Chrome o Edge e instálala desde ahí.',
      ],
    },
    open: 'Abrir {app}',
  },
  openSource: {
    title: 'Código abierto',
    lead: 'Público bajo la licencia MIT. Léelo, ejecútalo o envía un arreglo.',
    github: 'Ver en GitHub',
    credits:
      'Datos de diccionario de JMdict, KANJIDIC2 y KRADFILE (EDRDG), frases de Tatoeba, trazos de KanjiVG.',
    licences: 'Licencias',
  },
  closing: {
    title: 'Empieza a aprender ahora.',
    open: 'Abrir la app',
  },
  footer: {
    links: 'Pie de página',
    open: 'Abrir la app',
    accessibility: 'Accesibilidad',
    github: 'GitHub',
    licences: 'Licencias',
    site: 'El código de este sitio',
    language: 'Idioma',
  },
  notFound: {
    title: 'Página no encontrada',
    lead: 'Esta dirección no tiene página.',
    home: 'Ir al inicio',
  },
};
