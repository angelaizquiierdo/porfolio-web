/* ==========================================================
   PLANTILLA DE CERTIFICACIÓN O CURSO
   ----------------------------------------------------------
   Copia el bloque { ... } y pégalo dentro de window.CERTIFICACIONES
   en data/certificaciones.js.
   Imagen opcional (badge o diploma): assets/img/certificaciones/
   nombrada en minúsculas con guiones, p. ej. aws-cloud-practitioner.png
   ========================================================== */
{
  nombre: "Nombre oficial de la certificación",
  emisor: "Entidad que la emite · horas",
  fecha: { es: "Ene. 2027", en: "Jan 2027" },
  estado: "obtenida",          // "obtenida" | "en-curso"
  descripcion: {
    es: "Qué cubre en una frase.",
    en: "What it covers in one sentence."
  },
  imagen: null,                // o "assets/img/certificaciones/nombre.png"
  enlace: null                 // o la URL de verificación
},
