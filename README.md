# Porfolio · Ángela Izquierdo

Web personal en HTML, CSS y JavaScript puro, sin dependencias ni pasos de compilación.
Se publica gratis con GitHub Pages en `https://angelaizquiierdo.github.io`.

## Estructura de carpetas

```
porfolio-web/
├── index.html                  Esqueleto de la página (módulos/secciones)
├── README.md                   Esta guía
├── data/                       ← AQUÍ se edita el contenido
│   ├── perfil.js               Nombre, titular, resumen, contacto, habilidades, idiomas, "Para empresas"
│   ├── experiencia.js          Experiencia laboral y formación
│   ├── proyectos.js            Proyectos (académicos, personales, profesionales)
│   ├── certificaciones.js      Certificaciones y cursos
│   └── personal.js             "Más allá del código": aficiones e intereses
├── plantillas/                 Bloques listos para copiar y pegar
│   ├── proyecto.plantilla.js
│   ├── certificacion.plantilla.js
│   ├── experiencia.plantilla.js
│   └── personal.plantilla.js
└── assets/
    ├── css/styles.css          Estilos (los colores están arriba, en :root)
    ├── js/
    │   ├── main.js             Pinta la web a partir de /data (no hace falta tocarlo)
    │   └── i18n.js             Textos fijos de la interfaz en ES / EN
    ├── docs/                   CV en PDF descargable
    └── img/
        ├── perfil/             foto-perfil.jpg
        ├── proyectos/<id>/     Una carpeta por proyecto: portada.jpg, captura-1.jpg…
        └── certificaciones/    Badges o diplomas
```

## Módulos de la página (en orden)

| Módulo | id en index.html | Datos que usa |
|---|---|---|
| Inicio | `#inicio` | `data/perfil.js` |
| Sobre mí + Habilidades + Idiomas | `#sobre-mi` | `data/perfil.js` |
| Más allá del código | `#mas-alla` | `data/personal.js` |
| Experiencia + Formación | `#experiencia` | `data/experiencia.js` |
| Proyectos (con filtros) | `#proyectos` | `data/proyectos.js` |
| Certificaciones | `#certificaciones` | `data/certificaciones.js` |
| Para empresas | `#para-empresas` | `perfil.paraEmpresas` |
| Contacto | `#contacto` | `perfil.contacto` |

## Cómo añadir un proyecto

1. Abre `plantillas/proyecto.plantilla.js` y copia el bloque `{ ... },`.
2. Pégalo dentro de la lista en `data/proyectos.js` y rellena los campos.
3. Crea la carpeta `assets/img/proyectos/<id>/` con el **mismo nombre que el `id`**.
4. Mete ahí `portada.jpg` (y si quieres `captura-1.jpg`, `captura-2.jpg`…) y ponlas en `imagenes: [...]`.
5. Estado: `"terminado"`, `"en-progreso"` o `"pendiente"`. Los proyectos a medias se muestran
   con la etiqueta "En progreso", así enseñas en qué estás trabajando.

## Convenciones de nombres

- **Carpetas y archivos**: minúsculas, sin tildes ni espacios, con guiones → `app-tareas-react`, `captura-1.jpg`.
- **Imágenes**: JPG o WebP, unos 1200 px de ancho y menos de 300 KB cada una.
- **Textos**: siempre en los dos idiomas `{ es: "...", en: "..." }`. Si falta `en`, se muestra el español.
- **CV**: `assets/docs/CV-Angela-Izquierdo.pdf` (versión sin teléfono ni dirección) y pon esa ruta en `perfil.cv`.

## Ver la web en tu ordenador

Abre `index.html` con doble clic en el navegador. No hace falta instalar nada.

## Publicar cambios

Sube los cambios al repositorio `angelaizquiierdo.github.io` (rama `main`) y en uno o dos minutos
se actualiza la web.

## Si después de un cambio la web se ve rara

El navegador guarda en caché los archivos CSS y JS. Cada vez que cambies algo en `data/` o en
`assets/`, sube el número de versión `?v=...` que aparece en `index.html` (por ejemplo
`?v=20261221-1` → `?v=20261221-2`). Así los visitantes descargan siempre la versión nueva.
Para verlo tú al momento, recarga con **Ctrl + F5** (o **Cmd + Shift + R** en Mac).
