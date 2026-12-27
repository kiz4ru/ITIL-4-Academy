# ITIL 4 Academy

Guía de estudio y simulacros de ITIL 4 Foundation en español. Abre `index.html` en el navegador: no requiere instalación ni servidor. Mantén juntos los archivos y carpetas.

## Contenido

- **Guía** de 22 capítulos ordenada según el programa oficial v4.2.0 (marzo de 2025).
- **Mapa mental** con una historia corta y 94 conceptos enlazados con la guía.
- **300 preguntas de práctica**, repartidas en los siete bloques del examen.
- **3 exámenes completos** de 40 preguntas, reservados: no aparecen en la práctica ni en los simulacros aleatorios.

## Dónde editar

| Ruta | Qué contiene |
| --- | --- |
| `index.html` | Cabecera, menú, diálogos y orden de los scripts |
| `css/estilos.css` | Todos los estilos, por secciones. El orden importa |
| `datos/guia/` | Capítulos de la guía. Se descargan al abrirla por primera vez |
| `datos/preguntas/01…07` | Preguntas de práctica por bloque |
| `datos/preguntas/examen-N.js` | Exámenes completos |
| `js/estado.js` | Progreso guardado, bloques, cuotas y estadísticas |
| `js/motor-test.js` | Selección de preguntas, tiempo y corrección |
| `js/componentes.js` | Fragmentos de HTML reutilizables |
| `js/navegacion.js` | Barra inferior y panel deslizante del móvil |
| `js/secciones/` | Una vista por archivo |
| `datos/mapa.js` | Historia y árbol de conceptos del mapa mental |
| `datos/audios.js` | Lista de audios propios que se muestran en «Escuchar» |
| `herramientas/version.js` | Actualiza la versión de los archivos en `index.html` |
| `herramientas/verificar.js` | Comprobaciones antes de publicar |
| `js/app.js` | Navegación y acciones de los botones |

### Formato de una pregunta

- `id`: único. No lo cambies, porque el progreso guardado lo usa.
- `topic`: bloque, de 0 a 6.
- `chapter`: `id` del capítulo que abre «Consultar teoría».
- `family`: preguntas sobre el mismo concepto. Se evita repetir familia en un test.
- `exam`: número de examen completo. Solo en `examen-N.js`.
- `style`: `Estándar`, `Palabra omitida`, `Lista` o `Negativa`.
- `items`: las cuatro afirmaciones de una pregunta de lista (opcional).
- `options` y `why`: cuatro opciones y sus explicaciones, en el mismo orden.
- `correct`: índice de la opción correcta, desde 0.

Para añadir otro examen completo, crea `examen-4.js` con 40 preguntas (reparto 5, 6, 2, 1, 2, 7 y 17) e inclúyelo en `index.html`. La web lo detecta sola.

## Audio

La sección «Escuchar» lee la guía con las voces del dispositivo. Para añadir audios grabados, por ejemplo de NotebookLM:

1. Sube a NotebookLM los archivos de la carpeta `notebooklm`.
2. Genera el audio en español y descárgalo.
3. Guárdalo en `audio/` y añade su línea en `datos/audios.js`. Con `capitulo`, el audio sustituye a la voz del dispositivo en ese capítulo.

Si cambias la guía, ejecuta `node herramientas/exportar-guia.js` para actualizar los textos.

## Antes de publicar

1. Ejecuta `node herramientas/version.js`. Cambia el `?v=…` de `index.html` para que el navegador descargue los archivos nuevos.
2. Ejecuta `node herramientas/verificar.js`. Revisa la sintaxis, las preguntas, los enlaces entre archivos, los audios, el progreso guardado y las reglas de seguridad.

## Seguridad

- `index.html` incluye una política de contenido (CSP) que solo permite archivos de esta web. Por eso no funcionan los estilos en línea (`style="…"`), los atributos como `onclick` ni los scripts o fuentes de otros sitios. Usa clases y archivos propios.
- El progreso se guarda solo en el navegador y se valida al cargarlo (`js/estado.js`).
- Todo texto que no venga de los archivos del proyecto debe pasar por `escapeHtml` antes de insertarse.
