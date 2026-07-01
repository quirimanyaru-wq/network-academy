// Network Academy — Datos del curso
// Primer curso real de la academia: "Especulación en Bolsa — El Método Cava".
// Construido sobre los dos libros de José Luis Cava (El Arte de Especular y
// Sistemas de Especulación en Bolsa), nutrido con el enfoque divulgativo de
// los canales de YouTube de José Luis Cava (@JoseLuisCavatv) y Alex Ruiz
// (@AlexRuiiz), y rematado con un módulo propio: tradear con ayuda de Claude.

// --- Portadas de los dos libros base ---
const BOOK_ARTE = {
  title: "El Arte de Especular",
  author: "José Luis Cava",
  year: 2007,
  cover: { bg: "linear-gradient(155deg, #1B3A8B 0%, #061849 70%)", top: "Las técnicas que mejor funcionan", accent: "#FF6B35" }
};

const BOOK_SISTEMAS = {
  title: "Sistemas de Especulación en Bolsa",
  author: "José Luis Cava",
  year: 2003,
  cover: { bg: "linear-gradient(155deg, #0F3D2E 0%, #04261B 80%)", top: "Elliott · Wyckoff · Sistemas", accent: "#F5C518" }
};

const BOOK_INGLES = {
  title: "Inglés Básico",
  author: "Ch. K. Ogden · A. Ghio",
  year: 1968,
  cover: { bg: "linear-gradient(155deg, #B91C1C 0%, #6B0F0F 80%)", top: "Basic English · 850 palabras", accent: "#F5C518" }
};

// --- Libros base del curso de inversión (canon del value investing) ---
const BOOK_LYNCH = {
  title: "Un Paso por Delante de Wall Street",
  author: "Peter Lynch",
  year: 1989,
  cover: { bg: "linear-gradient(155deg, #0E7C5A 0%, #063A2A 80%)", top: "La ventaja del inversor pequeño", accent: "#F5C518" }
};

const BOOK_GRAHAM = {
  title: "El Inversor Inteligente",
  author: "Benjamin Graham",
  year: 1949,
  cover: { bg: "linear-gradient(155deg, #1E3A8A 0%, #0A1A44 80%)", top: "Valor, precio y margen de seguridad", accent: "#E0A82E" }
};

const BOOK_GREENBLATT = {
  title: "Puedes Ser un Genio de la Bolsa",
  author: "Joel Greenblatt",
  year: 1997,
  cover: { bg: "linear-gradient(155deg, #7C2D12 0%, #3B1206 80%)", top: "Situaciones especiales · spin-offs", accent: "#F5C518" }
};

// --- Curso ---
const COURSES = [
  {
    id: "especulacion-cava",
    slug: "especulacion-bolsa-metodo-cava",
    title: "Especulación en Bolsa — El Método Cava",
    subtitle: "Un sistema sencillo, aplicado con disciplina absoluta. De la teoría de Cava a operar de verdad — con Claude como copiloto.",
    category: "Finanzas",
    level: "Intermedio · Avanzado",
    duration: "16 h 30 min",
    modules: 12,
    lessons: 55,
    enrolled: true,
    progress: 2,
    // El curso se apoya en DOS libros
    books: [BOOK_ARTE, BOOK_SISTEMAS],
    book: BOOK_ARTE, // portada principal (compatibilidad con componentes)
    instructor: {
      name: "Mesa Network Academy",
      role: "Track curado · método José Luis Cava",
      initials: "NA",
      bio: "Este track destila los dos libros de José Luis Cava — referente del análisis técnico en español — y los cruza con la forma en que hoy se enseña a operar en los canales de Cava (@JoseLuisCavatv) y de Alex Ruiz (@AlexRuiiz). El resultado: el rigor del método clásico (tendencia, momento, Elliott, Wyckoff, ciclos y política monetaria) puesto al servicio de una operativa real, con gestión de riesgo seria y un copiloto de IA. Sustituye al instructor por tu propio nombre cuando publiques el curso."
    },
    about: {
      intro: [
        "José Luis Cava resume el oficio en una sola frase: especular es aplicar de forma recurrente un sistema sencillo, con una disciplina de hierro. No se trata de hacer análisis fabulosos, sino de obtener beneficios fabulosos.",
        "Este curso convierte sus dos libros — El Arte de Especular y Sistemas de Especulación en Bolsa — en un camino práctico: empiezas entendiendo qué es un sistema y por qué la psicología te arruina o te salva; sigues con la caja de herramientas (tendencia, momento, volumen, Elliott, Wyckoff); subes a la visión macro (ciclo presidencial y la FED); y aterrizas en gestión de riesgo y operativa intradía real, al estilo de cómo Alex Ruiz enseña a vivir del trading sin ser un gurú.",
        "El último módulo es lo que ningún libro de 2003 podía darte: cómo usar a Claude como copiloto para construir tu sistema, leer gráficos, llevar tu bitácora y, sobre todo, frenarte antes de operar por impulso."
      ],
      learnTitle: "Qué vas a saber hacer al terminar",
      learn: [
        "Redactar las reglas de un sistema de especulación propio y aplicarlo a rajatabla.",
        "Definir la tendencia con Dow, medias de 10/55 y MACD mensual y semanal, y operar a su favor.",
        "Leer el momento con MACD, estocástico, RSI, CCI y ADX, y confirmar con volumen y amplitud.",
        "Reconocer pautas de Elliott (impulso, agotamiento, correctivas) y señales de Wyckoff.",
        "Anticipar grandes movimientos con el ciclo presidencial y la lectura de la M2 / política monetaria.",
        "Dimensionar posiciones, colocar stops y gestionar el riesgo — incluso en cuentas fondeadas.",
        "Usar Claude para diseñar, ejecutar y auditar tus operaciones con disciplina."
      ],
      why: "Construimos un curso sobre libros de hace 20 años porque las herramientas envejecen, pero la naturaleza humana no cambia: el mercado sigue moviéndose entre la codicia y el miedo. Lo clásico explica por qué; lo moderno — los canales y Claude — explica cómo aplicarlo hoy."
    },
    reviews: [
      { n: "Camilo R.", r: "Llegué buscando indicadores mágicos y salí con un sistema y una bitácora. El módulo de Cava sobre la M2 me cambió la forma de ver el mercado.", role: "Trader independiente · Medellín" },
      { n: "Valentina S.", r: "El módulo de Claude es oro: ahora antes de cada entrada le paso mi checklist y me ha frenado de varias operaciones impulsivas.", role: "Cuenta fondeada · Bogotá" },
      { n: "Andrés M.", r: "La parte de Elliott y Wyckoff por fin la entendí. Y el enfoque práctico estilo Alex Ruiz hace que no se quede en teoría.", role: "Aprendiz de daily trader · Cali" }
    ],
    includes: [
      { icon: "play", text: "55 lecciones en video y texto" },
      { icon: "book", text: "Basado en los 2 libros de José Luis Cava" },
      { icon: "doc", text: "Plantillas: reglas de sistema, plan de riesgo y bitácora" },
      { icon: "spark", text: "Módulo exclusivo: tradear con ayuda de Claude" },
      { icon: "users", text: "Comunidad privada de especuladores" },
      { icon: "certificate", text: "Certificado verificable" }
    ],
    sources: [
      { kind: "book", title: "El Arte de Especular — J. L. Cava", desc: "Libro base · técnicas e indicadores" },
      { kind: "book", title: "Sistemas de Especulación en Bolsa — J. L. Cava", desc: "Libro base · Elliott, Wyckoff y sistemas" },
      { kind: "link", title: "Canal de José Luis Cava", desc: "YouTube · @JoseLuisCavatv" },
      { kind: "link", title: "Canal de Alex Ruiz", desc: "YouTube · @AlexRuiiz" }
    ]
  },
  {
    id: "ingles-basico",
    slug: "ingles-basico-850-palabras",
    title: "Inglés Básico — Habla con 850 palabras",
    subtitle: "El método Basic English de Ogden: domina el inglés de conversación con solo 850 palabras, y practícalo a diario con Claude.",
    category: "Idiomas",
    level: "Principiante",
    duration: "10 h 20 min",
    modules: 12,
    lessons: 50,
    enrolled: false,
    progress: 0,
    books: [BOOK_INGLES],
    book: BOOK_INGLES,
    instructor: {
      name: "Mesa Network Academy",
      role: "Track curado · método Basic English (Ogden / Ghio)",
      initials: "NA",
      bio: "Este curso adapta el clásico 'Inglés Básico' de Charles K. Ogden y Augusto Ghio — el sistema Basic English que demuestra que con solo 850 palabras bien elegidas puedes mantener cualquier conversación. Pensado para hispanohablantes: en lugar de poner a un inglés a enseñarte, te pone a ti a aprender, con explicaciones sencillas, mucha práctica y exámenes en cada lección. El módulo final convierte a Claude en tu tutor de inglés disponible 24/7. Sustituye al instructor por tu propio nombre cuando publiques el curso."
    },
    about: {
      intro: [
        "Tras seis o más años estudiando inglés en el colegio, mucha gente sigue sin poder sostener la conversación más simple. El problema, según Ogden y Ghio, no eres tú: son los métodos innecesariamente complicados. El Inglés Básico le da la vuelta — en vez de poner a un inglés a enseñarte, te pone a ti a aprender.",
        "La idea es radical y práctica: con un núcleo de 850 palabras cuidadosamente elegidas puedes expresar prácticamente todo lo que necesitas en el día a día. No hay nada que falte, pero tampoco nada que sobre. Sobre esa base construirás la gramática esencial paso a paso: el verbo to be, los tiempos, las preguntas, la negación, los comparativos y los phrasal verbs.",
        "Y como hoy tienes algo que los estudiantes de 1968 no tenían, el último módulo te enseña a usar a Claude como tutor: para conversar sin miedo, corregir tus errores, practicar pronunciación y ampliar vocabulario a tu ritmo."
      ],
      learnTitle: "Qué vas a saber hacer al terminar",
      learn: [
        "Construir frases correctas en presente, pasado y futuro con los verbos básicos.",
        "Hacer y responder preguntas, negar y comparar con naturalidad.",
        "Manejar pronombres, posesivos, artículos, plurales y números.",
        "Usar preposiciones y verbos combinados (phrasal verbs) del día a día.",
        "Pronunciar con la guía figurada del método y entender los sonidos del inglés.",
        "Mantener conversaciones reales apoyándote en las 850 palabras del Inglés Básico.",
        "Practicar inglés todos los días con Claude como tutor personal."
      ],
      why: "Construimos el curso sobre un método de hace décadas porque su intuición central es atemporal y hoy más cierta que nunca: no necesitas saberlo todo para comunicarte, necesitas dominar lo esencial y practicarlo. Lo clásico aporta el núcleo; Claude aporta la práctica ilimitada."
    },
    reviews: [
      { n: "Laura P.", r: "Llevaba años 'estudiando' inglés sin hablarlo. Con 850 palabras y el módulo de Claude por fin me suelto a conversar.", role: "Estudiante · Quito" },
      { n: "Jorge M.", r: "La gramática explicada para hispanohablantes, sin rodeos. Y practicar con Claude cada noche me cambió el oído.", role: "Profesional en reconversión · Lima" },
      { n: "Sofía R.", r: "Por fin un curso que no asume que ya sabes inglés. Empiezas de cero y avanzas de verdad.", role: "Principiante total · Bogotá" }
    ],
    includes: [
      { icon: "play", text: "50 lecciones en video y texto" },
      { icon: "book", text: "Basado en 'Inglés Básico' (Ogden / Ghio)" },
      { icon: "doc", text: "Las 850 palabras del Basic English + exámenes" },
      { icon: "spark", text: "Módulo exclusivo: practica inglés con Claude" },
      { icon: "users", text: "Comunidad de estudiantes" },
      { icon: "certificate", text: "Certificado verificable" }
    ],
    sources: [
      { kind: "book", title: "Inglés Básico — Ogden & Ghio", desc: "Libro base · método Basic English" },
      { kind: "link", title: "BasicEnglish.org", desc: "Las 850 palabras del Basic English" },
      { kind: "spark", title: "Claude como tutor de inglés", desc: "Práctica de conversación y corrección" }
    ]
  },
  {
    id: "inversion-poco-capital",
    slug: "invertir-en-bolsa-con-poco-capital",
    title: "Invertir en Bolsa con Poco Capital",
    subtitle: "De tus primeros ahorros a una cartera que multiplica. El value investing de Lynch, Graham y Greenblatt puesto a trabajar — con Claude como analista.",
    category: "Finanzas",
    level: "Principiante · Intermedio",
    duration: "17 h 30 min",
    modules: 12,
    lessons: 64,
    enrolled: false,
    progress: 0,
    books: [BOOK_LYNCH, BOOK_GRAHAM, BOOK_GREENBLATT],
    book: BOOK_LYNCH,
    instructor: {
      name: "Mesa Network Academy",
      role: "Track curado · value investing con poco capital",
      initials: "NA",
      bio: "Este curso destila el canon del value investing — Peter Lynch (la ventaja del inversor pequeño), Benjamin Graham (valor, precio y margen de seguridad), Joel Greenblatt (situaciones especiales) y las cartas de Warren Buffett — y lo cruza con la forma en que hoy se divulga la inversión con poco dinero. El resultado: cómo un inversor que empieza con poco capital puede aprovechar las partes menos eficientes del mercado, comprar buenos negocios baratos y usar la IA para acortar la curva de aprendizaje. El módulo final convierte a Claude en tu analista de bolsa. Sustituye al instructor por tu propio nombre cuando publiques el curso."
    },
    about: {
      intro: [
        "Cuando empiezas a invertir con poco dinero te dicen lo de siempre: compra un índice y espera. No está mal, pero con un capital pequeño y un rendimiento del 3 % la vida no te cambia. Este curso te enseña la otra ruta, la que siguieron Warren Buffett y Peter Lynch cuando también empezaban con poco: seleccionar tus propias inversiones y aprovechar la mayor ventaja del inversor pequeño — poder entrar donde los grandes fondos no pueden.",
        "Aprenderás a entender un negocio sin ser contable, a distinguir precio de valor, a exigir margen de seguridad y a reconocer las ventajas competitivas que hacen que una empresa gane dinero durante años. Después subirás de nivel con las situaciones especiales — spin-offs, fusiones, empresas que salen de la bancarrota — donde el mercado tarda en poner precio y el inversor ágil se adelanta.",
        "Y como hoy tienes algo que Graham no tenía, el último módulo te enseña a usar a Claude como analista: para generar ideas, estudiar una empresa, valorar y llevar tu bitácora de inversión. Nada de humo: incluye también la verdad incómoda sobre índices, iliquidez y costes que casi nadie te cuenta."
      ],
      learnTitle: "Qué vas a saber hacer al terminar",
      learn: [
        "Distinguir inversión de especulación y aprovechar la ventaja de empezar con poco capital.",
        "Leer un negocio: ingresos, márgenes, deuda, flujo de caja y retorno sobre el capital.",
        "Separar precio de valor, exigir margen de seguridad y pensar como dueño del negocio.",
        "Valorar una empresa con PER y EV/EBITDA y compararla con sus competidores.",
        "Encontrar oportunidades e identificar los tipos de acción de Peter Lynch.",
        "Aprovechar situaciones especiales — spin-offs, fusiones, catalizadores — al estilo Greenblatt.",
        "Construir una cartera diversificada, gestionar el riesgo y controlar tus emociones.",
        "Usar a Claude para analizar, valorar y hacer seguimiento de tus inversiones."
      ],
      why: "Construimos el curso sobre libros de hace décadas porque los mercados cambian, pero los principios no: comprar buenos negocios por menos de lo que valen sigue funcionando. Lo clásico aporta el método y la disciplina; la IA aporta la velocidad para aplicarlo hoy con poco dinero."
    },
    reviews: [
      { n: "Daniela T.", r: "Llevaba años metiendo a un índice sin entender nada. Ahora sé leer un negocio y por fin invierto con criterio propio.", role: "Ahorradora · Medellín" },
      { n: "Sebastián O.", r: "El módulo de situaciones especiales me abrió los ojos: los spin-offs eran un mundo que ni sabía que existía.", role: "Inversor principiante · Bogotá" },
      { n: "Marcela V.", r: "Que el curso incluya la parte incómoda — iliquidez, costes, impuestos — es lo que lo hace honesto. Y analizar acciones con Claude es un antes y un después.", role: "Cuenta pequeña · Cali" }
    ],
    includes: [
      { icon: "play", text: "64 lecciones en video y texto" },
      { icon: "book", text: "Basado en el canon del value investing (Lynch · Graham · Greenblatt)" },
      { icon: "doc", text: "Plantillas: checklist de análisis, valoración y bitácora" },
      { icon: "spark", text: "Módulo exclusivo: invertir con ayuda de Claude" },
      { icon: "users", text: "Comunidad privada de inversores" },
      { icon: "certificate", text: "Certificado verificable" }
    ],
    sources: [
      { kind: "book", title: "Un Paso por Delante de Wall Street — Peter Lynch", desc: "Libro base · la ventaja del inversor pequeño" },
      { kind: "book", title: "El Inversor Inteligente — Benjamin Graham", desc: "Libro base · valor, precio y margen de seguridad" },
      { kind: "book", title: "Puedes Ser un Genio de la Bolsa — Joel Greenblatt", desc: "Libro base · situaciones especiales y spin-offs" },
      { kind: "link", title: "Cartas de Warren Buffett a los accionistas", desc: "Berkshire Hathaway · la mentalidad del inversor" },
      { kind: "spark", title: "Claude como analista de bolsa", desc: "Generar ideas, analizar y valorar empresas" }
    ]
  }
];

