/* ==========================================================
   PROYECTOS
   ----------------------------------------------------------
   Para añadir uno nuevo:
     1. Copia el bloque de plantillas/proyecto.plantilla.js
     2. Pégalo aquí dentro de la lista (el orden de la lista es
        el orden en la web; usa destacado: true para los mejores).
     3. Crea su carpeta de imágenes: assets/img/proyectos/<id>/
        con portada.jpg y, si quieres, captura-1.jpg, captura-2.jpg...

   estado: "terminado" | "en-progreso" | "pendiente"
   tipo:   "academico" | "personal" | "profesional"
   ========================================================== */
window.PROYECTOS = [
  {
    id: "simulador-planificacion-cpu",
    titulo: { es: "Simulador web de planificación de CPU", en: "CPU Scheduling Web Simulator" },
    subtitulo: { es: "Trabajo de Fin de Grado", en: "Bachelor's Thesis" },
    tipo: "academico",
    estado: "terminado",
    destacado: true,
    fecha: "2026",
    descripcion: {
      es: "Simulador didáctico de 9 algoritmos de planificación de procesos con ejecución tick a tick, diagrama de Gantt y comparación what-if.",
      en: "Educational simulator of 9 process-scheduling algorithms with tick-by-tick execution, Gantt chart and what-if comparison."
    },
    puntos: [
      {
        es: "Arquitectura en tres capas: núcleo de simulación en TypeScript independiente de la interfaz, componentes en React y sitio generado con Astro.",
        en: "Three-layer architecture: UI-independent TypeScript simulation core, React components and an Astro-generated site."
      },
      {
        es: "Contrato común (IAlgorithm) para añadir algoritmos sin modificar el motor, con dependencias controladas por reglas de ESLint.",
        en: "Shared contract (IAlgorithm) to add algorithms without touching the engine, with dependencies enforced by ESLint rules."
      },
      {
        es: "Tests con Vitest y Testing Library (cobertura mínima del 90 %), CI con GitHub Actions y SonarCloud en cada push y pull request.",
        en: "Tests with Vitest and Testing Library (90% minimum coverage), CI with GitHub Actions and SonarCloud on every push and pull request."
      },
      {
        es: "Spec-Driven Development: especificaciones, criterios de aceptación y decisiones de arquitectura (ADR) documentadas antes de implementar.",
        en: "Spec-Driven Development: specs, acceptance criteria and architecture decision records (ADR) written before implementation."
      }
    ],
    tecnologias: ["TypeScript", "React", "Astro", "Vitest", "GitHub Actions", "SonarCloud"],
    enlaces: { codigo: "https://github.com/angelaizquiierdo/TFG-Simulador-SO", demo: null },
    imagenes: ["portada.gif", "captura-1.gif", "captura-2.gif"]
  },
  {
    id: "sistema-pkm-linguistico",
    titulo: { es: "Sistema PKM lingüístico (inglés-español)", en: "Bilingual PKM System (English-Spanish)" },
    subtitulo: { es: "Proyecto personal Full-Stack", en: "Personal Full-Stack project" },
    tipo: "personal",
    estado: "en-progreso",
    destacado: false,
    fecha: "2026",
    descripcion: {
      es: "Plataforma de gestión del conocimiento personal para aprender vocabulario bilingüe, con fichas organizadas en carpetas temáticas (libros, películas, canciones) y ejemplos de uso reales.",
      en: "Personal knowledge management platform to learn bilingual vocabulary, with word cards organised into themed folders (books, films, songs) and real usage examples."
    },
    puntos: [
      {
        es: "Monorepo con backend Node.js + Express + TypeScript, cliente web en React y app móvil en React Native (Expo) que consumen la misma API REST.",
        en: "Monorepo with a Node.js + Express + TypeScript backend, a React web client and a React Native (Expo) mobile app sharing the same REST API."
      },
      {
        es: "Integración con una API de diccionario y con Tatoeba para frases de ejemplo, y etiquetado asistido con Hugging Face.",
        en: "Integration with a dictionary API and Tatoeba for example sentences, plus assisted tagging with Hugging Face."
      },
      {
        es: "Hecho ya: API de palabras y carpetas con MongoDB y tests con Vitest. Próximo: frontend web y despliegue en AWS (VPC + EC2).",
        en: "Done so far: words and folders API with MongoDB and Vitest tests. Next: web frontend and AWS deployment (VPC + EC2)."
      }
    ],
    tecnologias: ["TypeScript", "Node.js", "Express", "MongoDB", "React", "React Native", "AWS", "Vitest"],
    enlaces: { codigo: "https://github.com/angelaizquiierdo/SISTEMA-PKM-LING-STICO", demo: null },
    imagenes: []
  },
  {
    id: "alexa-horarios-titsa",
    titulo: { es: "Skill de Alexa: horarios de guaguas TITSA", en: "Alexa Skill: TITSA bus times" },
    subtitulo: { es: "Proyecto personal", en: "Personal project" },
    tipo: "personal",
    estado: "en-progreso",
    destacado: false,
    fecha: "2026",
    descripcion: {
      es: "Skill de voz para preguntar a Alexa cuándo pasa la guagua por una parada de Tenerife, por número o por nombre, y guardar paradas favoritas.",
      en: "Voice skill to ask Alexa when the next bus arrives at a Tenerife stop, by number or name, and save favourite stops."
    },
    puntos: [
      {
        es: "Script en Python que trocea cada noche los horarios GTFS de TITSA en un archivo pequeño por parada, publicado gratis en GitHub Pages.",
        en: "Python script that nightly splits TITSA's GTFS timetables into one small file per stop, hosted for free on GitHub Pages."
      },
      {
        es: "Lógica de la skill en Node.js (AWS Lambda) con confirmación de parada y desambiguación por voz.",
        en: "Skill logic in Node.js (AWS Lambda) with stop confirmation and voice disambiguation."
      }
    ],
    tecnologias: ["Node.js", "Alexa Skills Kit", "AWS Lambda", "Python", "GTFS", "GitHub Actions"],
    enlaces: { codigo: "https://github.com/angelaizquiierdo/titsa-alexa", demo: null },
    imagenes: []
  },
  {
    id: "linux-chromebook",
    titulo: { es: "Linux nativo en Chromebook", en: "Native Linux on a Chromebook" },
    subtitulo: { es: "Proyecto personal de sistemas", en: "Personal systems project" },
    tipo: "personal",
    estado: "terminado",
    destacado: false,
    fecha: "",
    descripcion: {
      es: "Sustitución de ChromeOS por Lubuntu instalado en bare-metal, modificando el firmware UEFI (MrChromebox).",
      en: "Replaced ChromeOS with Lubuntu installed on bare metal by modifying the UEFI firmware (MrChromebox)."
    },
    puntos: [
      {
        es: "Resolví por mi cuenta la compatibilidad de hardware y controladores.",
        en: "Solved hardware and driver compatibility issues on my own."
      }
    ],
    tecnologias: ["Linux", "Lubuntu", "UEFI", "MrChromebox"],
    enlaces: { codigo: null, demo: null },
    imagenes: []
  }
];
