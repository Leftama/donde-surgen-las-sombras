export interface Character {
  name: string;
  role: string;
  description: string;
  attributes: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Level {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  content: string;
  quiz: QuizQuestion[];
}

export const characters: Character[] = [
  {
    name: "Gabriel",
    role: "El Intelectual",
    description: "Amigo de Álex, destaca por su gran cultura y capacidad analítica. Trabaja en la cafetería de sus padres.",
    attributes: ["Analítico", "Leal", "Observador"]
  },
  {
    name: "Lucía",
    role: "La Informática",
    description: "Experta en redes y sistemas. Su habilidad técnica es crucial para rastrear el origen del mensaje de Álex.",
    attributes: ["Hacker", "Valiente", "Determinada"]
  },
  {
    name: "Mateo",
    role: "El Pijo",
    description: "Proviene de familia adinerada. Aunque algo vago y materialista, demuestra un gran valor por sus amigos.",
    attributes: ["Atlético", "Sarcástico", "Fiel"]
  },
  {
    name: "Álex",
    role: "El Desaparecido",
    description: "Joven que desaparece tras entrar por error en un siniestro videojuego en red.",
    attributes: ["Curioso", "Optimista", "Vulnerable"]
  }
];

export const levels: Level[] = [
  {
    id: 1,
    title: "Nivel 1: El Nick Equivocado",
    subtitle: "Iniciando Investigación...",
    description: "Álex desaparece tras recibir un mensaje privado por error firmado por 'Lovecraft'.",
    content: "Álex Urbina está jugando a Camelot cuando recibe un mensaje extraño con nicks como 'Tíndalos' y 'Lovecraft'. El mensaje contiene coordenadas y claves para un panteón virtual. La curiosidad lo lleva a entrar, descubriendo un mundo de horror real. Poco después, desaparece dejando una nota de despedida que sus amigos no creen real.",
    quiz: [
      {
        id: "q1-1",
        question: "¿Qué nick utiliza Álex que provoca el error en el sistema?",
        options: ["LadyLucy", "Necronomicón", "Tíndalos", "Ralph"],
        correctAnswer: 1
      },
      {
        id: "q1-2",
        question: "¿Quién firma el mensaje que Álex recibe por error?",
        options: ["Tíndalos", "Garcés", "Lovecraft", "Arturo Ramos"],
        correctAnswer: 2
      }
    ]
  },
  {
    id: 2,
    title: "Nivel 2: Rastreando la IP",
    subtitle: "Accediendo a la Red Policial...",
    description: "El inspector Garcés y Lucía encuentran conexiones entre desapariciones antiguas.",
    content: "Lucía logra entrar en el ordenador de Álex y descubre que el historial fue borrado profesionalmente. Garcés, un veterano inspector con fama de sagaz bajo su apariencia descuidada, comienza a notar un patrón: los desaparecidos son jóvenes, introvertidos, aficionados a los juegos en red y viven en el casco antiguo de Zaragoza. Aparece el concepto de los 'perros de Tíndalos' como metáfora de los perseguidores implacables.",
    quiz: [
      {
        id: "q2-1",
        question: "¿Cuál es el patrón común de las víctimas de Obscuritas?",
        options: ["Ricos y famosos", "Jóvenes introvertidos jugadores", "Ancianos solitarios", "Viajeros extranjeros"],
        correctAnswer: 1
      },
      {
        id: "q2-2",
        question: "¿Qué firma inconfundible dejan los asesinos en el lugar del rapto?",
        options: ["Una mancha de sangre", "Un grafiti verde", "Un apagón eléctrico", "Un medallón de oro"],
        correctAnswer: 2
      }
    ]
  },
  {
    id: 3,
    title: "Nivel 3: El Reino de las Tinieblas",
    subtitle: "Mapeando el Subsuelo de Zaragoza...",
    description: "Las alcantarillas y túneles romanos bajo el Callejón de las Once Esquinas.",
    content: "La investigación lleva al subsuelo. Zaragoza posee dos sistemas de alcantarillado: el moderno y el original de siglo XIX. Gabriel descubre que las víctimas vivían cerca de tapas de alcantarilla 'especiales' que conectan con una red de túneles romanos tapiados en los años 70. Este laberinto es el escenario del juego real de Obscuritas.",
    quiz: [
      {
        id: "q3-1",
        question: "¿Dónde se encuentra la entrada principal al Reino de las Tinieblas?",
        options: ["Plaza del Pilar", "Callejón de las Once Esquinas", "Puente de Hierro", "Facultad de Letras"],
        correctAnswer: 1
      },
      {
        id: "q3-2",
        question: "¿De qué época son los túneles secretos que utiliza la organización?",
        options: ["Medieval", "Árabe", "Romana (Caesaraugusta)", "Siglo XIX"],
        correctAnswer: 2
      }
    ]
  },
  {
    id: 4,
    title: "Nivel 4: El Fin del Juego",
    subtitle: "Ultimando el Rescate...",
    description: "La madriguera de Arturo Ramos y el destino de los personajes.",
    content: "Arturo Ramos, un empresario adinerado y tío del detective corrupto Ramos, es el cerebro tras Obscuritas. Utiliza a Raquel, la novia de Álex, como cebo para atraer víctimas. En el clímax, Gabriel y Mateo rescatan a Álex y Lucía gracias a que Lucía toma el control del sistema de control del juego real, usando los propios peligros de los túneles contra sus captores.",
    quiz: [
      {
        id: "q4-1",
        question: "¿Quién era realmente Raquel en la organización?",
        options: ["Una víctima más", "El cebo para atraer chicos", "La hacker principal", "Una inspectora infiltrada"],
        correctAnswer: 1
      },
      {
        id: "q4-2",
        question: "¿Quién es el 'Faraón' o Cuarto Hombre que financiaba la organización?",
        options: ["Inspector Garcés", "Detective Ramos", "Arturo Ramos", "Dahmer"],
        correctAnswer: 2
      }
    ]
  }
];

export const timelineEvents = [
  { date: "8 Octubre", description: "Álex entra en la web prohibida y es detectado." },
  { date: "Noche 8 Octubre", description: "Álex llama a Gabriel desesperado, 5 veces en 4 minutos." },
  { date: "Madrugada 9 Octubre", description: "Álex es secuestrado bajo un apagón eléctrico." },
  { date: "Día 1", description: "Gabriel encuentra las llamadas perdidas y alerta al grupo." },
  { date: "Día 2", description: "Garcés rechaza el caso inicialmente, pero Lucía insiste." },
  { date: "Día 3", description: "El grupo entra en los túneles y Lucía es capturada." },
  { date: "Día 4", description: "Rescate final y caída de la organización Obscuritas." }
];

export const evidenceItems = [
  { id: "e1", text: "Introvertido", type: "perfil" },
  { id: "e2", text: "Aficionado a la informática", type: "perfil" },
  { id: "e3", text: "Vive solo o en el centro", type: "perfil" },
  { id: "e4", text: "Traje caro", type: "dummy" },
  { id: "e5", text: "Muy sociable", type: "dummy" },
  { id: "e6", text: "Deja carta de despedida falsa", type: "metodo" },
  { id: "e7", text: "Apagón local", type: "metodo" }
];