// --- Temario completo (12 módulos, 55 lecciones) ---
// El Módulo 1 es el "módulo modelo": lecciones con descripción desarrollada.
const CAVA_MODULES = [
  {
    n: 1, title: "Fundamentos: el oficio y el sistema",
    duration: "1 h 18 min",
    lessons: [
      { id: "1.1", title: "Especular no es predecir", duration: "14 min", done: true,
        desc: "El objetivo no es hacer análisis fabulosos sino beneficios fabulosos. Diferencia entre pronosticar y especular, y por qué cualquiera puede pronosticar pero pocos especulan bien." },
      { id: "1.2", title: "Qué es un sistema de especulación", duration: "18 min", current: true,
        desc: "Un sistema es el conjunto de reglas que gobiernan tus entradas y salidas. Sus características: acierta en >60% de las ocasiones, sus pérdidas son limitadas, y se aplica de forma mecánica.",
        content: {
          videoTime: "06:42 / 18:20",
          videoUrl: "assets/video/tata-intro.mp4",
          body: [
            { type: "h2", text: "Pronosticar no es especular" },
            { type: "p", html: "Cava lo dice sin rodeos: <strong>el objetivo no es hacer análisis fabulosos, sino obtener beneficios fabulosos</strong>. Cualquiera puede pronosticar hacia dónde irá el mercado — es gratis y no compromete a nada. Especular es otra cosa: exige un sistema, conocer el mercado para detectar las oportunidades, y una disciplina mental que te permita actuar de inmediato cuando se cumplen tus reglas." },
            { type: "blockquote", text: "No hay nada nuevo en Wall Street ni en la especulación en bolsa. Lo que ha sucedido en el pasado volverá a suceder, porque la naturaleza humana no cambia.", cite: "— Jesse Livermore, citado por Cava" },
            { type: "h2", text: "Un sistema es, simplemente, un conjunto de reglas" },
            { type: "p", html: "Un sistema de especulación es el conjunto de normas que vas a seguir para operar: <strong>qué tiene que ocurrir para abrir una posición, qué tiene que ocurrir para cerrarla, y dónde va el stop</strong>. Nada más. El 90% de la industria del dinero usa algún tipo de sistema, porque sin reglas escritas operas con el estómago — y el estómago siempre vende abajo y compra arriba." },
            { type: "h2", text: "Las características de un buen sistema" },
            { type: "p", text: "Antes de confiarle dinero a un sistema, Cava lo mide por estos números. Conócelos de memoria:" },
            { type: "ul", items: [
              "<strong>Porcentaje de acierto.</strong> Una técnica útil gana en más del 60% de las ocasiones en que se aplica.",
              "<strong>Pérdidas limitadas.</strong> Cuando falla, pierde poco — y esa pérdida máxima la define tu stop, no el azar.",
              "<strong>Racha máxima de pérdidas consecutivas.</strong> Es el dato que determina cuánto capital circulante necesitas para no quebrar en una mala racha.",
              "<strong>Operaciones ganadoras consecutivas.</strong> Útil para entender el comportamiento del sistema… y para no creerte un genio cuando vienen seguidas."
            ]},
            { type: "callout", title: "La regla de oro de Cava", html: "Cualquier regla que adoptes debe haberse probado sobre el papel durante <strong>cuatro a seis meses</strong> antes de operarla con dinero real. Y una vez en marcha, <strong>no se cambia sobre la marcha</strong> porque te invada el miedo. Especular es cumplir reglas establecidas de antemano, no improvisar con la emoción del momento." },
            { type: "h2", text: "Por qué la disciplina lo es todo" },
            { type: "p", html: "Imagina que al final del día has hecho cinco operaciones: tres con ganancia y dos con pérdida. <strong>¡Da igual!</strong> Si seguiste tu sistema a rajatabla, hiciste tu trabajo bien. Los beneficios llegan de aplicar el sistema de forma mecánica, una y otra vez, cada vez que el mercado te da una señal — no de acertar cada operación. El especulador de éxito no es el que más acierta: es el que comete menos errores, entendiendo por error incumplir sus propias reglas." },
            { type: "p", html: "En la próxima lección veremos los dos grandes tipos de sistema — <em>tendenciales</em> y <em>no-tendenciales</em>, <em>automáticos</em> y <em>manuales</em> — y cuándo conviene cada uno." }
          ],
          resources: [
            { kind: "pdf", title: "El Arte de Especular — Cap. I", desc: "Extracto · Qué es un sistema de especulación", icon: "doc" },
            { kind: "doc", title: "Plantilla: reglas de mi sistema", desc: "Documento · entrada, salida y stop en 1 página", icon: "list" },
            { kind: "link", title: "Canal de José Luis Cava", desc: "YouTube · @JoseLuisCavatv", icon: "link" },
            { kind: "link", title: "Prompt para Claude (módulo 12)", desc: "Convierte estas reglas en un sistema verificable", icon: "spark" }
          ],
          quiz: [
            {
              q: "Según Cava, ¿cuál es la diferencia esencial entre pronosticar y especular?",
              options: [
                "Pronosticar requiere indicadores y especular no.",
                "Pronosticar es opinar sobre el futuro; especular es aplicar un sistema de reglas con disciplina para obtener beneficios.",
                "Especular solo se hace en intradía y pronosticar a largo plazo.",
                "No hay diferencia real, son sinónimos."
              ],
              correct: 1,
              feedback: {
                good: "Exacto. Cualquiera puede pronosticar; especular exige un sistema, detectar oportunidades y disciplina para ejecutar. El objetivo son beneficios, no análisis bonitos.",
                bad: "Recuerda: el pronóstico es una opinión gratuita sobre el futuro. La especulación es aplicar reglas con disciplina para ganar dinero."
              }
            },
            {
              q: "Una técnica de especulación se considera razonablemente buena, según Cava, cuando:",
              options: [
                "Acierta el 100% de las veces.",
                "Nunca genera pérdidas.",
                "Gana en más del 60% de las ocasiones y, cuando pierde, las pérdidas son limitadas.",
                "Genera muchas señales al día."
              ],
              correct: 2,
              feedback: {
                good: "Correcto. No existe el sistema perfecto: lo que buscamos es un sesgo favorable (>60%) con pérdidas controladas por el stop.",
                bad: "Ningún sistema acierta siempre. La clave es ganar más del 60% de las veces con pérdidas limitadas cuando falla."
              }
            },
            {
              q: "Terminas el día con 3 operaciones ganadoras y 2 perdedoras, habiendo seguido tu sistema al pie de la letra. ¿Cómo deberías sentirte según el enfoque de Cava?",
              options: [
                "Mal, porque dos operaciones salieron perdedoras.",
                "Bien, porque cumpliste tu sistema: hiciste tu trabajo correctamente.",
                "Deberías cambiar el sistema de inmediato.",
                "Deberías aumentar el tamaño para recuperar las dos pérdidas."
              ],
              correct: 1,
              feedback: {
                good: "Eso es. El éxito se mide por cumplir el sistema, no por acertar cada operación. Las pérdidas controladas son parte del negocio.",
                bad: "Cuidado: medir el día por el resultado de cada operación lleva a romper reglas. Si seguiste el sistema, hiciste tu trabajo bien."
              }
            }
          ]
        } },
      { id: "1.3", title: "Tendenciales vs no-tendenciales · automáticos vs manuales", duration: "16 min",
        desc: "Cuándo seguir la tendencia y cuándo no. Ventajas e inconvenientes de los sistemas automáticos y por qué en mercados sin tendencia generan señales falsas." },
      { id: "1.4", title: "La psicología del especulador de éxito", duration: "16 min",
        desc: "La ecuanimidad estable, la humildad que da dinero, la fortaleza para vencer el temor sin caer en la temeridad, y por qué sobreoperar tras ganar es la trampa más cara." },
      { id: "1.5", title: "Taller: redacta las reglas de tu primer sistema", duration: "14 min",
        desc: "Ejercicio guiado + quiz: escribes en una página las condiciones de entrada, de salida y el stop de un sistema sencillo sobre un producto líquido." }
    ]
  },
  {
    n: 2, title: "La tendencia es tu aliada",
    duration: "1 h 24 min",
    lessons: [
      { id: "2.1", title: "Definir la tendencia: Dow, Elliott y el sentido común", duration: "18 min",
        desc: "Por qué dos suelos y dos techos crecientes no siempre significan giro: la diferencia entre figuras de continuación y de agotamiento." },
      { id: "2.2", title: "Medias de 10 y 55: la pendiente manda", duration: "16 min",
        desc: "Cómo Cava usa la media exponencial de 55 sesiones (Fibonacci) y la de 10 para fijar predisposición alcista o bajista." },
      { id: "2.3", title: "MACD mensual y semanal: el marco de fondo", duration: "18 min",
        desc: "Mirar siempre del marco grande al pequeño: mensual, semanal, diario e intradía antes de operar." },
      { id: "2.4", title: "Línea de menor resistencia, soportes y resistencias", duration: "16 min",
        desc: "El mercado como un fluido que busca su cauce. Identificar el camino de menor fricción y operar con él." },
      { id: "2.5", title: "Operar a favor: sector fuerte, valor fuerte", duration: "16 min",
        desc: "Si la tendencia es alcista, ve al sector más fuerte y, dentro de él, al valor más fuerte. Y al revés en tendencia bajista." }
    ]
  },
  {
    n: 3, title: "Psicología de la masa y sentimiento",
    duration: "1 h 02 min",
    lessons: [
      { id: "3.1", title: "Codicia y miedo: cómo se mueve la multitud", duration: "16 min",
        desc: "Las emociones de la masa se manifiestan en el precio. Por qué los mercados siempre reaccionan de forma exagerada." },
      { id: "3.2", title: "El VIX y los extremos de mercado", duration: "16 min",
        desc: "Leer el índice del miedo para detectar pánico y complacencia, los dos extremos donde nace el giro." },
      { id: "3.3", title: "Ir contra la mayoría sin ser temerario", duration: "14 min",
        desc: "Sentirte cómodo cuando vas contra el consenso, sin confundir contrarian con suicidio operativo." },
      { id: "3.4", title: "Quiz · sentimiento y posición de la masa", duration: "16 min",
        desc: "Comprobación de aprendizaje sobre sentimiento, VIX y extremos de mercado." }
    ]
  },
  {
    n: 4, title: "La caja de herramientas: indicadores de momento",
    duration: "1 h 48 min",
    lessons: [
      { id: "4.1", title: "Qué es el momento y cómo se interpreta", duration: "18 min",
        desc: "Principios generales de interpretación del momento: divergencias, cruces de la línea cero y agotamientos." },
      { id: "4.2", title: "MACD a fondo", duration: "20 min",
        desc: "El indicador estrella de Cava: cruces de líneas, posición respecto a cero y combinación con la tendencia." },
      { id: "4.3", title: "Especulando con el estocástico", duration: "16 min",
        desc: "Sobrecompra, sobreventa y cruces del estocástico en mercados con y sin tendencia." },
      { id: "4.4", title: "Especulando con el RSI", duration: "18 min",
        desc: "Niveles, divergencias y cómo el RSI confirma o desmiente un movimiento del precio." },
      { id: "4.5", title: "El CCI (Commodity Channel Index)", duration: "18 min",
        desc: "Un oscilador para detectar extremos de precio y arranques de movimiento." },
      { id: "4.6", title: "ADX y el movimiento direccional", duration: "18 min",
        desc: "Medir la FUERZA de la tendencia con el ADX: cuándo hay tendencia que seguir y cuándo no." }
    ]
  },
  {
    n: 5, title: "Volumen y amplitud del mercado",
    duration: "54 min",
    lessons: [
      { id: "5.1", title: "El volumen confirma o desmiente", duration: "18 min",
        desc: "Por qué el volumen es el combustible del movimiento y cómo leerlo en zonas críticas." },
      { id: "5.2", title: "Amplitud: la salud interna del mercado", duration: "18 min",
        desc: "Líneas de avance/descenso y por qué un índice puede subir mientras su 'tropa' se debilita." },
      { id: "5.3", title: "Huecos (gaps) y su lectura", duration: "18 min",
        desc: "Tipos de huecos, qué nos dicen y cómo actuar cuando el mercado abre con un salto de precio." }
    ]
  },
  {
    n: 6, title: "Ondas de Elliott y pautas (Libro 2)",
    duration: "1 h 56 min",
    lessons: [
      { id: "6.1", title: "Historia: De la Vega y la naturaleza humana", duration: "16 min",
        desc: "Confusión de Confusiones (1688): lo que pasó en el pasado volverá a pasar, porque la naturaleza humana no cambia." },
      { id: "6.2", title: "Pautas de impulso: reglas esenciales", duration: "20 min",
        desc: "Las reglas innegociables de las cinco ondas de impulso de la Teoría de la Onda de Elliott." },
      { id: "6.3", title: "Tercera onda extendida y Fibonacci", duration: "20 min",
        desc: "La pauta de agotamiento con tercera onda extendida y sus relaciones de Fibonacci." },
      { id: "6.4", title: "Quinta extendida, fallo de quinta y pauta terminal", duration: "20 min",
        desc: "Cómo reconocer el final de un movimiento: quinta extendida, fallo de quinta y la pauta terminal (cuña)." },
      { id: "6.5", title: "Pautas correctivas: planas y triángulos", duration: "20 min",
        desc: "Pautas planas y triángulos como figuras de continuación, y cómo no confundirlas con un giro." },
      { id: "6.6", title: "Estrategia de especulación con las pautas", duration: "20 min",
        desc: "Cómo entrar, dónde poner el stop y cuándo dar por concluida una pauta para operar con Elliott." }
    ]
  },
  {
    n: 7, title: "Wyckoff y Donchian",
    duration: "54 min",
    lessons: [
      { id: "7.1", title: "Método Wyckoff: clímax y agotamiento", duration: "18 min",
        desc: "Las principales señales de Richard Wyckoff: clímax de volumen y figuras de agotamiento." },
      { id: "7.2", title: "Acumulación y distribución", duration: "18 min",
        desc: "Cómo el 'dinero inteligente' acumula y distribuye, y cómo leerlo en el gráfico." },
      { id: "7.3", title: "Los principios técnicos de Donchian", duration: "18 min",
        desc: "Las reglas de seguimiento de tendencia de Richard Donchian, base de muchos sistemas automáticos." }
    ]
  },
  {
    n: 8, title: "Macro: el ciclo presidencial y la FED",
    duration: "1 h 12 min",
    lessons: [
      { id: "8.1", title: "El ciclo presidencial estadounidense", duration: "18 min",
        desc: "Por qué el tercer año del ciclo presidencial suele regalar grandes movimientos al alza." },
      { id: "8.2", title: "Estacionalidad: los días y meses que importan", duration: "18 min",
        desc: "Patrones estacionales y por qué evitar los pocos días en que se concentran las mayores caídas." },
      { id: "8.3", title: "La M2 y la política monetaria", duration: "18 min",
        desc: "La liquidez mueve las bolsas: cómo vigilar la masa monetaria M2 y anticipar el clima de mercado." },
      { id: "8.4", title: "Vigilar a la FED, el BCE y el BoJ", duration: "18 min",
        desc: "Los tres grandes creadores de liquidez del mundo y qué significa que insuflen o drenen dinero." }
    ]
  },
  {
    n: 9, title: "Gestión del riesgo y del capital",
    duration: "1 h 24 min",
    lessons: [
      { id: "9.1", title: "Tamaño de posición y capital circulante", duration: "18 min",
        desc: "Cuánto arriesgar por operación según la racha máxima de pérdidas que tu sistema puede encadenar." },
      { id: "9.2", title: "El stop: tu única certeza", duration: "16 min",
        desc: "La función del stop es impedir pérdidas grandes. Dónde colocarlo según las reglas, no según el miedo." },
      { id: "9.3", title: "Cortar pérdidas, dejar correr ganancias", duration: "16 min",
        desc: "Por qué promediar perdedores arruina, y cómo dejar que el sistema gestione la salida." },
      { id: "9.4", title: "Cuentas fondeadas y gestión multi-cuenta", duration: "18 min",
        desc: "El enfoque moderno (estilo Alex Ruiz): operar capital de prop firms, sus reglas de drawdown y cómo gestionar varias cuentas." },
      { id: "9.5", title: "Taller: tu plan de gestión de riesgo", duration: "16 min",
        desc: "Construyes tu propio plan de riesgo: riesgo por operación, riesgo diario, y reglas de parada." }
    ]
  },
  {
    n: 10, title: "Derivados y vehículos: futuros, opciones y ETFs",
    duration: "1 h 16 min",
    lessons: [
      { id: "10.1", title: "Futuros: apalancamiento con cabeza", duration: "18 min",
        desc: "Cómo funcionan los futuros, las garantías y por qué el apalancamiento amplifica aciertos y errores." },
      { id: "10.2", title: "Opciones: comprar y vender volatilidad", duration: "20 min",
        desc: "Calls y puts, comprar opciones en tendencias fuertes y la lógica del valor temporal." },
      { id: "10.3", title: "Estrategias con opciones en mercados laterales", duration: "20 min",
        desc: "Vender opciones cerca de soportes y resistencias cuando no hay tendencia, con stop definido." },
      { id: "10.4", title: "ETFs: especular por sectores y temáticas", duration: "18 min",
        desc: "Usar ETFs para apostar a sectores, países o temáticas siguiendo la fuerza relativa." }
    ]
  },
  {
    n: 11, title: "Trading práctico intradía (estilo Alex Ruiz)",
    duration: "1 h 12 min",
    lessons: [
      { id: "11.1", title: "Un sistema simple: cruce de medias en 5 min", duration: "18 min",
        desc: "El tipo de sistema sencillo y mecánico que Alex Ruiz aplica intradía (p. ej. en oro), con reglas claras de entrada y salida." },
      { id: "11.2", title: "La rutina diaria del trader", duration: "18 min",
        desc: "Preparación previa, horas de operativa, registro y desconexión: el trabajo invisible que sostiene los resultados." },
      { id: "11.3", title: "Tu plan de trading en una página", duration: "18 min",
        desc: "Mercados, horarios, sistema, riesgo y reglas de parada condensados en un documento que sí cumples." },
      { id: "11.4", title: "Vivir del trading siendo 'una persona normal'", duration: "18 min",
        desc: "Expectativas realistas, consistencia sobre golpes de suerte, y cómo escalar capital de forma sostenible." }
    ]
  },
  {
    n: 12, title: "Tradear con ayuda de Claude",
    duration: "2 h 10 min",
    lessons: [
      { id: "12.1", title: "Por qué Claude cambia tu forma de operar", duration: "16 min",
        desc: "Qué puede y qué NO puede hacer una IA por ti como trader. Claude como copiloto disciplinado, no como oráculo.",
        content: {
          videoTime: "00:00 / 16:10",
          body: [
            { type: "p", html: "Cava escribió sus libros cuando la herramienta más avanzada del especulador era una hoja de cálculo. Hoy tienes algo que ningún operador de su generación tuvo: un copiloto que razona, que nunca se cansa y que no tiene miedo ni codicia. Pero — y esto es lo más importante del módulo — <strong>Claude no es un oráculo que adivina el mercado. Es un copiloto que te ayuda a aplicar tu método con disciplina.</strong>" },
            { type: "h2", text: "Lo que Claude SÍ hace excepcionalmente bien" },
            { type: "ul", items: [
              "<strong>Formalizar tu sistema:</strong> convertir ideas difusas (\"compro cuando rompe la media\") en reglas exactas, sin ambigüedad.",
              "<strong>Leer un gráfico que le subes</strong> y describir tendencia, estructura, momento y pautas — aplicando el vocabulario de Cava.",
              "<strong>Hacerte de filtro:</strong> revisar si una operación cumple TODAS tus reglas antes de que la ejecutes.",
              "<strong>Analizar tu bitácora</strong> y encontrar patrones que tú no ves: a qué hora pierdes, qué setup te funciona, dónde se te fuga el dinero."
            ]},
            { type: "h2", text: "Lo que Claude NO hace (y nunca debes pedirle)" },
            { type: "ul", items: [
              "<strong>No tiene precios en tiempo real</strong> ni ejecuta órdenes. Tú operas; él piensa contigo.",
              "<strong>No predice el futuro.</strong> Si le pides \"¿subirá el oro mañana?\", cualquier respuesta es una opinión sin valor. No lo hagas.",
              "<strong>No sustituye tu gestión de riesgo.</strong> El stop y el tamaño los decides y los respetas tú.",
              "<strong>No debe ser complaciente:</strong> por defecto querrá darte la razón. En este módulo aprenderás a pedirle explícitamente que sea estricto y te lleve la contraria."
            ]},
            { type: "callout", title: "La regla mental del módulo", html: "Usa a Claude para <strong>aplicar mejor tu método</strong>, no para reemplazarlo. Si una recomendación de Claude contradice tu sistema probado durante meses, gana tu sistema. La IA reduce tus errores de ejecución; no te regala una ventaja que no tienes." },
            { type: "h2", text: "Cómo darle contexto (esto lo cambia todo)" },
            { type: "p", html: "Claude es tan bueno como el contexto que le das. Antes de pedirle nada, dale tres cosas: <strong>quién eres como trader, cuál es tu sistema, y qué quieres exactamente</strong>. En la siguiente lección construiremos ese \"perfil de trader\" como un prompt reutilizable." }
          ],
          resources: [
            { kind: "link", title: "Canal de José Luis Cava", desc: "YouTube · @JoseLuisCavatv", icon: "link" },
            { kind: "link", title: "Canal de Alex Ruiz", desc: "YouTube · @AlexRuiiz", icon: "link" },
            { kind: "doc", title: "Checklist: qué pedir y qué NO a la IA", desc: "Una página de referencia", icon: "list" }
          ],
          quiz: [
            {
              q: "¿Cuál es el rol correcto de Claude para un especulador, según este módulo?",
              options: [
                "Un oráculo que predice si el activo subirá o bajará mañana.",
                "Un copiloto que ayuda a aplicar tu método con disciplina y a reducir errores de ejecución.",
                "Un sistema que ejecuta las órdenes por ti automáticamente.",
                "Un sustituto de tu plan de gestión de riesgo."
              ],
              correct: 1,
              feedback: {
                good: "Exacto. Claude potencia la ejecución de TU método; no adivina el futuro ni reemplaza tu disciplina.",
                bad: "Recuerda: Claude no predice ni ejecuta. Es un copiloto para aplicar tu sistema con más rigor."
              }
            },
            {
              q: "¿Cuál de estas peticiones a Claude es una MALA práctica?",
              options: [
                "\"Revisa si esta operación cumple mis 5 reglas de entrada.\"",
                "\"Convierte estas ideas en reglas de sistema sin ambigüedad.\"",
                "\"¿Subirá el EUR/USD mañana? Dime sí o no.\"",
                "\"Analiza mi bitácora y dime a qué hora pierdo más.\""
              ],
              correct: 2,
              feedback: {
                good: "Correcto. Pedir una predicción direccional es pedir una opinión sin valor; Claude no tiene bola de cristal ni datos en vivo.",
                bad: "La mala práctica es pedirle que prediga el futuro. Las otras tres son usos legítimos y potentes."
              }
            }
          ]
        } },
      { id: "12.2", title: "Construye tu sistema con Claude", duration: "22 min",
        desc: "Enfoque 1 — Sistema y backtesting: traduces el método Cava a reglas explícitas y haces backtesting conceptual con Claude antes de arriesgar dinero.",
        content: {
          videoTime: "00:00 / 22:30",
          body: [
            { type: "p", html: "Cava insiste: un sistema es un <strong>conjunto de reglas sin ambigüedad</strong>. El problema es que en tu cabeza las reglas suenan claras (\"compro cuando hay fuerza\") pero a la hora de operar son borrosas. Claude es brillante para forzarte a precisar: si una regla no se puede verificar mirando el gráfico, no es una regla." },
            { type: "h2", text: "Paso 1 — Crea tu \"perfil de trader\"" },
            { type: "p", html: "Empieza cada conversación con un bloque de contexto reutilizable. Pégalo siempre antes de tus preguntas:" },
            { type: "prompt", label: "Prompt · Perfil de trader", text: "Actúa como un mentor de trading riguroso formado en el método de José Luis Cava.\nMi perfil:\n- Opero: [índices / oro / acciones] en gráfico de [diario / 1h / 5min].\n- Capital y riesgo: arriesgo máx. [1%] por operación.\n- Estilo: seguidor de tendencia con medias de 10 y 55 + MACD.\n- Mi nivel: [principiante / intermedio].\nReglas para ti: sé estricto, no me adules, y si algo no cumple mi sistema dímelo claramente. No predigas precios futuros." },
            { type: "h2", text: "Paso 2 — Formaliza tus reglas" },
            { type: "p", html: "Ahora pídele que convierta tu idea en reglas verificables, con condiciones de entrada, de salida y stop — exactamente la estructura que Cava exige." },
            { type: "prompt", label: "Prompt · Formalizar el sistema", text: "Quiero formalizar este sistema: \"Compro cuando el precio está por encima de la media de 55 y el MACD cruza al alza por encima de cero.\"\nConviértelo en reglas SIN ambigüedad, con:\n1) Condición(es) exactas de entrada (qué debe verse en el gráfico).\n2) Condición de salida / toma de beneficio.\n3) Dónde va el stop y por qué.\n4) En qué tipo de mercado este sistema FALLARÁ.\nHazme las preguntas que falten antes de darme la versión final." },
            { type: "callout", title: "El paso que casi todos saltan", html: "Pídele siempre <strong>\"¿en qué mercado fallará este sistema?\"</strong>. Cava lo enseña: los sistemas tendenciales se destrozan en mercados laterales. Conocer la debilidad de tu sistema de antemano es la mitad de la gestión de riesgo." },
            { type: "h2", text: "Paso 3 — Backtesting conceptual" },
            { type: "p", html: "Claude no tiene datos de mercado en vivo, pero sí puede hacer <strong>backtesting conceptual</strong>: le describes (o le pegas) una secuencia de precios o le subes un gráfico histórico y le pides que aplique tus reglas paso a paso, marcando dónde habría entrado, salido y por qué. Es la versión moderna del \"probar sobre el papel durante 4–6 meses\" que pide Cava." },
            { type: "prompt", label: "Prompt · Backtesting conceptual", text: "Te voy a describir/subir el movimiento de un activo. Aplica mis reglas de sistema PASO A PASO, como si las operaras en tiempo real, sin mirar adelante:\n- Marca cada señal de entrada y de salida con el motivo.\n- Indica el resultado aproximado de cada operación.\n- Al final dime: nº de operaciones, % de aciertos estimado y la racha máxima de pérdidas.\nSé honesto si el sistema lo habría hecho mal." },
            { type: "p", html: "Con eso obtienes justo los números que Cava te pide memorizar: porcentaje de acierto y racha máxima de pérdidas — antes de arriesgar un solo euro." }
          ],
          resources: [
            { kind: "doc", title: "Plantilla: perfil de trader + reglas", desc: "Bloque de contexto reutilizable", icon: "list" },
            { kind: "pdf", title: "El Arte de Especular — Cap. I", desc: "Características de un sistema", icon: "doc" },
            { kind: "spark", title: "Los 3 prompts de esta lección", desc: "Perfil · Formalizar · Backtesting", icon: "spark" }
          ],
          quiz: [
            {
              q: "¿Por qué conviene pedirle a Claude \"en qué mercado fallará este sistema\"?",
              options: [
                "Para que el sistema deje de fallar.",
                "Porque conocer la debilidad del sistema de antemano es parte esencial de la gestión de riesgo (los tendenciales fallan en laterales).",
                "Porque Claude puede eliminar todas las pérdidas.",
                "No tiene utilidad real."
              ],
              correct: 1,
              feedback: {
                good: "Eso es. Saber cuándo tu sistema sufre — como un tendencial en mercado lateral — te permite no operarlo en esas condiciones.",
                bad: "La clave es que ningún sistema gana siempre; conocer su talón de Aquiles es gestión de riesgo pura."
              }
            },
            {
              q: "El \"backtesting conceptual\" con Claude equivale, en el lenguaje de Cava, a:",
              options: [
                "Predecir el precio de mañana.",
                "Probar el sistema sobre el papel antes de operarlo con dinero real.",
                "Ejecutar órdenes automáticas.",
                "Copiar las operaciones de otro trader."
              ],
              correct: 1,
              feedback: {
                good: "Correcto. Es la versión moderna del 'probar sobre el papel 4–6 meses' que exige Cava antes de confiar en una regla.",
                bad: "Recuerda: es probar el sistema sobre datos pasados, no predecir ni ejecutar."
              }
            }
          ]
        } },
      { id: "12.3", title: "Lee gráficos y activos con Claude", duration: "22 min",
        desc: "Enfoque 2 — Análisis: subes un gráfico y pides lectura de tendencia, soportes, momento y pautas de Elliott/Wyckoff aplicando el método.",
        content: {
          videoTime: "00:00 / 22:05",
          body: [
            { type: "p", html: "Puedes subirle a Claude una captura de un gráfico y pedirle una lectura técnica estructurada. No para que te diga \"compra\", sino para que <strong>aplique tu checklist de análisis con la disciplina de un examinador</strong> y tú decidas." },
            { type: "h2", text: "Una lectura, en el orden de Cava" },
            { type: "p", html: "Cava siempre va del marco grande al pequeño y de la tendencia al detalle. Pídele a Claude que siga ese mismo orden:" },
            { type: "prompt", label: "Prompt · Lectura de gráfico", text: "Te subo el gráfico de [activo] en temporalidad [diaria/1h/5min].\nAnalízalo en este orden y SOLO con lo que se ve en la imagen (no inventes niveles):\n1) Tendencia dominante (alcista/bajista/lateral) y por qué.\n2) Posición respecto a las medias de 10 y 55 y su pendiente.\n3) Momento: qué sugiere la estructura (impulso/agotamiento).\n4) Soportes y resistencias visibles.\n5) ¿Hay alguna pauta de Elliott o señal tipo Wyckoff reconocible?\n6) Si NO hay nada claro, dilo: 'no hay setup'.\nNo me digas si comprar o vender; dame la lectura para que yo decida." },
            { type: "callout", title: "Obliga a Claude a no inventar", html: "Los modelos a veces \"alucinan\" niveles concretos que no están en la imagen. La frase <strong>\"solo con lo que se ve en la imagen, no inventes niveles\"</strong> y <strong>\"si no hay nada claro, di 'no hay setup'\"</strong> son tus dos seguros. Un buen análisis a veces es \"aquí no hay nada que operar\" — justo lo que Cava llama saber esperar." },
            { type: "h2", text: "Segunda opinión sobre TU lectura" },
            { type: "p", html: "Aún más potente que pedir un análisis en frío: haz tú la lectura primero y usa a Claude como <strong>revisor crítico</strong>. Así entrenas tu ojo en vez de delegarlo." },
            { type: "prompt", label: "Prompt · Revisor de tu análisis", text: "Esta es MI lectura del gráfico que te subo: [tu análisis].\nActúa como revisor crítico:\n- ¿Qué he interpretado bien?\n- ¿Qué se me ha escapado o he forzado?\n- ¿Mi conclusión es coherente con mi propio sistema (medias 10/55 + MACD)?\nSé directo aunque me lleves la contraria." },
            { type: "p", html: "Repite esto cada día con un par de gráficos y en unas semanas tu lectura y la de Claude convergerán: señal de que tu ojo técnico está madurando." }
          ],
          resources: [
            { kind: "doc", title: "Checklist de lectura de gráfico", desc: "Los 6 pasos en orden Cava", icon: "list" },
            { kind: "pdf", title: "Sistemas de Especulación — Elliott/Wyckoff", desc: "Pautas y señales de referencia", icon: "doc" },
            { kind: "spark", title: "Prompts de análisis", desc: "Lectura · Revisor crítico", icon: "spark" }
          ],
          quiz: [
            {
              q: "¿Por qué se incluye en el prompt \"si no hay nada claro, di 'no hay setup'\"?",
              options: [
                "Para que Claude siempre encuentre una operación.",
                "Porque reconocer que no hay oportunidad es parte del método: saber esperar y no operar por operar.",
                "Para acelerar la respuesta.",
                "Porque Claude no sabe analizar gráficos."
              ],
              correct: 1,
              feedback: {
                good: "Exacto. Cava enseña que no operar también es una decisión; forzar un setup inexistente es de los errores más caros.",
                bad: "La idea es evitar inventar oportunidades: 'no hay setup' es una respuesta valiosa."
              }
            },
            {
              q: "¿Cuál es la forma MÁS formativa de usar a Claude para analizar gráficos?",
              options: [
                "Dejar que él analice todo y copiar su conclusión.",
                "Hacer tú la lectura primero y usar a Claude como revisor crítico de tu análisis.",
                "Pedirle el precio objetivo exacto.",
                "Pedirle que opere por ti."
              ],
              correct: 1,
              feedback: {
                good: "Correcto. Usarlo como revisor entrena tu ojo técnico en lugar de atrofiarlo delegando.",
                bad: "Lo más formativo es analizar tú primero y que Claude critique; así aprendes en vez de delegar."
              }
            }
          ]
        } },
      { id: "12.4", title: "Claude como coach de disciplina: checklist anti-impulso", duration: "20 min",
        desc: "Enfoque 3 — Disciplina: antes de cada entrada, Claude valida si la operación cumple TODAS tus reglas y te frena si operas por emoción.",
        content: {
          videoTime: "00:00 / 20:15",
          body: [
            { type: "p", html: "Aquí está el mayor valor del módulo. Cava repite que <strong>el enemigo es uno mismo</strong>: la operación que rompe el sistema casi siempre nace de una emoción — miedo a quedarse fuera, ganas de recuperar una pérdida, exceso de confianza tras ganar. Claude puede ser el guardián que se interpone entre tu impulso y el botón de comprar." },
            { type: "h2", text: "El semáforo pre-operación" },
            { type: "p", html: "Antes de CADA entrada, pásale la operación a este prompt. La regla es simple: si no es verde, no operas." },
            { type: "prompt", label: "Prompt · Semáforo pre-trade", text: "Soy yo otra vez. Quiero entrar en esta operación:\n- Activo / dirección: [largo en oro]\n- Motivo (mi señal): [precio sobre media 55 + MACD cruzó al alza]\n- Stop: [nivel]  ·  Riesgo: [% del capital]\n- Cómo me siento: [ansioso por recuperar la pérdida anterior]\n\nActúa como mi coach de disciplina, ESTRICTO. Revisa mi checklist:\n1) ¿Cumple TODAS mis reglas de entrada? (sí/no, una por una)\n2) ¿El stop y el riesgo están definidos y dentro de mi límite?\n3) ¿Detectas que estoy operando por emoción y no por señal?\nVeredicto: VERDE (cumple todo), ÁMBAR (falta algo) o ROJO (no operar). Si es rojo o ámbar, dime exactamente qué falla. No me consientas." },
            { type: "callout", title: "Combate la complacencia de la IA", html: "Por defecto, Claude tiende a darte la razón. Las palabras <strong>\"estricto\", \"no me consientas\" y \"dime qué falla\"</strong> invierten ese sesgo. Si quieres ir más lejos, pídele: <em>\"asume que estoy a punto de cometer un error y demuéstrame lo contrario\"</em>." },
            { type: "h2", text: "El diario del estado emocional" },
            { type: "p", html: "Incluir <em>\"cómo me siento\"</em> no es decorativo. Cava habla de la <strong>ecuanimidad estable</strong>: operar desde un ánimo sereno, ni eufórico ni hundido. Cuando escribes tu estado emocional y Claude lo conecta con la calidad de la operación, empiezas a ver el patrón: tus peores trades nacen de tus peores estados." },
            { type: "p", html: "Con el tiempo, el solo hecho de tener que justificarle la operación a un coach que no te consiente ya filtra la mitad de tus impulsos. Esa fricción es la disciplina." }
          ],
          resources: [
            { kind: "doc", title: "Checklist pre-operación imprimible", desc: "Semáforo verde/ámbar/rojo", icon: "list" },
            { kind: "pdf", title: "El Arte de Especular — Psicología", desc: "Ecuanimidad estable y disciplina", icon: "doc" },
            { kind: "spark", title: "Prompt del semáforo pre-trade", desc: "Pégalo antes de cada entrada", icon: "spark" }
          ],
          quiz: [
            {
              q: "¿Para qué sirve incluir \"cómo me siento\" en el prompt pre-operación?",
              options: [
                "Para que Claude te anime.",
                "Para conectar tu estado emocional con la calidad de la operación y detectar trades nacidos del impulso (ecuanimidad estable).",
                "Es irrelevante para el trading.",
                "Para que Claude prediga el mercado mejor."
              ],
              correct: 1,
              feedback: {
                good: "Exacto. Cava habla de la ecuanimidad estable: tus peores operaciones suelen nacer de tus peores estados emocionales.",
                bad: "El objetivo es vincular emoción y calidad de la operación, no recibir ánimos."
              }
            },
            {
              q: "¿Cómo se contrarresta la tendencia de Claude a darte la razón?",
              options: [
                "Confiando en que siempre acierta.",
                "Pidiéndole explícitamente que sea estricto, que no te consienta y que te diga qué falla.",
                "No se puede contrarrestar.",
                "Pidiéndole que sea más amable."
              ],
              correct: 1,
              feedback: {
                good: "Correcto. Instrucciones como 'sé estricto' y 'no me consientas' invierten el sesgo de complacencia.",
                bad: "La clave es instruirlo para que sea crítico y estricto, no complaciente."
              }
            }
          ]
        } },
      { id: "12.5", title: "Bitácora inteligente: registra y analiza con Claude", duration: "22 min",
        desc: "Enfoque 4 — Bitácora: registras cada operación y Claude detecta tus patrones de error, tus mejores setups y tus fugas de rentabilidad.",
        content: {
          videoTime: "00:00 / 22:40",
          body: [
            { type: "p", html: "Cava manda llevar registro de todo: operaciones ganadoras y perdedoras consecutivas, pérdida máxima, qué reglas se incumplieron. La bitácora es el laboratorio donde el sistema mejora. Claude convierte ese registro de \"obligación aburrida\" en <strong>un analista personal que encuentra patrones que tú no ves</strong>." },
            { type: "h2", text: "Registra cada operación con la misma estructura" },
            { type: "p", html: "La clave es la consistencia: si cada entrada de la bitácora tiene los mismos campos, Claude puede analizarla. Usa esta plantilla por operación:" },
            { type: "prompt", label: "Plantilla · Entrada de bitácora", text: "Fecha | Activo | Dirección (largo/corto) | Setup (qué regla disparó la entrada) | Entrada | Stop | Salida | Resultado (€/% o R) | ¿Seguí mi sistema? (sí/no) | Estado emocional | Nota de 1 línea" },
            { type: "h2", text: "El análisis semanal" },
            { type: "p", html: "Cada fin de semana, pégale tus operaciones de la semana y pídele el informe. Aquí es donde aparece el oro:" },
            { type: "prompt", label: "Prompt · Informe semanal de bitácora", text: "Te pego mis operaciones de la semana (misma estructura cada fila):\n[pega aquí tu tabla]\n\nAnaliza como un coach de trading orientado a datos y dime:\n1) % de aciertos y resultado neto en R.\n2) Mi mejor setup y mi peor setup (por resultado).\n3) ¿Hay relación entre 'seguí mi sistema = no' y las pérdidas?\n4) ¿Hay relación entre mi estado emocional y los malos trades?\n5) ¿A qué hora / en qué activo lo hago mejor y peor?\n6) UNA sola cosa concreta para mejorar la semana que viene.\nSé honesto y específico, con números." },
            { type: "callout", title: "El dato que más duele y más enseña", html: "La pregunta 3 — <strong>¿pierdo más cuando NO sigo mi sistema?</strong> — suele tener una respuesta demoledora: la mayoría de las grandes pérdidas vienen de operaciones que rompieron las reglas. Ver ese número en frío, semana tras semana, es lo que de verdad construye la disciplina que Cava predica." },
            { type: "h2", text: "De los datos a la mejora del sistema" },
            { type: "p", html: "Si el informe revela que tu peor setup pierde sistemáticamente, tienes evidencia para <strong>retirarlo del sistema</strong> — no por intuición, sino por datos. Así el sistema evoluciona como manda Cava: midiendo, no improvisando." }
          ],
          resources: [
            { kind: "doc", title: "Plantilla de bitácora (hoja de cálculo)", desc: "Campos listos para analizar con Claude", icon: "list" },
            { kind: "pdf", title: "El Arte de Especular — Registro", desc: "Qué medir en tu operativa", icon: "doc" },
            { kind: "spark", title: "Prompt de informe semanal", desc: "Tu analista personal de bitácora", icon: "spark" }
          ],
          quiz: [
            {
              q: "¿Por qué es clave que cada entrada de la bitácora tenga la MISMA estructura de campos?",
              options: [
                "Por estética.",
                "Porque la consistencia permite que Claude detecte patrones y los analice de forma fiable.",
                "Porque Cava lo prohíbe de otra forma.",
                "No es importante."
              ],
              correct: 1,
              feedback: {
                good: "Exacto. Datos consistentes = análisis fiable. Sin estructura común, no hay patrones que extraer.",
                bad: "La estructura constante es lo que hace posible el análisis de patrones."
              }
            },
            {
              q: "El análisis suele revelar que la mayoría de las grandes pérdidas vienen de:",
              options: [
                "Seguir el sistema demasiado al pie de la letra.",
                "Operaciones en las que se incumplieron las reglas del sistema.",
                "Operar con stops demasiado ajustados.",
                "Usar medias móviles."
              ],
              correct: 1,
              feedback: {
                good: "Correcto. Ver en frío que romper las reglas = pérdidas grandes es lo que construye la disciplina real.",
                bad: "El patrón habitual: las grandes pérdidas nacen de saltarse el sistema, no de cumplirlo."
              }
            }
          ]
        } },
      { id: "12.6", title: "Biblioteca de prompts + Proyecto final y certificado", duration: "28 min",
        desc: "Plantillas de prompts listas para cada técnica de Cava, y tu proyecto final: un sistema completo documentado y auditado con Claude.",
        content: {
          videoTime: "00:00 / 28:00",
          body: [
            { type: "p", html: "Cierras el curso con dos cosas: una <strong>biblioteca de prompts</strong> lista para usar con las técnicas de Cava, y tu <strong>proyecto final</strong>." },
            { type: "h2", text: "Biblioteca de prompts por técnica" },
            { type: "prompt", label: "Prompt · Tendencia (Dow + medias)", text: "Con el gráfico que te subo, clasifica la tendencia según Dow (máximos/mínimos crecientes o decrecientes) y según la posición y pendiente de las medias de 10 y 55. ¿Es figura de continuación o de agotamiento? Solo con lo que se ve." },
            { type: "prompt", label: "Prompt · Momento (MACD/RSI/estocástico)", text: "Interpreta el momento de este activo: ¿hay divergencias entre precio e indicador? ¿el MACD está sobre/bajo cero? ¿qué sugiere sobre la fuerza del movimiento actual? No me des señal de compra/venta, solo la lectura del momento." },
            { type: "prompt", label: "Prompt · Macro (ciclo presidencial + M2)", text: "Explícame en qué año del ciclo presidencial estadounidense estamos [año actual] y qué sesgo estacional implica según Cava. Recuérdame qué vigilar en la política monetaria (M2, FED/BCE/BoJ) para el clima de mercado. No predigas; dame el marco." },
            { type: "prompt", label: "Prompt · Gestión de riesgo", text: "Mi capital es [X] y arriesgo [1%] por operación. Para esta operación con entrada [E] y stop [S], calcula el tamaño de posición correcto y el riesgo en €. Avísame si el stop implica arriesgar más de mi límite." },
            { type: "callout", title: "Cómo se usa la biblioteca", html: "Empieza SIEMPRE pegando tu <strong>perfil de trader</strong> (lección 12.2) y luego el prompt de la técnica que necesites. El contexto es lo que convierte una respuesta genérica en una respuesta útil para TU operativa." },
            { type: "h2", text: "Proyecto final" },
            { type: "p", html: "Entrega un documento — construido con ayuda de Claude — que contenga:" },
            { type: "ul", items: [
              "<strong>Tu sistema completo:</strong> reglas de entrada, salida y stop, sin ambigüedad, y en qué mercado falla.",
              "<strong>Un backtesting conceptual</strong> con su % de acierto estimado y racha máxima de pérdidas.",
              "<strong>Tu plan de gestión de riesgo:</strong> riesgo por operación, riesgo diario y reglas de parada.",
              "<strong>Tu checklist pre-operación</strong> (el semáforo) y tu plantilla de bitácora.",
              "<strong>Una reflexión</strong> de cómo usarás a Claude como copiloto en tu rutina."
            ]},
            { type: "callout", title: "Criterio de aprobación", html: "El proyecto se aprueba si tu sistema es <strong>verificable</strong> (otra persona podría operarlo igual que tú leyendo tus reglas) y si tu gestión de riesgo está definida con números. Al aprobarlo, recibes el <strong>certificado verificable</strong> del curso." },
            { type: "p", html: "Has recorrido el método completo de Cava — del sistema y la psicología a Elliott, Wyckoff, los ciclos y el riesgo — y le has sumado algo que ningún libro tenía: un copiloto que te ayuda a aplicarlo con disciplina. Ahora el trabajo es el de siempre: aplicar tu sistema, una y otra vez, con paciencia. Buena especulación." }
          ],
          resources: [
            { kind: "doc", title: "Biblioteca de prompts (completa)", desc: "Todas las técnicas de Cava + IA", icon: "list" },
            { kind: "doc", title: "Plantilla del proyecto final", desc: "Estructura de entrega", icon: "doc" },
            { kind: "link", title: "Comunidad del curso", desc: "Comparte tu sistema y recibe feedback", icon: "link" }
          ],
          quiz: [
            {
              q: "¿Con qué debe empezar SIEMPRE el uso de un prompt de la biblioteca?",
              options: [
                "Con una predicción de precio.",
                "Pegando tu 'perfil de trader' para dar contexto antes de la petición concreta.",
                "Con una pregunta sobre criptomonedas.",
                "Con nada en particular."
              ],
              correct: 1,
              feedback: {
                good: "Exacto. El contexto (tu perfil) es lo que convierte una respuesta genérica en una útil para tu operativa.",
                bad: "Recuerda: el perfil de trader primero. Sin contexto, la respuesta es genérica."
              }
            },
            {
              q: "¿Qué hace que el proyecto final se considere aprobado?",
              options: [
                "Que el sistema garantice ganancias.",
                "Que el sistema sea verificable (otro podría operarlo igual leyendo tus reglas) y que la gestión de riesgo esté definida con números.",
                "Que tenga muchos indicadores.",
                "Que prediga el mercado."
              ],
              correct: 1,
              feedback: {
                good: "Correcto. Un buen sistema es reproducible y con riesgo definido; ningún sistema garantiza ganancias.",
                bad: "La clave es que sea verificable y con riesgo cuantificado, no que prometa ganancias."
              }
            }
          ]
        } }
    ]
  }
];

