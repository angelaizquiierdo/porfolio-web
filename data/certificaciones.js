/* ==========================================================
   CERTIFICACIONES Y CURSOS
   ----------------------------------------------------------
   Plantilla: plantillas/certificacion.plantilla.js
   estado: "obtenida" | "en-curso"
   imagen: opcional, guárdala en assets/img/certificaciones/
   enlace: opcional, URL de verificación (Credly, AWS, etc.)
   ========================================================== */
window.CERTIFICACIONES = [
  {
    nombre: "AWS Certified Cloud Practitioner",
    emisor: "Amazon Web Services",
    fecha: "",
    estado: "en-curso",
    descripcion: {
      es: "Fundamentos de la nube de AWS: servicios principales, seguridad, precios y soporte.",
      en: "AWS Cloud fundamentals: core services, security, pricing and support."
    },
    imagen: null,
    enlace: null
  },
  {
    nombre: "Business Intelligence con Power BI",
    emisor: "ExcelPBI · 20 h",
    fecha: { es: "Nov. 2026", en: "Nov 2026" },
    estado: "obtenida",
    descripcion: {
      es: "Modelado de datos, Power Query, introducción a DAX y creación de cuadros de mando.",
      en: "Data modelling, Power Query, introduction to DAX and dashboard design."
    },
    imagen: null,
    enlace: null
  }
];
