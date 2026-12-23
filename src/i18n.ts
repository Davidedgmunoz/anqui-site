export type Lang = 'es' | 'en';

export const APP_STORE_URL = 'https://apps.apple.com/app/id6828231360';

/**
 * Turn on once the Mac version is approved and on sale. It swaps the "coming soon" placeholder for
 * a real button (same App Store record as iOS) and switches the platform copy, the structured data
 * and the Open Graph image to include the Mac.
 */
export const MAC_AVAILABLE = false;

/** Picks the copy for the platforms on sale: `withMac` once the Mac version is out. */
export function platform<T>(copy: { ios: T; withMac: T }): T {
  return MAC_AVAILABLE ? copy.withMac : copy.ios;
}

export const strings = {
  es: {
    htmlLang: 'es',
    title: 'Anqui 暗記 · Japonés con repaso espaciado',
    description: {
      ios: 'Anqui es una app de tarjetas para estudiar japonés en iPhone y iPad: repaso espaciado con FSRS, furigana, lectura en voz alta y sincronización con tu iCloud privado.',
      withMac: 'Anqui es una app de tarjetas para estudiar japonés en iPhone, iPad y Mac: repaso espaciado con FSRS, furigana, lectura en voz alta y sincronización con tu iCloud privado.',
    },
    nav: { home: 'Inicio', privacy: 'Privacidad', support: 'Soporte', credits: 'Créditos', other: 'English' },
    store: { small: 'Descárgala en el', big: 'App Store', mac: 'Mac', soon: 'próximamente', macSmall: 'Descárgala en el', macBig: 'Mac App Store' },
    hero: {
      eyebrow: 'Tarjetas para estudiar japonés',
      h1a: 'Japonés que',
      h1b: 'se queda.',
      lead: 'Unos minutos al día. Anqui te muestra justo las tarjetas que estás por olvidar y deja el resto para después.',
      hint: 'Tócame',
      platforms: { ios: 'iPhone y iPad · sin cuentas, sin anuncios', withMac: 'iPhone, iPad y Mac · sin cuentas, sin anuncios' },
      shotAlt: 'Pantalla de mazos de Anqui con las tarjetas pendientes de hoy',
    },
    demo: {
      kicker: 'Pruébalo aquí mismo',
      h2: 'Un repaso de verdad, sin instalar nada',
      lead: 'Muestra la respuesta, escucha la lectura y califícate. Cada botón te dice cuándo la vuelves a ver, igual que en la app.',
      flip: 'Mostrar respuesta',
      furigana: 'Furigana',
      listen: 'Escuchar',
      grades: ['Otra vez', 'Difícil', 'Bien', 'Fácil'],
      left: 'pendientes',
      keys: 'Teclado: espacio muestra la respuesta, 1 a 4 califica',
      doneTitle: 'Nada por repasar',
      doneText: 'Eso fue todo por hoy. En la app, tus tarjetas vuelven justo antes de que las olvides.',
      again: 'Otra ronda',
      bubbles: { idle: 'がんばって！', good: 'すごい！', again: 'もう一回！', hard: 'ふむふむ…', done: 'おやすみ…', theme: 'きれい！' },
      bubbleNotes: { idle: '¡Ánimo!', good: '¡Genial!', again: '¡Una vez más!', hard: 'Mmm…', done: 'Buenas noches…', theme: '¡Qué bonito!' },
    },
    cards: [
      { front: '食[た]べる', reading: 'たべる', meaning: 'comer', ex: '朝[あさ]ごはんを食[た]べる。', exT: 'Desayunar.' },
      { front: '猫[ねこ]', reading: 'ねこ', meaning: 'gato', ex: '猫[ねこ]が好[す]きです。', exT: 'Me gustan los gatos.' },
      { front: '毎日[まいにち]', reading: 'まいにち', meaning: 'todos los días', ex: '毎日[まいにち]勉強[べんきょう]する。', exT: 'Estudio todos los días.' },
      { front: '忘[わす]れる', reading: 'わすれる', meaning: 'olvidar', ex: '名前[なまえ]を忘[わす]れた。', exT: 'Olvidé el nombre.' },
    ],
    fsrs: {
      kicker: 'Repaso espaciado con FSRS',
      h2: 'Repasa justo antes de olvidar',
      lead: 'Tu memoria de cada tarjeta cae con el tiempo. FSRS, un modelo moderno de memoria, calcula cuándo llegará a tu objetivo de retención y programa el repaso para ese día. Cada repaso hace que el siguiente quede más lejos.',
      slider: 'Retención objetivo',
      reviews: 'repasos en 4 meses',
      next: 'próximo intervalo',
      days: 'd',
      axis: 'días',
      note: 'Ilustración simplificada de una sola tarjeta. En la app, FSRS ajusta cada tarjeta con tus respuestas.',
      low: 'Menos repasos, olvidas más',
      high: 'Más repasos, olvidas menos',
    },
    jp: {
      kicker: 'Pensada para el japonés',
      h2: 'No es una app genérica con kanji pegados',
      n1: { t: 'Una nota, tres tarjetas', d: 'Japonés → significado, significado → japonés y comprensión auditiva. Cada una con su propio calendario.' , labels: ['Reconocer', 'Producir', 'Escuchar'] },
      n2: { t: 'Furigana donde lo necesitas', d: 'Sobre los kanji, y puedes ocultarlo en la pregunta para no hacerte trampa.' },
      n3: { t: 'Lee el kana, no el kanji', d: 'La voz japonesa del sistema lee la lectura en kana, así la pronunciación sale correcta.' },
      type: { t: 'Escribe la lectura', d: 'Escríbela en romaji aquí abajo: se convierte a kana y ves exactamente en qué se diferencia de la respuesta.', label: 'Lectura de 忘れる', placeholder: 'wasureru', ok: '¡Correcto!', hint: 'Prueba a equivocarte: «wasuru»' },
    },
    habit: {
      kicker: 'Mantén el hábito',
      h2: 'Un poco cada día, y se nota',
      lead: 'Racha de estudio, medallas por rachas largas, mapa de actividad, retención real frente a tu objetivo y widgets con las tarjetas de hoy.',
      streak: 'días de racha',
      medals: 'Medallas que vas desbloqueando',
    },
    more: {
      h2: 'Y todo lo demás',
      items: [
        { k: '.apkg', t: 'Importa tus mazos', d: 'Paquetes .apkg con su historial de repasos, o texto .tsv eligiendo qué campo va a cada lugar.' },
        { k: '検索', t: 'Busca en kanji o kana', d: 'Entre todas tus notas, con filtros por mazo, estado y etiqueta.' },
        { k: '⌘', t: 'Atajos y háptica', d: 'Teclado en iPad, vibración en iPhone y un recordatorio diario con tus pendientes.' },
        { k: '戻', t: 'Deshacer y posponer', d: 'Deshaz una respuesta, deja una tarjeta para mañana o suspéndela sin perder su historial.' },
      ],
    },
    themes: {
      kicker: 'Temas de color',
      h2: 'Vístela a tu gusto',
      lead: 'Los mismos temas de la app. Elige uno y mira cómo cambia esta página.',
      names: { anqui: 'Anqui', sakura: 'Sakura', matcha: 'Matcha', noche: 'Noche', neon: 'Neón' },
    },
    kana: {
      kicker: 'Pestaña Kana',
      h2: 'Hiragana y katakana, desde cero',
      lead: 'Las tablas de kana, coloreadas según cuánto conoces cada carácter, para practicar una fila, una columna o todo el silabario. Pasa el cursor para ver el romaji y toca un kana para escucharlo.',
      hira: 'Hiragana',
      kata: 'Katakana',
    },
    widgets: { today: 'Pendientes hoy', word: 'Palabra estudiada', fresh: 'Nuevas', learning: 'Aprendiendo', reviews: 'Repasos', hint: 'Los widgets siguen a la demo de arriba: califica una tarjeta y mira.' },
    road: {
      kicker: 'Lo que viene',
      h2: 'Próximas paradas',
      lead: 'Anqui sigue creciendo. Esto es lo que ya salió y lo que está en camino.',
      stops: [
        { v: '1.0', state: 'En el App Store', items: ['Repaso espaciado con FSRS', 'Furigana y lectura en voz alta', 'Importar .apkg y .tsv', 'Widgets, racha y medallas', 'Sincronización con iCloud'] },
        { v: '1.1', state: 'En el App Store', items: ['Pestaña Kana: tablas de hiragana y katakana coloreadas según cuánto conoces cada carácter, para practicar una fila, una columna o todo', 'Escribe el significado en reconocimiento y escucha, y la respuesta en japonés también en romaji o kanji', 'Anqui Supporter: compra única y opcional para apoyar la app (Anqui sigue siendo gratis), con estadísticas avanzadas, un ícono con corona y una medalla', 'Una breve introducción la primera vez que abres la app', 'Elige qué mazos exportar', 'Comparte tus medallas', 'En Ajustes: la última sincronización y calificar Anqui'] },
        { v: '1.2', state: 'En desarrollo', items: ['Diccionario japonés integrado en Buscar y en el editor de notas', 'Deshacer y rehacer al borrar o editar notas y mazos', 'Importar notas en JSON, con un prompt listo para pedírselas a una IA', 'Captura rápida con Siri y Atajos: «Agregar palabra»', 'Guía de Anqui y consejos dentro de la app', 'Medallas por las notas de tu colección'] },
      ],
      note: 'Los planes pueden cambiar: lo que está en desarrollo todavía no tiene fecha.',
      soon: 'Próximamente',
      watch: { t: 'Apple Watch', d: 'Tus palabras estudiadas y tu racha en la muñeca.', streak: 'racha' },
      mac: { t: 'Mac', d: 'La misma app, con atajos de teclado y ventana grande.', wip: 'En construcción' },
    },
    companion: {
      fsrs: ['復習！', '¡A repasar!'],
      japanese: ['日本語！', '¡Japonés!'],
      habit: ['毎日！', '¡Todos los días!'],
      kana: ['あいうえお', 'a · i · u · e · o'],
      themes: ['きれい！', '¡Qué bonito!'],
      more: ['まだある！', '¡Hay más!'],
      roadmap: ['もうすぐ！', '¡Ya casi!'],
    },
    privacy: {
      kicker: 'Privada por diseño',
      h2: 'Tus tarjetas son tuyas',
      lead: 'Tu colección queda en tu dispositivo y, si tienes iCloud, se sincroniza con tu base de datos privada. El desarrollador no puede ver tus datos.',
      stamps: ['Sin cuentas', 'Sin anuncios', 'Sin analíticas', 'Sin rastreo'],
      link: 'Leer la política de privacidad',
    },
    cta: { h2: 'Empieza hoy. Mañana te acuerdas.', lead: { ios: 'Anqui para iPhone y iPad.', withMac: 'Anqui para iPhone, iPad y Mac.' } },
    footer: { made: 'Anqui es una app independiente y no está afiliada a ningún otro programa de tarjetas de estudio.' },
  },
  en: {
    htmlLang: 'en',
    title: 'Anqui 暗記 · Japanese with spaced repetition',
    description: {
      ios: 'Anqui is a flashcard app for studying Japanese on iPhone and iPad: spaced repetition with FSRS, furigana, read-aloud and sync with your private iCloud.',
      withMac: 'Anqui is a flashcard app for studying Japanese on iPhone, iPad and Mac: spaced repetition with FSRS, furigana, read-aloud and sync with your private iCloud.',
    },
    nav: { home: 'Home', privacy: 'Privacy', support: 'Support', credits: 'Credits', other: 'Español' },
    store: { small: 'Download on the', big: 'App Store', mac: 'Mac', soon: 'coming soon', macSmall: 'Download on the', macBig: 'Mac App Store' },
    hero: {
      eyebrow: 'Flashcards for studying Japanese',
      h1a: 'Japanese',
      h1b: 'that sticks.',
      lead: 'A few minutes a day. Anqui shows you exactly the cards you are about to forget and leaves the rest for later.',
      hint: 'Tap me',
      platforms: { ios: 'iPhone and iPad · no accounts, no ads', withMac: 'iPhone, iPad and Mac · no accounts, no ads' },
      shotAlt: "Anqui's deck screen with the cards due today",
    },
    demo: {
      kicker: 'Try it right here',
      h2: 'A real review, nothing to install',
      lead: 'Show the answer, listen to the reading and grade yourself. Each button tells you when you will see it again, just like in the app.',
      flip: 'Show answer',
      furigana: 'Furigana',
      listen: 'Listen',
      grades: ['Again', 'Hard', 'Good', 'Easy'],
      left: 'left',
      keys: 'Keyboard: space shows the answer, 1 to 4 grades',
      doneTitle: 'Nothing to review',
      doneText: 'That is all for today. In the app, your cards come back right before you forget them.',
      again: 'Another round',
      bubbles: { idle: 'がんばって！', good: 'すごい！', again: 'もう一回！', hard: 'ふむふむ…', done: 'おやすみ…', theme: 'きれい！' },
      bubbleNotes: { idle: 'You can do it!', good: 'Amazing!', again: 'One more time!', hard: 'Hmm…', done: 'Good night…', theme: 'So pretty!' },
    },
    cards: [
      { front: '食[た]べる', reading: 'たべる', meaning: 'to eat', ex: '朝[あさ]ごはんを食[た]べる。', exT: 'To eat breakfast.' },
      { front: '猫[ねこ]', reading: 'ねこ', meaning: 'cat', ex: '猫[ねこ]が好[す]きです。', exT: 'I like cats.' },
      { front: '毎日[まいにち]', reading: 'まいにち', meaning: 'every day', ex: '毎日[まいにち]勉強[べんきょう]する。', exT: 'I study every day.' },
      { front: '忘[わす]れる', reading: 'わすれる', meaning: 'to forget', ex: '名前[なまえ]を忘[わす]れた。', exT: 'I forgot the name.' },
    ],
    fsrs: {
      kicker: 'Spaced repetition with FSRS',
      h2: 'Review right before you forget',
      lead: 'Your memory of each card fades over time. FSRS, a modern memory model, works out when it will reach your target retention and schedules the review for that day. Every review pushes the next one further away.',
      slider: 'Target retention',
      reviews: 'reviews in 4 months',
      next: 'next interval',
      days: 'd',
      axis: 'days',
      note: 'Simplified illustration of a single card. In the app, FSRS tunes every card from your answers.',
      low: 'Fewer reviews, more forgetting',
      high: 'More reviews, less forgetting',
    },
    jp: {
      kicker: 'Built for Japanese',
      h2: 'Not a generic app with kanji bolted on',
      n1: { t: 'One note, three cards', d: 'Japanese → meaning, meaning → Japanese and listening. Each one on its own schedule.', labels: ['Recognize', 'Produce', 'Listen'] },
      n2: { t: 'Furigana where you need it', d: 'Above the kanji, and you can hide it on the question so you do not cheat.' },
      n3: { t: 'Reads the kana, not the kanji', d: 'The system Japanese voice reads the kana reading, so the pronunciation comes out right.' },
      type: { t: 'Type the reading', d: 'Type it in romaji below: it turns into kana and you see exactly how it differs from the answer.', label: 'Reading of 忘れる', placeholder: 'wasureru', ok: 'Correct!', hint: 'Try getting it wrong: "wasuru"' },
    },
    habit: {
      kicker: 'Keep the habit',
      h2: 'A little every day adds up',
      lead: 'Study streak, medals for long streaks, an activity map, real retention against your target, and widgets with today\'s cards.',
      streak: 'day streak',
      medals: 'Medals you unlock along the way',
    },
    more: {
      h2: 'And everything else',
      items: [
        { k: '.apkg', t: 'Import your decks', d: '.apkg packages with their review history, or tab-separated .tsv text, choosing which field goes where.' },
        { k: '検索', t: 'Search in kanji or kana', d: 'Across all your notes, filtered by deck, state and tag.' },
        { k: '⌘', t: 'Shortcuts and haptics', d: 'Keyboard on iPad, haptics on iPhone and a daily reminder with your due count.' },
        { k: '戻', t: 'Undo and postpone', d: 'Undo an answer, leave a card for tomorrow or suspend it without losing its history.' },
      ],
    },
    themes: {
      kicker: 'Color themes',
      h2: 'Dress it your way',
      lead: 'The same themes as the app. Pick one and watch this page change.',
      names: { anqui: 'Anqui', sakura: 'Sakura', matcha: 'Matcha', noche: 'Noche', neon: 'Neon' },
    },
    kana: {
      kicker: 'Kana tab',
      h2: 'Hiragana and katakana, from zero',
      lead: 'The kana charts, colored by how well you know each character, to practice a row, a column or the whole syllabary. Hover to see the romaji and tap a kana to hear it.',
      hira: 'Hiragana',
      kata: 'Katakana',
    },
    widgets: { today: 'Due today', word: 'Studied word', fresh: 'New', learning: 'Learning', reviews: 'Reviews', hint: 'The widgets follow the demo above: grade a card and watch.' },
    road: {
      kicker: 'What is next',
      h2: 'Next stops',
      lead: 'Anqui keeps growing. This is what has shipped and what is on the way.',
      stops: [
        { v: '1.0', state: 'On the App Store', items: ['Spaced repetition with FSRS', 'Furigana and read-aloud', 'Import .apkg and .tsv', 'Widgets, streak and medals', 'iCloud sync'] },
        { v: '1.1', state: 'On the App Store', items: ['Kana tab: hiragana and katakana charts colored by how well you know each character, to practice a row, a column or all of it', 'Type the meaning on recognition and listening cards, and the Japanese answer in romaji or kanji too', 'Anqui Supporter: an optional one-time purchase to support the app (Anqui stays free), with advanced statistics, a crowned app icon and a medal', 'A short introduction the first time you open the app', 'Choose which decks to export', 'Share your medals', 'In Settings: your last sync, and rate Anqui'] },
        { v: '1.2', state: 'In development', items: ['Built-in Japanese dictionary in Search and the note editor', 'Undo and redo when deleting or editing notes and decks', 'Import notes as JSON, with a ready-made prompt to ask an AI for them', 'Quick capture with Siri and Shortcuts: "Add Word"', 'The Anqui guide and in-app tips', 'Medals for the notes in your collection'] },
      ],
      note: 'Plans can change: what is in development has no date yet.',
      soon: 'Coming soon',
      watch: { t: 'Apple Watch', d: 'Your studied words and your streak on your wrist.', streak: 'streak' },
      mac: { t: 'Mac', d: 'The same app, with keyboard shortcuts and a big window.', wip: 'Under construction' },
    },
    companion: {
      fsrs: ['復習！', 'Review time!'],
      japanese: ['日本語！', 'Japanese!'],
      habit: ['毎日！', 'Every day!'],
      kana: ['あいうえお', 'a · i · u · e · o'],
      themes: ['きれい！', 'So pretty!'],
      more: ['まだある！', 'There is more!'],
      roadmap: ['もうすぐ！', 'Almost there!'],
    },
    privacy: {
      kicker: 'Private by design',
      h2: 'Your cards are yours',
      lead: 'Your collection stays on your device and, if you use iCloud, syncs with your private database. The developer cannot see your data.',
      stamps: ['No accounts', 'No ads', 'No analytics', 'No tracking'],
      link: 'Read the privacy policy',
    },
    cta: { h2: 'Start today. Remember tomorrow.', lead: { ios: 'Anqui for iPhone and iPad.', withMac: 'Anqui for iPhone, iPad and Mac.' } },
    footer: { made: 'Anqui is an independent app and is not affiliated with any other flashcard program.' },
  },
} as const;

/** Site-relative URL for a page in a language; Spanish lives at the root, English under /en/. */
export function href(lang: Lang, page: '' | 'privacy' | 'support' | 'credits' = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${lang === 'en' ? 'en/' : ''}${page ? `${page}/` : ''}`;
}