// --- Temario del curso de Inglés Básico (12 módulos, ~50 lecciones) ---
const INGLES_MODULES = [
  {
    n: 1, title: "Bienvenida: el método y la pronunciación",
    duration: "44 min",
    lessons: [
      { id: "1.1", title: "Qué es el Inglés Básico: 850 palabras", duration: "14 min", current: true,
        desc: "El sistema de Ogden: con 850 palabras bien elegidas puedes expresar casi todo. Por qué este método aprende al revés que los demás." },
      { id: "1.2", title: "Pronunciación: los sonidos del inglés", duration: "16 min",
        desc: "La pronunciación figurada del método y los sonidos que no existen en español (el sonido DZ, la vocal neutra @)." },
      { id: "1.3", title: "El alfabeto inglés", duration: "14 min",
        desc: "Cómo se nombran y suenan las letras, y cómo deletrear tu nombre en inglés." }
    ]
  },
  {
    n: 2, title: "Lección 1 — To be, -ing y los adjetivos",
    duration: "1 h 02 min",
    lessons: [
      { id: "2.1", title: "El verbo to be: is y are", duration: "16 min",
        desc: "Tu primer verbo y el más importante: ser/estar en presente, con is y are." },
      { id: "2.2", title: "La terminación -ing", duration: "14 min",
        desc: "La terminación que convierte verbos en acciones en curso y forma palabras nuevas." },
      { id: "2.3", title: "El adjetivo inglés (invariable)", duration: "16 min",
        desc: "Una gran ventaja del inglés: el adjetivo no cambia con el género ni el número, y va delante del sustantivo." },
      { id: "2.4", title: "Repaso y examen · Lección 1", duration: "16 min",
        desc: "Vocabulario nuevo, ejercicios y el examen de la primera lección." }
    ]
  },
  {
    n: 3, title: "Lección 2 — Los verbos básicos y los tiempos",
    duration: "1 h 18 min",
    lessons: [
      { id: "3.1", title: "Los 16 verbos básicos", duration: "18 min",
        desc: "Con 16 verbos operadores (be, have, do, make, get, take, go, come…) cubres la mayoría de las acciones del día a día." },
      { id: "3.2", title: "El tiempo presente", duration: "16 min",
        desc: "Cómo se conjuga el presente y la temida -s de la tercera persona." },
      { id: "3.3", title: "El gerundio (-ing)", duration: "14 min",
        desc: "Formar el gerundio y usarlo para hablar de acciones en desarrollo." },
      { id: "3.4", title: "El tiempo futuro con will", duration: "14 min",
        desc: "Hablar del futuro de la forma más sencilla del inglés: will + verbo." },
      { id: "3.5", title: "A y An · meses, días y palabras internacionales", duration: "16 min",
        desc: "El artículo indeterminado a/an, el calendario y las palabras que ya conoces sin saberlo." }
    ]
  },
  {
    n: 4, title: "Lección 3 — The, modales, plurales y números",
    duration: "1 h 16 min",
    lessons: [
      { id: "4.1", title: "The: el artículo definido", duration: "14 min",
        desc: "El artículo que sirve para todos los géneros y números, y cuándo NO se usa." },
      { id: "4.2", title: "Would, may y might", duration: "18 min",
        desc: "Tres verbos modales para la cortesía, la posibilidad y el permiso." },
      { id: "4.3", title: "El plural de los sustantivos", duration: "14 min",
        desc: "La regla general (-s) y la invariabilidad de los adjetivos en plural." },
      { id: "4.4", title: "Los números", duration: "14 min",
        desc: "Contar en inglés: cardinales y la base para precios, fechas y cantidades." },
      { id: "4.5", title: "La terminación -ly y las palabras compuestas", duration: "16 min",
        desc: "Formar adverbios con -ly y construir palabras compuestas a partir de las básicas." }
    ]
  },
  {
    n: 5, title: "Lección 4 — Pasado, do/make y to have",
    duration: "1 h 06 min",
    lessons: [
      { id: "5.1", title: "El tiempo pasado y la terminación -ed", duration: "18 min",
        desc: "El pasado de los verbos regulares (-ed) y de los verbos básicos irregulares." },
      { id: "5.2", title: "Do y Make: dos formas de 'hacer'", duration: "16 min",
        desc: "Cuándo usar do y cuándo make, una de las dudas eternas del español al inglés." },
      { id: "5.3", title: "El verbo to have (presente y pasado)", duration: "16 min",
        desc: "Tener y haber: usos de to have y su pasado had." },
      { id: "5.4", title: "Números ordinales y plural en -y", duration: "16 min",
        desc: "Primero, segundo, tercero… y el plural de las palabras terminadas en -y." }
    ]
  },
  {
    n: 6, title: "Lección 5 — To be a fondo, perfecto y continuo",
    duration: "1 h 04 min",
    lessons: [
      { id: "6.1", title: "El verbo to be a fondo", duration: "16 min",
        desc: "Todas las formas de to be y su papel como verbo auxiliar." },
      { id: "6.2", title: "El presente perfecto (compuesto)", duration: "16 min",
        desc: "Have + participio: hablar de lo que ha pasado y sigue siendo relevante." },
      { id: "6.3", title: "To be + -ing: el presente continuo", duration: "16 min",
        desc: "Lo que está pasando ahora mismo: am/is/are + verbo en -ing." },
      { id: "6.4", title: "Plurales irregulares y la terminación -er/-or", duration: "16 min",
        desc: "Los siete plurales irregulares clave y cómo formar el nombre de quien hace algo." }
    ]
  },
  {
    n: 7, title: "Lección 6 — Imperativo, horas y demostrativos",
    duration: "1 h 02 min",
    lessons: [
      { id: "7.1", title: "El modo imperativo", duration: "14 min",
        desc: "Dar órdenes e instrucciones: la forma más directa del verbo." },
      { id: "7.2", title: "Las horas y expresiones impersonales", duration: "16 min",
        desc: "Preguntar y decir la hora, y expresiones del tipo 'it is…'." },
      { id: "7.3", title: "This, these, that y those", duration: "16 min",
        desc: "Señalar lo cercano y lo lejano, en singular y plural." },
      { id: "7.4", title: "El prefijo un-", duration: "16 min",
        desc: "Duplica tu vocabulario formando opuestos con el prefijo un-." }
    ]
  },
  {
    n: 8, title: "Lección 7 — Pronombres, some/any y posesivos",
    duration: "1 h 04 min",
    lessons: [
      { id: "8.1", title: "Pronombres personales (sujeto y objeto)", duration: "16 min",
        desc: "I/me, he/him, she/her… quién hace la acción y quién la recibe." },
      { id: "8.2", title: "Here y there · some y any", duration: "16 min",
        desc: "Ubicar con here/there y la diferencia entre some y any en frases afirmativas, negativas y preguntas." },
      { id: "8.3", title: "Posesivos y la posesión con 's", duration: "16 min",
        desc: "My/your/his/her… y el genitivo sajón ('s) para decir de quién es algo." },
      { id: "8.4", title: "Pronombres reflexivos", duration: "16 min",
        desc: "Myself, yourself…: cuando la acción recae sobre uno mismo." }
    ]
  },
  {
    n: 9, title: "Lección 8 — El clima, comparativos y la negación",
    duration: "1 h 04 min",
    lessons: [
      { id: "9.1", title: "Hablando del clima", duration: "14 min",
        desc: "Vocabulario y expresiones para hablar del tiempo, un clásico de toda conversación." },
      { id: "9.2", title: "Comparativos (y los irregulares)", duration: "18 min",
        desc: "Más que, menos que, el más…: -er/-est, more/most y los irregulares (good/better/best)." },
      { id: "9.3", title: "La negación: presente, pasado y futuro", duration: "16 min",
        desc: "Decir que NO con don't/doesn't, didn't y won't." },
      { id: "9.4", title: "La negación de to be y to have", duration: "16 min",
        desc: "Negar correctamente con los dos verbos especiales del inglés." }
    ]
  },
  {
    n: 10, title: "Lección 9 — Preguntas",
    duration: "1 h 04 min",
    lessons: [
      { id: "10.1", title: "La interrogación inglesa (do / did)", duration: "16 min",
        desc: "El mecanismo de las preguntas en inglés: el auxiliar do/did al frente." },
      { id: "10.2", title: "Preguntar con will, would, may, to be y to have", duration: "16 min",
        desc: "Cómo se invierte el orden para preguntar con verbos modales y especiales." },
      { id: "10.3", title: "Palabras interrogativas: who, what, where, when, why, how", duration: "18 min",
        desc: "Las 'wh- questions' para pedir información concreta." },
      { id: "10.4", title: "There is / there are · yes e if", duration: "14 min",
        desc: "Expresar existencia ('hay') y responder o condicionar con yes/if." }
    ]
  },
  {
    n: 11, title: "Lección 10 — Phrasal verbs y el sistema verbal",
    duration: "1 h 04 min",
    lessons: [
      { id: "11.1", title: "Cómo formar más verbos y combinaciones verbales", duration: "16 min",
        desc: "Multiplica tus verbos combinando los básicos con otras palabras." },
      { id: "11.2", title: "Las preposiciones", duration: "16 min",
        desc: "In, on, at, to, from…: las piezas que conectan la frase y dan dirección y lugar." },
      { id: "11.3", title: "Verbos con preposición (phrasal verbs)", duration: "16 min",
        desc: "Get up, look for, put on…: por qué cambian de significado y cómo dominarlos." },
      { id: "11.4", title: "El participio pasado y el sistema verbal inglés", duration: "16 min",
        desc: "Cierre de la gramática: el participio y una visión de conjunto de todos los tiempos." }
    ]
  },
  {
    n: 12, title: "Practica inglés con Claude",
    duration: "1 h 32 min",
    lessons: [
      { id: "12.1", title: "Claude como tutor de inglés 24/7", duration: "16 min",
        desc: "Cómo configurar a Claude como profesor paciente: tu nivel, tus objetivos y las reglas para que te corrija de verdad." },
      { id: "12.2", title: "Conversación guiada: habla sin miedo", duration: "20 min",
        desc: "Prompts para mantener diálogos por roles (en el aeropuerto, el restaurante, una entrevista) adaptados a tu nivel." },
      { id: "12.3", title: "Corrige tus errores y tu pronunciación", duration: "18 min",
        desc: "Que Claude detecte tus errores recurrentes, te los explique en español y te dé la versión natural de lo que quisiste decir." },
      { id: "12.4", title: "Amplía las 850 palabras y memoriza con Claude", duration: "18 min",
        desc: "Crear tarjetas, frases de ejemplo y repaso espaciado a partir del vocabulario que se te resiste." },
      { id: "12.5", title: "Tu plan de práctica diaria + proyecto final", duration: "20 min",
        desc: "Una rutina de 15 minutos al día con Claude y tu proyecto final: una conversación real grabada/transcrita usando lo aprendido." }
    ]
  }
];

