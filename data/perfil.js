/* ==========================================================
   PERFIL · Tus datos personales y textos de presentación
   ----------------------------------------------------------
   Todos los textos llevan dos idiomas: { es: "...", en: "..." }
   El español es el idioma por defecto.
   ========================================================== */
window.PERFIL = {
  nombre: "Ángela Zhouling Izquierdo Padrón",
  nombreCorto: "Ángela Izquierdo",
  foto: "assets/img/perfil/foto-perfil.jpg",

  titular: {
    es: "Ingeniera Informática · Desarrollo Full-Stack",
    en: "Computer Engineer · Full-Stack Development"
  },

  ubicacion: { es: "Tenerife, Islas Canarias", en: "Tenerife, Canary Islands" },

  resumen: {
    es: "Graduada en Ingeniería Informática por la Universidad de La Laguna (2026), orientada al desarrollo Full-Stack con TypeScript, React y Node.js. Tengo experiencia práctica en C++ orientado a objetos con Unreal Engine 5.5 y me importa la calidad del software: tests automatizados, integración continua y documentación clara de las decisiones técnicas.",
    en: "Computer Engineering graduate from the University of La Laguna (2026), focused on Full-Stack development with TypeScript, React and Node.js. I have hands-on experience in object-oriented C++ with Unreal Engine 5.5 and I care about software quality: automated tests, continuous integration and clear documentation of technical decisions."
  },

  // Datos de contacto que se muestran en la web (evita poner teléfono o dirección)
  contacto: {
    email: "angelazhou48@gmail.com",
    github: "https://github.com/angelaizquiierdo",
    linkedin: "https://www.linkedin.com/in/angela-zhouling-izquierdo-padron/"
  },

  // CV descargable. Pon aquí la ruta al PDF (p. ej. "assets/docs/CV-Angela-Izquierdo.pdf")
  // o deja null para ocultar el botón. Usa una versión SIN teléfono ni dirección.
  cv: null,

  idiomas: [
    { nombre: { es: "Español", en: "Spanish" }, nivel: { es: "Nativo", en: "Native" } },
    { nombre: { es: "Inglés", en: "English" }, nivel: { es: "B1 · en formación activa", en: "B1 · actively improving" } }
  ],

  // Habilidades en dos niveles. Mueve una tecnología de un bloque a otro
  // según lo cómoda que te sientas con ella.
  habilidades: [
    {
      nivel: "practica",
      titulo: { es: "Uso en mis proyectos", en: "Used in my projects" },
      nota: { es: "TFG, prácticas y proyectos personales", en: "Thesis, internship and personal projects" },
      items: ["TypeScript", "JavaScript", "React", "Astro", "HTML", "CSS", "Node.js", "Express", "APIs REST", "MongoDB",
              "C++", "Unreal Engine 5.5", "Vitest", "Testing Library", "ESLint", "SonarCloud", "Git", "GitHub Actions",
              "Linux", "Spec-Driven Development", "POO"]
    },
    {
      nivel: "base",
      titulo: { es: "Base de la carrera y formación", en: "Foundations from my degree and courses" },
      nota: { es: "Conocimientos que he trabajado y quiero seguir ampliando", en: "Topics I've studied and want to keep growing" },
      items: ["SQL (Oracle)", "Python", "Power BI", "AWS", "Windows + WSL2", "UEFI / firmware", "Scrum"]
    }
  ],

  // Apartado "Para empresas": ventajas de contratación
  paraEmpresas: [
    {
      es: "Beneficiaria del Programa Ponos (Cabildo de Tenerife y Fundación General de la ULL): incorporación mediante beca de inserción, sin coste para la empresa.",
      en: "Beneficiary of the Ponos Programme (Cabildo de Tenerife and ULL General Foundation): onboarding through an employment grant, at no cost to the company."
    },
    {
      es: "Inscrita en el Sistema Nacional de Garantía Juvenil: su contratación da acceso a bonificaciones en las cuotas de la Seguridad Social.",
      en: "Registered in the Spanish Youth Guarantee System: hiring gives access to Social Security contribution rebates."
    },
    {
      es: "Permiso de conducir B y disponibilidad para trasladarme a Gran Canaria y para turnos rotativos.",
      en: "Driving licence (B) and available to relocate to Gran Canaria and to work rotating shifts."
    }
  ]
};
