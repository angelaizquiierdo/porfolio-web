/* ==========================================================
   PLANTILLA DE PROYECTO
   ----------------------------------------------------------
   Copia el bloque { ... } y pégalo dentro de window.PROYECTOS
   en data/proyectos.js (no copies este comentario).

   Nombres:
   - id: en minúsculas, sin tildes y con guiones. Ej: "app-tareas-react"
     Debe coincidir con el nombre de la carpeta de imágenes:
     assets/img/proyectos/app-tareas-react/
   - Imágenes: portada.jpg (la primera que se muestra),
     captura-1.jpg, captura-2.jpg... Ancho recomendado 1200 px, JPG o WebP.

   Campos que puedes dejar vacíos: fecha "", enlaces null, imagenes [].
   ========================================================== */
{
  id: "nombre-del-proyecto",
  titulo: { es: "Título en español", en: "Title in English" },
  subtitulo: { es: "Proyecto personal", en: "Personal project" },
  tipo: "personal",           // "academico" | "personal" | "profesional"
  estado: "en-progreso",      // "terminado" | "en-progreso" | "pendiente"
  destacado: false,           // true = aparece más grande y primero
  fecha: "2027",
  descripcion: {
    es: "Una o dos frases: qué es y qué problema resuelve.",
    en: "One or two sentences: what it is and what problem it solves."
  },
  puntos: [
    { es: "Qué hiciste tú o qué aprendiste.", en: "What you did or learned." }
  ],
  tecnologias: ["TypeScript", "React"],
  enlaces: {
    codigo: "https://github.com/angelaizquiierdo/NOMBRE-REPO",  // o null
    demo: null                                                 // o la URL de la demo
  },
  imagenes: ["portada.jpg", "captura-1.jpg"]
},