// --- Temario del curso de inversión (12 módulos, 64 lecciones) ---
const INVERSION_MODULES = [
  {
    n: 1, title: "Por qué invertir (y por qué con poco dinero tienes ventaja)",
    duration: "1 h 20 min",
    lessons: [
      { id: "1.1", title: "Inversión vs especulación: dos juegos distintos", duration: "16 min", current: true,
        desc: "Invertir es comprar un trozo de un negocio para años; especular es apostar al movimiento del precio. Por qué mezclarlos arruina a la gente." },
      { id: "1.2", title: "El interés compuesto: tu mayor aliado es el tiempo", duration: "16 min",
        desc: "La octava maravilla del mundo. Cómo pequeñas cantidades, con tiempo y un buen rendimiento, se convierten en patrimonio." },
      { id: "1.3", title: "La gran ventaja del inversor pequeño", duration: "16 min",
        desc: "Buffett y Lynch empezaron con poco. Con poco capital puedes entrar donde los grandes fondos no pueden: ahí está el mayor rendimiento." },
      { id: "1.4", title: "Índice vs elegir acciones: la verdad honesta", duration: "18 min",
        desc: "El índice de bajo coste gana a la mayoría, no por dar más, sino por la disciplina que exige elegir. El coste real de seleccionar tú mismo." },
      { id: "1.5", title: "Tu punto de partida: metas, horizonte y perfil", duration: "14 min",
        desc: "Antes de comprar nada: cuánto puedes invertir, por cuánto tiempo, cuánto riesgo aguantas y qué quieres conseguir." }
    ]
  },
  {
    n: 2, title: "La mentalidad del inversor (Graham y Buffett)",
    duration: "1 h 20 min",
    lessons: [
      { id: "2.1", title: "Mr. Market, el socio maníaco-depresivo", duration: "16 min",
        desc: "La parábola de Graham: el mercado es un socio que cada día te ofrece un precio distinto, a veces eufórico, a veces deprimido. Úsalo, no le obedezcas." },
      { id: "2.2", title: "Precio vs valor: la idea más importante", duration: "16 min",
        desc: "El precio es lo que pagas, el valor es lo que recibes. Toda la inversión gira en torno a comprar valor por menos de su precio." },
      { id: "2.3", title: "El margen de seguridad", duration: "16 min",
        desc: "Comprar con descuento sobre el valor real te protege de tus errores y de la mala suerte. El concepto central de Graham." },
      { id: "2.4", title: "Pensar como dueño del negocio", duration: "16 min",
        desc: "Una acción no es un ticket de lotería: es una parte de una empresa. Cambia de mentalidad y cambia todo." },
      { id: "2.5", title: "Tu círculo de competencia", duration: "16 min",
        desc: "Invierte solo en negocios que entiendes. No tienes que saberlo todo, solo conocer bien dónde juegas." }
    ]
  },
  {
    n: 3, title: "Entender un negocio (sin ser contable)",
    duration: "1 h 24 min",
    lessons: [
      { id: "3.1", title: "Cómo gana dinero una empresa", duration: "16 min",
        desc: "El modelo de negocio en una frase: qué vende, a quién y por qué le pagan. Si no lo puedes explicar simple, no inviertas." },
      { id: "3.2", title: "La cuenta de resultados en simple", duration: "18 min",
        desc: "Ingresos, márgenes y beneficio sin jerga contable. Qué mirar y qué ignorar cuando empiezas." },
      { id: "3.3", title: "La deuda: tu mayor fuente de riesgo", duration: "16 min",
        desc: "La deuda hunde empresas buenas en las malas épocas. Cómo leer el endeudamiento y por qué priorizamos negocios sin deuda." },
      { id: "3.4", title: "El flujo de caja: el dinero de verdad", duration: "18 min",
        desc: "El beneficio es opinión, la caja es un hecho. Por qué el flujo de caja libre es lo que realmente importa." },
      { id: "3.5", title: "ROIC: la huella de un buen negocio", duration: "16 min",
        desc: "El retorno sobre el capital invertido revela si una empresa crea valor o solo lo destruye. La métrica favorita de los grandes." }
    ]
  },
  {
    n: 4, title: "Ventajas competitivas (los fosos)",
    duration: "1 h 18 min",
    lessons: [
      { id: "4.1", title: "Qué es un moat y por qué importa", duration: "16 min",
        desc: "El foso económico de Buffett: lo que protege los beneficios de una empresa frente a la competencia durante años." },
      { id: "4.2", title: "Tipos de foso: marca, costes, red, regulación", duration: "18 min",
        desc: "Las cinco fuentes de ventaja competitiva duradera, con ejemplos que reconocerás en tu día a día." },
      { id: "4.3", title: "Monopolios locales: el puerto y el cemento", duration: "16 min",
        desc: "Por qué un puerto o una cementera regional son casi imbatibles. El caso real de infraestructuras con ventaja de ubicación." },
      { id: "4.4", title: "Sectores con futuro vs sectores en declive", duration: "16 min",
        desc: "No inviertas en periódicos ni en TV tradicional. Cómo distinguir un negocio en crecimiento de uno en decadencia." },
      { id: "4.5", title: "Quiz: ¿tiene foso esta empresa?", duration: "12 min",
        desc: "Pon a prueba lo aprendido: analiza varias empresas y decide cuáles tienen una ventaja competitiva real." }
    ]
  },
  {
    n: 5, title: "Valoración: ¿caro o barato?",
    duration: "1 h 40 min",
    lessons: [
      { id: "5.1", title: "La valoración determina tu rendimiento a 10 años", duration: "16 min",
        desc: "Comprar caro condena tu rendimiento futuro. La relación demostrada entre valoración de entrada y retorno a largo plazo." },
      { id: "5.2", title: "El PER (precio / beneficio) explicado", duration: "16 min",
        desc: "El múltiplo más usado: cuántos años de beneficio pagas por la empresa, y cómo interpretarlo bien." },
      { id: "5.3", title: "EV/EBITDA y cuándo usarlo", duration: "18 min",
        desc: "El múltiplo que tiene en cuenta la deuda y la caja. Cuándo es mejor que el PER y en qué sectores se usa." },
      { id: "5.4", title: "Crecimiento + valoración: el equilibrio", duration: "16 min",
        desc: "Una empresa cara que crece mucho puede ser barata; una barata que no crece puede ser cara. Juntar las dos piezas." },
      { id: "5.5", title: "Valorar comparando con competidores", duration: "18 min",
        desc: "El método práctico del inversor: mira a cuánto cotizan empresas similares y detecta el descuento o la prima." },
      { id: "5.6", title: "Taller: pon precio justo a una empresa", duration: "16 min",
        desc: "Ejercicio guiado de valoración de principio a fin, con una empresa real y un rango de precio razonable." }
    ]
  },
  {
    n: 6, title: "Encontrar oportunidades (el método práctico)",
    duration: "1 h 22 min",
    lessons: [
      { id: "6.1", title: "Las 4 comprobaciones esenciales", duration: "18 min",
        desc: "Gráfico a 5-10 años, sector con futuro, valoración y riesgo primero. El filtro rápido antes de estudiar a fondo." },
      { id: "6.2", title: "Copiar a los mejores: 13F, Dataroma y cartas", duration: "16 min",
        desc: "Presta atención a lo que compran los grandes inversores. Herramientas gratis para seguir sus movimientos." },
      { id: "6.3", title: "Newsletters y fuentes con poco dinero", duration: "16 min",
        desc: "Dónde encontrar ideas de inversores privados con poco capital, y cómo usar la IA para digerirlas en segundos." },
      { id: "6.4", title: "Invertir en lo que conoces (Lynch)", duration: "16 min",
        desc: "La ventaja de la vida cotidiana: muchas grandes inversiones empiezan en el supermercado, tu trabajo o lo que usas a diario." },
      { id: "6.5", title: "Small caps: el premio del tamaño", duration: "16 min",
        desc: "Las compañías pequeñas han batido históricamente a las grandes. Por qué, y cómo aprovecharlo siendo pequeño tú también." }
    ]
  },
  {
    n: 7, title: "Los tipos de acciones (Peter Lynch)",
    duration: "1 h 20 min",
    lessons: [
      { id: "7.1", title: "Las 6 categorías de Lynch", duration: "18 min",
        desc: "Estables, de crecimiento rápido, cíclicas, turnarounds, de activos y de crecimiento lento. Cada una se compra y se vende distinto." },
      { id: "7.2", title: "Fast growers: las que multiplican x10", duration: "16 min",
        desc: "Las empresas de crecimiento rápido son las que hacen un ten-bagger. Cómo reconocerlas y qué vigilar en ellas." },
      { id: "7.3", title: "Turnarounds: empresas que renacen", duration: "16 min",
        desc: "Compañías tocadas que se recuperan. Alto potencial, alto riesgo: cómo separar la joya del cadáver." },
      { id: "7.4", title: "Cíclicas: el momento lo es todo", duration: "16 min",
        desc: "En las cíclicas comprar barato de PER puede ser lo más caro. Cómo leer el ciclo del sector." },
      { id: "7.5", title: "Asset plays: el valor escondido", duration: "14 min",
        desc: "Empresas que valen más por lo que tienen (inmuebles, caja, filiales) que por lo que cotizan. El valor que el mercado ignora." }
    ]
  },
  {
    n: 8, title: "Situaciones especiales (el bonus avanzado · Greenblatt)",
    duration: "1 h 42 min",
    lessons: [
      { id: "8.1", title: "Por qué las situaciones cambiantes baten al mercado", duration: "16 min",
        desc: "La estabilidad es enemiga del alto rendimiento. Donde las cartas se barajan, el mercado tarda en poner precio y tú te adelantas." },
      { id: "8.2", title: "Spin-offs: el caso Lionsgate/Starz", duration: "18 min",
        desc: "Cuando una empresa se divide en dos, el mercado suele malvalorar las partes. El ejemplo real donde una parte cotizaba casi gratis." },
      { id: "8.3", title: "Fusiones y adquisiciones", duration: "16 min",
        desc: "Empresas que compran o son compradas. Cómo se genera la oportunidad y qué riesgos tiene el arbitraje." },
      { id: "8.4", title: "Empresas saliendo de la bancarrota", duration: "16 min",
        desc: "La gente las evita por miedo, pero la bancarrota borra la deuda y a veces la empresa renace limpia y barata." },
      { id: "8.5", title: "Catalizadores: recompras, dividendos y cambios de cotización", duration: "18 min",
        desc: "Señales de que algo va a pasar: recompras de acciones, subidas de dividendo o saltar a un mercado mayor que obliga a revalorar." },
      { id: "8.6", title: "Negocio bueno + negocio malo (Astronova)", duration: "16 min",
        desc: "Empresas con una parte excelente escondida tras una mala. Cuando se vende o cierra la mala, aflora el valor real." }
    ]
  },
  {
    n: 9, title: "Construir tu cartera",
    duration: "1 h 38 min",
    lessons: [
      { id: "9.1", title: "Diversificación: 6+ sectores", duration: "16 min",
        desc: "La diversificación mínima que funciona: al menos seis sectores distintos para no depender de una sola apuesta." },
      { id: "9.2", title: "El tamaño de cada posición", duration: "16 min",
        desc: "Cuánto poner en cada acción según tu convicción y su riesgo. Empezar diversificado e ir concentrando con el tiempo." },
      { id: "9.3", title: "Riesgo primero, rentabilidad después", duration: "16 min",
        desc: "La mayoría mira el premio antes que el peligro. Invertir bien es al revés: controla el riesgo y la rentabilidad viene sola." },
      { id: "9.4", title: "Cuándo comprar", duration: "16 min",
        desc: "Estamos en el negocio de hacer buenas compras. La disciplina de entrada: valoración, calidad y crecimiento." },
      { id: "9.5", title: "Cuándo vender: las reglas de salida", duration: "18 min",
        desc: "Vender por mejor oportunidad, por rotura de la tesis o por paz mental. La pregunta clave: ¿la comprarías hoy si no la tuvieras?" },
      { id: "9.6", title: "Revisar la cartera sin obsesionarse", duration: "16 min",
        desc: "Cada cuánto mirar tus posiciones y qué revisar, sin caer en el trading emocional ni en la parálisis." }
    ]
  },
  {
    n: 10, title: "Psicología y errores comunes",
    duration: "1 h 20 min",
    lessons: [
      { id: "10.1", title: "Las emociones, tu peor enemigo", duration: "16 min",
        desc: "El mercado no te arruina: te arruinan el miedo y la codicia. Cómo el inversor promedio saca un 2 % mientras el índice da 8 %." },
      { id: "10.2", title: "La paz mental como filtro de inversión", duration: "16 min",
        desc: "Si una posición te drena mentalmente, aunque suba, probablemente no es para ti. Invertir debe dejarte dormir tranquilo." },
      { id: "10.3", title: "Sesgos: anclaje, FOMO y recuperar pérdidas", duration: "16 min",
        desc: "Los tres sesgos que más dinero cuestan al principiante, y cómo reconocerlos antes de que actúen por ti." },
      { id: "10.4", title: "Rachas y paciencia: el largo plazo", duration: "16 min",
        desc: "Las malas rachas son normales. Lo peligroso no es la racha, sino cómo reaccionas: el revenge trading quema cuentas." },
      { id: "10.5", title: "Los errores del principiante", duration: "16 min",
        desc: "Sobrediversificar sin saber, enamorarse de una acción, perseguir modas, no vender por orgullo. La lista para evitarlos." }
    ]
  },
  {
    n: 11, title: "La práctica real (con poco dinero)",
    duration: "1 h 20 min",
    lessons: [
      { id: "11.1", title: "Elegir bróker desde Latam / Colombia", duration: "18 min",
        desc: "Qué mirar en un bróker: acceso a mercados, comisiones, moneda y seguridad. La parte práctica que casi nadie explica." },
      { id: "11.2", title: "Tu primera compra paso a paso", duration: "16 min",
        desc: "De abrir la cuenta a ejecutar la orden: tipos de orden, cómo comprar tu primera acción sin equivocarte." },
      { id: "11.3", title: "La trampa de las small caps ilíquidas", duration: "16 min",
        desc: "Las joyas poco conocidas suelen ser difíciles de comprar y vender. Spreads anchos y baja liquidez: el riesgo que el marketing esconde." },
      { id: "11.4", title: "Impuestos y costes que se comen tu rendimiento", duration: "16 min",
        desc: "Comisiones, cambio de divisa e impuestos pueden llevarse buena parte de tu ganancia en cuentas pequeñas. Cómo medirlo." },
      { id: "11.5", title: "Tu plan de inversión en una página", duration: "14 min",
        desc: "Reglas claras: qué compras, cuánto, cuándo vendes y cómo revisas. El plan simple que te mantiene disciplinado." }
    ]
  },
  {
    n: 12, title: "Invierte con Claude",
    duration: "2 h 04 min",
    lessons: [
      { id: "12.1", title: "Por qué la IA cambia la inversión", duration: "16 min",
        desc: "Antes hacía falta mucho conocimiento para analizar una empresa; hoy es saber preguntar bien. El atajo del inversor moderno." },
      { id: "12.2", title: "Genera ideas con Claude", duration: "20 min",
        desc: "Cómo pedirle a Claude que digiera cartas de inversores, capturas y newsletters, y te resuma tesis de inversión en minutos." },
      { id: "12.3", title: "Analiza una empresa con Claude", duration: "22 min",
        desc: "Un flujo completo: negocio, competencia, márgenes, deuda y crecimiento vs sus rivales, con prompts listos para copiar." },
      { id: "12.4", title: "Valora con Claude", duration: "20 min",
        desc: "Pedirle PER, EV/EBITDA, crecimiento esperado y un rango de valoración justo — y cómo verificar que no se inventa datos." },
      { id: "12.5", title: "Tu watchlist y bitácora con Claude", duration: "22 min",
        desc: "Montar una lista de seguimiento y un diario de inversión que Claude te ayude a mantener y a analizar con el tiempo." },
      { id: "12.6", title: "Biblioteca de prompts + proyecto final y certificado", duration: "24 min",
        desc: "Tu colección de prompts de inversión y el proyecto final: analiza y valora una empresa real de principio a fin con Claude." }
    ]
  }
];

// Lección que se abre por defecto al entrar a "Lección" sin id.
const DEFAULT_LESSON_ID = "1.2";

// Registro multi-curso: módulos, lección por defecto y libro principal por curso.
const COURSE_MODULES = {
  "especulacion-cava": CAVA_MODULES,
  "ingles-basico": INGLES_MODULES,
  "inversion-poco-capital": INVERSION_MODULES
};
const DEFAULT_LESSON = {
  "especulacion-cava": "1.2",
  "ingles-basico": "1.1",
  "inversion-poco-capital": "1.1"
};

window.NA_DATA = {
  COURSES,
  CAVA_MODULES,
  INGLES_MODULES,
  INVERSION_MODULES,
  COURSE_MODULES,
  DEFAULT_LESSON,
  ESPECULACION_MODULES: CAVA_MODULES,
  DEFAULT_LESSON_ID
};
