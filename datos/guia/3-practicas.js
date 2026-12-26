'use strict';
// Parte III: las prácticas de gestión.
window.GUIA = window.GUIA || [];
window.GUIA.push(
{
id: 'practicas', parte: 'Parte III · Prácticas', titulo: 'Qué es una práctica y cuáles entran', tema: 5,
html: `
<p class="entradilla">ITIL 4 describe 34 prácticas de gestión. En Foundation entran 15: de ocho basta con el propósito y de siete hace falta el detalle.</p>
<aside class="definicion"><b>Práctica</b><p>Conjunto de recursos organizativos diseñado para realizar un trabajo o alcanzar un objetivo. Reúne recursos de las cuatro dimensiones.</p></aside>
<p>Una práctica es más que un proceso. Incluye personas, competencias, información, herramientas, proveedores y, también, procesos.</p>
<h3>Las 15 del examen</h3>
<table><thead><tr><th>Solo propósito y términos</th><th>En detalle</th></tr></thead><tbody>
<tr><td><ul><li>Gestión de seguridad de la información</li><li>Gestión de relaciones</li><li>Gestión de proveedores</li><li>Gestión de activos de TI</li><li>Monitorización y gestión de eventos</li><li>Gestión de versiones o liberaciones</li><li>Gestión de configuración del servicio</li><li>Gestión de despliegues</li></ul></td>
<td><ul><li>Mejora continua</li><li>Habilitación del cambio</li><li>Gestión de incidencias</li><li>Gestión de problemas</li><li>Gestión de solicitudes de servicio</li><li>Mesa de servicio</li><li>Gestión de niveles de servicio</li></ul></td></tr>
</tbody></table>
<h3>Las 34 prácticas, como referencia</h3>
<p><b>Prácticas generales de gestión (14).</b> Gestión de la arquitectura, mejora continua, gestión de seguridad de la información, gestión del conocimiento, medición e informes, gestión del cambio organizativo, gestión del portafolio, gestión de proyectos, gestión de relaciones, gestión de riesgos, gestión financiera de servicios, gestión de la estrategia, gestión de proveedores, y gestión del personal y del talento.</p>
<p><b>Prácticas de gestión de servicios (17).</b> Gestión de la disponibilidad, análisis de negocio, gestión de la capacidad y el rendimiento, habilitación del cambio, gestión de incidencias, gestión de activos de TI, monitorización y gestión de eventos, gestión de problemas, gestión de versiones, gestión del catálogo de servicios, gestión de configuración del servicio, gestión de la continuidad del servicio, diseño del servicio, mesa de servicio, gestión de niveles de servicio, gestión de solicitudes de servicio, y validación y pruebas del servicio.</p>
<p><b>Prácticas de gestión técnica (3).</b> Gestión de despliegues, gestión de infraestructura y plataformas, y desarrollo y gestión de software.</p>
<aside class="ojo"><b>En el examen</b><p>No tienes que memorizar las 34 ni su clasificación. El programa solo pide las 15 de la tabla.</p></aside>`
},
{
id: 'propositos', parte: 'Parte III · Prácticas', titulo: 'Ocho prácticas y los términos clave', tema: 5,
html: `
<p class="entradilla">Aquí se pregunta el propósito de forma directa. Busca la palabra que distingue a cada práctica.</p>
<h3>Gestión de seguridad de la información</h3>
<p><b>Propósito.</b> Proteger la información que la organización necesita para llevar a cabo su actividad.</p>
<p>Supone entender y gestionar los riesgos para la <b>confidencialidad</b> (solo accede quien debe), la <b>integridad</b> (los datos son correctos) y la <b>disponibilidad</b> (se accede cuando hace falta). Incluye también la <b>autenticación</b> (comprobar que alguien es quien dice ser) y el <b>no repudio</b> (que nadie pueda negar una acción realizada). Combina prevención, detección y corrección, y necesita equilibrar la protección con la capacidad de innovar.</p>
<h3>Gestión de relaciones</h3>
<p><b>Propósito.</b> Establecer y cuidar los vínculos entre la organización y sus partes interesadas a nivel <b>estratégico y táctico</b>.</p>
<p>Identifica, analiza, supervisa y mejora de forma continua esas relaciones. Abarca a todas las partes interesadas, no solo a los clientes.</p>
<h3>Gestión de proveedores</h3>
<p><b>Propósito.</b> Asegurar que los proveedores de la organización y su <b>desempeño</b> se gestionan adecuadamente, para apoyar una prestación sin fisuras de productos y servicios de calidad.</p>
<p>Incluye crear relaciones más estrechas y colaborativas con los proveedores clave, para descubrir valor nuevo y reducir el riesgo de fallos.</p>
<h3>Gestión de activos de TI</h3>
<aside class="definicion"><b>Activo de TI</b><p>Cualquier componente con <b>valor económico</b> que puede contribuir a la prestación de un producto o servicio de TI.</p></aside>
<p><b>Propósito.</b> Planificar y gestionar el <b>ciclo de vida completo</b> de todos los activos de TI para ayudar a la organización a:</p>
<ul><li>maximizar el valor,</li><li>controlar los costes,</li><li>gestionar los riesgos,</li><li>decidir sobre compra, reutilización, retirada y eliminación,</li><li>cumplir requisitos legales y contractuales.</li></ul>
<p>Abarca equipos, programas, licencias, redes y servicios en la nube.</p>
<h3>Monitorización y gestión de eventos</h3>
<aside class="definicion"><b>Evento</b><p>Cualquier <b>cambio de estado</b> con importancia para la gestión de un servicio u otro elemento de configuración.</p></aside>
<p><b>Propósito.</b> Observar de forma sistemática los servicios y sus componentes, y registrar y comunicar los cambios de estado seleccionados que se consideran eventos.</p>
<table><thead><tr><th>Tipo de evento</th><th>Qué significa</th></tr></thead><tbody>
<tr><td>Informativo</td><td>No requiere acción inmediata, pero su análisis puede ser útil más adelante</td></tr>
<tr><td>Advertencia</td><td>Permite actuar antes de que haya un impacto negativo</td></tr>
<tr><td>Excepción</td><td>Indica que se ha superado un umbral crítico y requiere acción, aunque el negocio aún no lo haya notado</td></tr>
</tbody></table>
<h3>Gestión de configuración del servicio</h3>
<aside class="definicion"><b>Elemento de configuración (CI)</b><p>Cualquier componente que se debe gestionar para poder prestar un servicio de TI.</p></aside>
<p><b>Propósito.</b> Asegurar que hay <b>información precisa y fiable</b> sobre la configuración de los servicios y de los elementos que los sustentan, donde y cuando se necesite. Incluye cómo están configurados y qué <b>relaciones</b> tienen.</p>
<p>Pueden ser elementos de configuración los equipos, los programas, las redes, los edificios, las personas, los proveedores y la documentación. La información se guarda en un sistema de gestión de la configuración. El detalle debe compensar el esfuerzo de mantenerlo.</p>
<h3>Gestión de versiones o liberaciones</h3>
<aside class="definicion"><b>Versión o liberación</b><p>Versión de un servicio, de otro elemento de configuración o de un conjunto de elementos, que se pone <b>a disposición para su uso</b>.</p></aside>
<p><b>Propósito.</b> Poner a disposición para su uso servicios y características nuevos y modificados.</p>
<h3>Gestión de despliegues</h3>
<p><b>Propósito.</b> <b>Mover</b> a los entornos de producción equipos, programas, documentación, procesos o cualquier otro componente nuevo o modificado. También puede desplegar en otros entornos, como el de pruebas o el de preproducción.</p>
<table><thead><tr><th>Forma de desplegar</th><th>En qué consiste</th></tr></thead><tbody>
<tr><td>Por fases</td><td>Se despliega en una parte de los usuarios y se amplía poco a poco</td></tr>
<tr><td>Entrega continua</td><td>Los componentes se integran, prueban y despliegan cuando hacen falta, con ciclos frecuentes</td></tr>
<tr><td>De una sola vez</td><td>Llega a todos a la vez. Se usa cuando las dependencias impiden convivir con la versión anterior</td></tr>
<tr><td>A petición</td><td>El componente queda en un repositorio y el usuario lo instala cuando quiere</td></tr>
</tbody></table>
<aside class="ojo"><b>Desplegar no es liberar</b><p>El lunes se instala el código en producción, oculto: es un despliegue. El jueves se activa para los clientes: es una liberación.</p></aside>
<h3>El mismo servidor, dos preguntas</h3>
<p>Un servidor puede ser a la vez activo y elemento de configuración. Si la pregunta es <b>cuánto cuesta</b> o cuándo se renueva, piensa en activos. Si es <b>qué dejará de funcionar</b> al apagarlo, piensa en configuración.</p>
<h3>Los siete términos que se preguntan</h3>
<table><tbody>
<tr><th scope="row">Activo de TI</th><td>Componente con valor económico que puede contribuir a un producto o servicio de TI</td></tr>
<tr><th scope="row">Evento</th><td>Cambio de estado importante para la gestión de un servicio o elemento</td></tr>
<tr><th scope="row">Elemento de configuración</th><td>Componente que se debe gestionar para prestar un servicio</td></tr>
<tr><th scope="row">Cambio</th><td>Adición, modificación o eliminación de algo que podría afectar directa o indirectamente a los servicios</td></tr>
<tr><th scope="row">Incidencia</th><td>Interrupción no planificada de un servicio o reducción de su calidad</td></tr>
<tr><th scope="row">Problema</th><td>Causa, o posible causa, de una o más incidencias</td></tr>
<tr><th scope="row">Error conocido</th><td>Problema que se ha analizado, pero no se ha resuelto</td></tr>
</tbody></table>
<section class="resumen"><h3>Para recordar</h3><ul>
<li>Seguridad: proteger. Relaciones: vínculos. Proveedores: desempeño.</li>
<li>Activos: ciclo de vida y dinero. Configuración: información y relaciones.</li>
<li>Eventos: observar. Despliegue: mover. Liberación: disponible para usar.</li>
</ul></section>`
},
{
id: 'incidencias', parte: 'Parte III · Prácticas', titulo: 'Gestión de incidencias', tema: 6,
html: `
<p class="entradilla">Primero se recupera el servicio. La causa se puede investigar después.</p>
<aside class="definicion"><b>Incidencia</b><p>Interrupción no planificada de un servicio, o reducción de su calidad.</p></aside>
<p><b>Propósito.</b> Minimizar el impacto negativo de las incidencias restaurando el funcionamiento normal del servicio lo antes posible.</p>
<p>Influye mucho en la satisfacción de clientes y usuarios, y en cómo se percibe al proveedor. Por eso <b>todas</b> las incidencias se registran y se gestionan para resolverlas en plazos que cumplan las expectativas.</p>
<h3>Ideas que se preguntan</h3>
<ul>
<li><b>Plazos acordados.</b> Los tiempos objetivo se acuerdan, se documentan y se comunican, para que las expectativas sean realistas.</li>
<li><b>Prioridad.</b> Se basa en una clasificación acordada. Se resuelven antes las incidencias con mayor impacto en el negocio.</li>
<li><b>Recursos proporcionados.</b> Las de bajo impacto se gestionan de forma eficiente para que no consuman demasiado. Las de mayor impacto pueden necesitar más recursos y una gestión más compleja.</li>
<li><b>Procedimientos separados.</b> Suele haberlos para las <b>incidencias graves</b> y para las de <b>seguridad de la información</b>.</li>
<li><b>Modelos de incidencia.</b> Pautas ya probadas para tipos repetidos.</li>
</ul>
<h3>Qué debe permitir la herramienta</h3>
<p>El registro debe poder enlazarse con elementos de configuración, cambios, problemas, errores conocidos y otra información útil. Así se diagnostica y se recupera con más rapidez. Las herramientas modernas pueden asociar automáticamente una incidencia con otras, con problemas o con errores conocidos.</p>
<p>Las notas deben ser de <b>buena calidad y oportunas</b>: síntomas, impacto en el negocio, elementos afectados, acciones realizadas y acciones previstas, con su hora. Si hay varias personas trabajando, todas deben estar al día.</p>
<h3>Quién puede resolver una incidencia</h3>
<table><thead><tr><th>Quién</th><th>Cuándo</th></tr></thead><tbody>
<tr><td>Los propios usuarios</td><td>Con autoayuda, a partir de información de conocimiento</td></tr>
<tr><td>La mesa de servicio</td><td>Cuando dispone de la información y los permisos necesarios</td></tr>
<tr><td>Un equipo de soporte</td><td>Se <b>escala</b> según la categoría de la incidencia</td></tr>
<tr><td>Proveedores o socios</td><td>Cuando dan soporte a los productos o servicios que suministran</td></tr>
<tr><td>Un equipo temporal</td><td>En incidencias complejas y graves, con representantes de varias partes</td></tr>
</tbody></table>
<p>En casos extremos puede activarse un <b>plan de recuperación ante desastres</b>, que pertenece a la gestión de la continuidad del servicio.</p>
<h3>Trabajo en enjambre</h3>
<p>Varias personas de distintos equipos empiezan a trabajar juntas en la incidencia. Cuando se ve quién puede aportar más, el resto vuelve a su tarea. Ayuda en casos poco claros, porque evita pasar el registro de equipo en equipo.</p>
<h3>Diagnóstico</h3>
<p>Conviene un proceso formal para <b>registrar y gestionar</b> las incidencias. Ese proceso no suele detallar cómo diagnosticarlas y resolverlas, aunque puede ofrecer técnicas. En las sencillas ayudan los guiones para recoger la información inicial. En las complejas pesan más el conocimiento y la experiencia.</p>
<h3>Proveedores</h3>
<p>Los contratos con terceros deben estar <b>alineados</b> con los compromisos que se han adquirido con los clientes. Si prometes recuperar en cuatro horas y tu proveedor tarda ocho, no podrás cumplir.</p>
<aside class="ojo"><b>En el examen</b><p>Una degradación también es una incidencia, aunque el servicio siga accesible. Y restaurar no obliga a conocer la causa: basta con una solución temporal.</p></aside>
<details><summary>Comprueba que lo sabes: el correo tarda 20 minutos cuando antes tardaba segundos. ¿Hay incidencia?</summary><p>Sí. Es una reducción no planificada de la calidad.</p></details>
<section class="resumen"><h3>Para recordar</h3><ul>
<li>Objetivo: restaurar cuanto antes.</li>
<li>Se registran todas y se priorizan por impacto en el negocio.</li>
<li>Escalado por categoría, enjambre para casos complejos, procedimiento aparte para las graves.</li>
</ul></section>`
},
{
id: 'problemas', parte: 'Parte III · Prácticas', titulo: 'Gestión de problemas', tema: 6,
html: `
<p class="entradilla">Se ocupa de las causas, para que haya menos incidencias y hagan menos daño.</p>
<aside class="definicion"><b>Problema</b><p>Causa, o posible causa, de una o más incidencias.</p></aside>
<aside class="definicion"><b>Error conocido</b><p>Problema que se ha analizado, pero no se ha resuelto.</p></aside>
<aside class="definicion"><b>Solución temporal</b><p>Medida que reduce o elimina el impacto de una incidencia o un problema para el que aún no hay resolución completa. Algunas también reducen la probabilidad de que se repita.</p></aside>
<p><b>Propósito.</b> Reducir la probabilidad y el impacto de las incidencias identificando sus causas reales y potenciales, y gestionando las soluciones temporales y los errores conocidos.</p>
<h3>Las tres fases</h3>
<div class="flujo" role="img" aria-label="Identificación de problemas, después control de problemas y después control de errores"><div>Identificación de problemas</div><span aria-hidden="true">→</span><div>Control de problemas</div><span aria-hidden="true">→</span><div>Control de errores</div></div>
<h4>1. Identificación de problemas</h4>
<p>Se detectan y registran problemas a partir de:</p>
<ul>
<li>análisis de tendencias en los registros de incidencias,</li>
<li>incidencias duplicadas o que se repiten,</li>
<li>el riesgo, durante una incidencia grave, de que vuelva a ocurrir,</li>
<li>información de proveedores y socios,</li>
<li>información de desarrolladores, equipos de prueba y proyectos.</li>
</ul>
<h4>2. Control de problemas</h4>
<p>Incluye <b>priorizar y analizar</b> los problemas, y documentar soluciones temporales y errores conocidos.</p>
<ul>
<li>Se priorizan según el <b>riesgo</b> que suponen, es decir, su impacto y su probabilidad. No es necesario analizarlos todos: compensa centrarse en los más importantes.</li>
<li>Se analizan desde las <b>cuatro dimensiones</b>. La causa puede ser la formación, un proveedor o un proceso, no solo la tecnología. Las incidencias suelen tener varias causas relacionadas.</li>
<li>Si un problema no se puede resolver pronto, se documenta una <b>solución temporal</b>. Puede hacerse en cualquier momento, sin esperar a terminar el análisis. Si se documentó pronto, conviene revisarla al acabarlo.</li>
</ul>
<h4>3. Control de errores</h4>
<p>Gestiona los errores conocidos:</p>
<ul>
<li>Busca posibles <b>soluciones permanentes</b>. Pueden dar lugar a una solicitud de cambio, si los costes, riesgos y beneficios lo justifican.</li>
<li>Reevalúa con regularidad los errores conocidos sin resolver: su impacto, el coste de resolverlos y la <b>eficacia de las soluciones temporales</b>.</li>
</ul>
<p>A veces la solución definitiva cuesta más que el problema. En ese caso, la solución temporal puede quedar como forma permanente de tratarlo.</p>
<h3>Relación con otras prácticas</h3>
<table><thead><tr><th>Práctica</th><th>Relación</th></tr></thead><tbody>
<tr><td>Incidencias</td><td>Se complementan, pero pueden entrar en conflicto: investigar la causa puede retrasar la restauración</td></tr>
<tr><td>Riesgos</td><td>Los problemas pueden tratarse como un caso concreto de gestión de riesgos</td></tr>
<tr><td>Habilitación del cambio</td><td>Las resoluciones suelen iniciarse mediante cambios. Después se participa en la revisión</td></tr>
<tr><td>Conocimiento</td><td>Usa y genera artículos, por ejemplo con soluciones temporales</td></tr>
<tr><td>Mejora continua</td><td>Las soluciones pueden registrarse como oportunidades de mejora</td></tr>
</tbody></table>
<h3>Cronología de una caída de VPN</h3>
<table><tbody>
<tr><th scope="row">08:00</th><td>El monitor detecta carga alta. Es un <b>evento</b></td></tr>
<tr><th scope="row">08:05</th><td>El acceso se degrada. Es una <b>incidencia</b></td></tr>
<tr><th scope="row">08:12</th><td>Se desvía el tráfico y se recupera el servicio. Es una <b>solución temporal</b></td></tr>
<tr><th scope="row">08:40</th><td>Se registra la posible causa para investigarla. Es un <b>problema</b></td></tr>
<tr><th scope="row">11:00</th><td>Se identifica un defecto del controlador, pendiente de parche. Es un <b>error conocido</b></td></tr>
<tr><th scope="row">Jueves</th><td>Se instala el parche mediante un <b>cambio</b> autorizado. El problema se cierra</td></tr>
</tbody></table>
<aside class="ojo"><b>En el examen</b><p>«Tendencias» y «proveedores» apuntan a identificación. «Analizar» y «documentar la solución temporal», a control de problemas. «Solución permanente» y «reevaluar», a control de errores.</p></aside>
<details><summary>Comprueba que lo sabes: ¿puede haber un problema sin que haya ocurrido ninguna incidencia?</summary><p>Sí. Basta con una causa potencial, como un fallo avisado por el fabricante.</p></details>
<section class="resumen"><h3>Para recordar</h3><ul>
<li>Identificar, controlar problemas, controlar errores.</li>
<li>Error conocido = analizado y sin resolver.</li>
<li>La incidencia se puede cerrar y el problema seguir abierto.</li>
</ul></section>`
},
{
id: 'cambios', parte: 'Parte III · Prácticas', titulo: 'Habilitación del cambio', tema: 6,
html: `
<p class="entradilla">No existe para frenar cambios, sino para que salgan bien más a menudo.</p>
<aside class="definicion"><b>Cambio</b><p>Adición, modificación o eliminación de cualquier cosa que podría tener un efecto directo o indirecto en los servicios.</p></aside>
<p><b>Propósito.</b> Maximizar el número de cambios de servicio y de producto que salen bien. Para ello se asegura de que los riesgos se evalúan correctamente, autoriza los cambios y gestiona el calendario de cambios.</p>
<p>Cada organización define el alcance. Suele incluir la infraestructura de TI, las aplicaciones, la documentación, los procesos, las relaciones con proveedores y todo lo que pueda afectar a un producto o servicio.</p>
<aside class="ojo"><b>No la confundas</b><p>La <b>gestión del cambio organizativo</b> se ocupa del lado humano: que las personas adopten el cambio. La <b>habilitación del cambio</b> se centra en los productos y servicios.</p></aside>
<h3>El equilibrio</h3>
<p>Hay que equilibrar dos necesidades: introducir cambios beneficiosos que aporten valor y proteger a clientes y usuarios de los efectos adversos. Los evalúan personas que entienden los riesgos y los beneficios esperados.</p>
<h3>Autoridad de cambio</h3>
<p>Es la persona o el grupo que autoriza un cambio. Se asigna una autoridad adecuada a <b>cada tipo de cambio</b>, para que la decisión sea eficiente y eficaz. No hace falta un comité único para todo. En organizaciones de alta velocidad es habitual <b>descentralizar</b> la aprobación, y la revisión entre compañeros es un buen indicador de rendimiento.</p>
<h3>Los tres tipos</h3>
<table><thead><tr><th></th><th>Estándar</th><th>Normal</th><th>De emergencia</th></tr></thead><tbody>
<tr><td><b>Riesgo</b></td><td>Bajo, bien entendido</td><td>Variable, se evalúa en cada caso</td><td>Se evalúa de forma acelerada</td></tr>
<tr><td><b>Autorización</b></td><td><b>Preautorizado</b></td><td>Según el tipo y el modelo de cambio</td><td>Rápida, a veces con una autoridad específica</td></tr>
<tr><td><b>Documentación</b></td><td>Completa y previa</td><td>Solicitud de cambio, a menudo automatizada</td><td>Parte puede completarse después</td></tr>
<tr><td><b>Calendario</b></td><td>Se ejecuta cuando hace falta</td><td>Se programa</td><td>Normalmente no se incluye</td></tr>
<tr><td><b>Ejemplo</b></td><td>Ampliar un disco con un procedimiento probado</td><td>Migrar una base de datos</td><td>Parche para una vulnerabilidad crítica</td></tr>
</tbody></table>
<p><b>Estándar.</b> El riesgo se evalúa a fondo al crear el procedimiento. No se repite en cada ejecución, salvo que cambie la forma de hacerlo. A menudo se inicia como una solicitud de servicio.</p>
<p><b>Normal.</b> Los de bajo riesgo puede autorizarlos alguien que decida rápido, incluso con automatización. Los muy importantes pueden requerir a la dirección. Con integración y despliegue continuos, muchos pasos se automatizan.</p>
<p><b>De emergencia.</b> Se aplican cuanto antes, por ejemplo para resolver una incidencia o instalar un parche de seguridad. En lo posible, pasan las mismas pruebas, evaluación y autorización que uno normal. La autoridad puede ser un grupo pequeño de responsables que entienden el riesgo para el negocio. La prisa <b>nunca</b> elimina la autorización.</p>
<h3>Calendario de cambios</h3>
<p>Ayuda a <b>planificar los cambios, comunicarlos, evitar conflictos y asignar recursos</b>. Después del despliegue también sirve: aporta información para la gestión de incidencias, de problemas y la planificación de mejoras.</p>
<details><summary>Comprueba que lo sabes: ¿se vuelve a autorizar un cambio estándar cada vez que se hace?</summary><p>No. Está preautorizado. Solo se reevalúa si cambia el procedimiento.</p></details>
<section class="resumen"><h3>Para recordar</h3><ul>
<li>Tres verbos: evaluar riesgos, autorizar y gestionar el calendario.</li>
<li>Estándar es preautorizado, no «sin control».</li>
<li>La autoridad depende del tipo y del riesgo.</li>
</ul></section>`
},
{
id: 'solicitudes', parte: 'Parte III · Prácticas', titulo: 'Gestión de solicitudes de servicio', tema: 6,
html: `
<p class="entradilla">Peticiones normales, previstas y repetibles. Nada se ha roto.</p>
<aside class="definicion"><b>Solicitud de servicio</b><p>Petición de un usuario, o de su representante autorizado, que inicia una acción acordada como parte normal de la prestación del servicio.</p></aside>
<p><b>Propósito.</b> Apoyar la calidad acordada de un servicio gestionando todas las solicitudes <b>predefinidas e iniciadas por los usuarios</b> de forma eficaz y fácil de usar.</p>
<h3>Qué puede pedir un usuario</h3>
<table><thead><tr><th>Tipo</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Una acción de prestación del servicio</td><td>Cambiar un cartucho de tinta</td></tr>
<tr><td>Información</td><td>Cómo crear un documento o cuál es el horario</td></tr>
<tr><td>Un recurso o servicio</td><td>Un portátil o un servidor virtual</td></tr>
<tr><td>Acceso a un recurso o servicio</td><td>Permiso para una carpeta</td></tr>
<tr><td>Comentarios, elogios y quejas</td><td>Una queja sobre una interfaz nueva</td></tr>
</tbody></table>
<h3>Cómo se tramitan bien</h3>
<ul>
<li>Se <b>estandarizan y automatizan</b> en la mayor medida posible.</li>
<li>Se establecen políticas sobre qué solicitudes se cumplen <b>con pocas aprobaciones o ninguna</b>.</li>
<li>Se fijan expectativas claras y <b>realistas</b> sobre los plazos.</li>
<li>Se buscan mejoras para acelerar la entrega y automatizar más.</li>
<li>Se definen políticas para <b>redirigir</b> lo que llega como solicitud y es en realidad una incidencia o un cambio.</li>
</ul>
<h3>Flujos de trabajo</h3>
<p>Las solicitudes son parte normal del servicio, y sus pasos deben ser conocidos y estar probados. Algunas tienen un flujo muy sencillo, como una petición de información. Otras son complejas, como preparar el puesto de un empleado, e implican a varios equipos. Al añadir solicitudes nuevas conviene <b>reutilizar modelos de flujo existentes</b>: mejora la eficiencia y facilita el mantenimiento.</p>
<p>Esta práctica depende de procesos y procedimientos bien diseñados, llevados a la práctica con herramientas de seguimiento y automatización. Si una solicitud necesita aprobación económica o de seguridad, esa aprobación se incluye en el flujo.</p>
<aside class="ojo"><b>En el examen</b><p>«Quiero algo previsto» es una solicitud. «Algo que funcionaba ha fallado» es una incidencia. Una queja también es una solicitud de servicio. Y una solicitud puede cumplirse mediante un cambio estándar.</p></aside>
<details><summary>Comprueba que lo sabes: «mi acceso funcionaba ayer y hoy no». ¿Solicitud o incidencia?</summary><p>Incidencia. Hay una interrupción no planificada.</p></details>
<section class="resumen"><h3>Para recordar</h3><ul>
<li>Predefinidas, iniciadas por el usuario y parte normal del servicio.</li>
<li>Estandarizar, automatizar y fijar plazos realistas.</li>
<li>Los comentarios, elogios y quejas también entran.</li>
</ul></section>`
},
{
id: 'mesa', parte: 'Parte III · Prácticas', titulo: 'Mesa de servicio', tema: 6,
html: `
<p class="entradilla">Es la cara visible del proveedor. Su foco son las personas y el negocio, no solo la técnica.</p>
<p><b>Propósito.</b> Captar la demanda de resolución de incidencias y de solicitudes de servicio. Debe ser el <b>punto de entrada y de contacto único</b> del proveedor con todos sus usuarios.</p>
<h3>Qué hace</h3>
<ul>
<li>Ofrece un camino claro para informar de averías, hacer preguntas y presentar solicitudes.</li>
<li>Se encarga de que se <b>acusen recibo, se clasifiquen, se asignen y se actúe</b> sobre ellas.</li>
<li>Coordina con los equipos de soporte y desarrollo, y mantiene informado al usuario.</li>
</ul>
<p>Con la automatización y la eliminación de deuda técnica, atiende menos averías repetitivas y puede dedicar más tiempo a dar apoyo a las <b>personas y al negocio</b>. No todo es técnico: a veces hay que explicar, coordinar o acompañar.</p>
<aside class="definicion"><b>Un vínculo empático e informado</b><p>La mesa conecta al proveedor con sus usuarios. No necesita ser muy técnica, aunque suele tener conocimientos. Lo que sí necesita es entender el negocio y a los usuarios.</p></aside>
<h3>Canales</h3>
<p>Teléfono, portales y aplicaciones móviles con bases de conocimiento, chat en directo y asistentes automáticos, correo electrónico, atención presencial, mensajes de texto, redes sociales y foros. El teléfono sigue siendo útil, pero cada vez se usan más el autoservicio y los canales digitales.</p>
<h3>Estructuras</h3>
<table><thead><tr><th>Modelo</th><th>Características</th></tr></thead><tbody>
<tr><td><b>Centralizada</b></td><td>Un equipo en un mismo lugar. Se apoya en telefonía inteligente, sistemas de flujo de trabajo, planificación de turnos, base de conocimiento, grabación y control de calidad, acceso remoto y paneles de control</td></tr>
<tr><td><b>Virtual</b></td><td>Los agentes trabajan desde distintos lugares. Exige tecnología más avanzada, con accesos desde varias ubicaciones y encaminamiento y escalado complejos</td></tr>
</tbody></table>
<h3>Competencias del personal</h3>
<ul>
<li>Excelente atención al cliente, con <b>empatía</b> e <b>inteligencia emocional</b>.</li>
<li>Comunicación eficaz.</li>
<li>Análisis y priorización de incidencias.</li>
<li>Comprensión del negocio.</li>
</ul>
<p>La habilidad clave es entender y diagnosticar una incidencia concreta <b>en términos de su prioridad para el negocio</b>, y actuar para resolverla con las competencias, el conocimiento, las personas y las herramientas disponibles.</p>
<aside class="ojo"><b>En el examen</b><p>La mesa no tiene que resolver personalmente todas las incidencias. Tampoco investiga las causas raíz: eso es gestión de problemas. Sigue siendo el contacto con el usuario aunque trabaje otro equipo.</p></aside>
<details><summary>Comprueba que lo sabes: ¿qué debe conocer bien la mesa, además de las herramientas?</summary><p>La organización y el negocio al que da soporte, para valorar el impacto real en los usuarios.</p></details>
<section class="resumen"><h3>Para recordar</h3><ul>
<li>Capta la demanda de incidencias y solicitudes.</li>
<li>Punto de contacto único, con varios canales.</li>
<li>Empatía y comprensión del negocio por encima de la técnica.</li>
</ul></section>`
},
{
id: 'mejora', parte: 'Parte III · Prácticas', titulo: 'Mejora continua', tema: 6,
html: `
<p class="entradilla">Está en todas partes: es un componente del sistema, una actividad de la cadena y una práctica. Todo el mundo participa.</p>
<p><b>Propósito.</b> Alinear las prácticas y los servicios de la organización con unas necesidades de negocio cambiantes, mediante la mejora constante de productos, servicios, prácticas y cualquier elemento que intervenga en su gestión.</p>
<h3>Actividades clave</h3>
<ul>
<li>Fomentar la mejora continua en toda la organización.</li>
<li>Asegurar tiempo y presupuesto.</li>
<li>Identificar y registrar oportunidades.</li>
<li>Evaluarlas y priorizarlas.</li>
<li>Justificar las acciones con casos de negocio.</li>
<li>Planificar e implantar las mejoras.</li>
<li>Medir y evaluar los resultados.</li>
<li>Coordinar las mejoras en toda la organización.</li>
</ul>
<h3>De quién es la responsabilidad</h3>
<p>De <b>todos</b>. Conviene que haya al menos un equipo pequeño dedicado a dirigirla y promoverla. Los líderes deben integrarla en la forma de trabajar, y formar a la gente. Los proveedores y socios también participan: los contratos deberían indicar cómo medirán, comunicarán y mejorarán sus servicios.</p>
<h3>Registro de mejora continua</h3>
<aside class="definicion"><b>Registro de mejora continua (CIR)</b><p>Base de datos o documento estructurado para registrar y gestionar las ideas de mejora, desde que se identifican hasta que se actúa.</p></aside>
<p>Puede haber <b>más de uno</b>, por ejemplo por equipo, departamento o unidad de negocio. Las ideas se vuelven a priorizar a medida que llegan otras nuevas. Lo importante es que se capturen, documenten, evalúen, prioricen y se actúe.</p>
<h3>Métodos</h3>
<p>Hay muchos: Lean, Agile, DevOps, análisis DAFO, cuadro de mando integral o evaluaciones de madurez. Es mejor dominar <b>unos pocos métodos clave</b> que usar demasiados a la vez.</p>
<h3>El modelo de mejora continua</h3>
<p>Da estructura a las mejoras de cualquier tamaño y aumenta la probabilidad de éxito. Se centra en el valor para el cliente y vincula cada mejora con la visión de la organización.</p>
<table><thead><tr><th>Paso</th><th>Qué se hace</th><th>Ejemplo: recuperar copias</th></tr></thead><tbody>
<tr><td><b>1. ¿Cuál es la visión?</b></td><td>Vincular la mejora con la visión, misión, metas y objetivos del negocio</td><td>Una avería no debe paralizar la facturación</td></tr>
<tr><td><b>2. ¿Dónde estamos ahora?</b></td><td>Evaluar la situación y fijar la <b>línea base</b></td><td>La recuperación tarda 90 minutos</td></tr>
<tr><td><b>3. ¿Dónde queremos estar?</b></td><td>Definir <b>metas medibles</b></td><td>45 minutos en seis semanas</td></tr>
<tr><td><b>4. ¿Cómo llegamos allí?</b></td><td>Definir el <b>plan de mejora</b></td><td>Plan de pruebas y responsables</td></tr>
<tr><td><b>5. Pasar a la acción</b></td><td><b>Ejecutar</b> las acciones de mejora</td><td>Se pone en marcha el piloto</td></tr>
<tr><td><b>6. ¿Llegamos al objetivo?</b></td><td>Evaluar <b>métricas e indicadores</b></td><td>48 minutos: hay avance, faltan 3</td></tr>
<tr><td><b>7. ¿Cómo mantenemos el impulso?</b></td><td>Consolidar y difundir. Integrar el cambio en la forma de trabajar</td><td>Se documenta, se forma al equipo y se elige la siguiente mejora</td></tr>
</tbody></table>
<ul>
<li>Si se salta el <b>paso 1</b>, la mejora puede beneficiar solo a un equipo y no a la organización.</li>
<li>Si se salta el <b>paso 2</b>, no habrá un punto de partida objetivo con el que comparar.</li>
<li>El <b>paso 4</b> puede hacerse por iteraciones si no está claro el mejor camino.</li>
<li>El <b>paso 5</b> puede seguir un enfoque de cascada o por incrementos. Hay que medir y gestionar los riesgos durante la ejecución.</li>
<li>Si en el <b>paso 6</b> no se ha llegado, se eligen y ejecutan nuevas acciones. En el <b>paso 7</b> se analiza y comunica también lo aprendido de lo que no funcionó.</li>
</ul>
<p>El modelo no es estrictamente lineal. Se puede volver a un paso anterior si hace falta, con sentido crítico.</p>
<aside class="ojo"><b>En el examen</b><p>«Línea base» es el paso 2. «Objetivo medible» es el 3. «Plan» es el 4. «Comparar con la meta» es el 6. «Evitar volver a las viejas costumbres» es el 7.</p></aside>
<details><summary>Comprueba que lo sabes: ¿debe existir un único registro de mejora en toda la empresa?</summary><p>No es obligatorio. Puede haber varios, a distintos niveles.</p></details>
<section class="resumen"><h3>Para recordar</h3><ul>
<li>Responsabilidad de todos, con un equipo que la impulsa.</li>
<li>El registro recoge, prioriza y sigue las ideas.</li>
<li>Siete pasos: visión, ahora, meta, plan, acción, comprobación e impulso.</li>
</ul></section>`
},
{
id: 'niveles', parte: 'Parte III · Prácticas', titulo: 'Gestión de niveles de servicio', tema: 6,
html: `
<p class="entradilla">Acordar qué es un buen servicio en términos del negocio y comprobar que se cumple.</p>
<p><b>Propósito.</b> Establecer <b>objetivos claros, basados en el negocio</b>, para los niveles de servicio, y asegurar que la prestación se evalúa, supervisa y gestiona adecuadamente respecto a ellos.</p>
<aside class="definicion"><b>Nivel de servicio</b><p>Una o varias métricas que definen la calidad de servicio esperada o alcanzada.</p></aside>
<aside class="definicion"><b>Acuerdo de nivel de servicio (SLA)</b><p>Acuerdo documentado entre un proveedor y un cliente que identifica los servicios requeridos y el nivel esperado.</p></aside>
<h3>Qué aporta</h3>
<p>Da visibilidad de <b>extremo a extremo</b> de los servicios. Para ello:</p>
<ul>
<li>establece una visión compartida de los servicios y sus niveles con los clientes,</li>
<li>recoge, analiza, almacena y comunica las métricas pertinentes,</li>
<li>realiza revisiones para comprobar que los servicios siguen cubriendo las necesidades,</li>
<li>detecta e informa de los problemas, incluido el rendimiento respecto a lo acordado.</li>
</ul>
<h3>Cómo es un buen SLA</h3>
<ul>
<li>Se refiere a un <b>servicio definido</b> en el catálogo. Una métrica suelta, sin contexto, no dice mucho.</li>
<li>Se relaciona con <b>resultados definidos</b> y no solo con métricas operativas. Se logra con paquetes equilibrados de métricas, como la satisfacción del cliente y los resultados clave del negocio.</li>
<li>Refleja un <b>acuerdo real</b> entre proveedor y consumidor, con la participación de todas las partes interesadas.</li>
<li>Está <b>escrito de forma sencilla</b> y es fácil de entender y usar.</li>
</ul>
<p><b>Ejemplo.</b> «Cada mes, el 95 % de las altas completas recibidas con dos días laborables de antelación permitirá iniciar sesión antes de las 09:00 del primer día».</p>
<h3>El efecto sandía</h3>
<p>Verde por fuera y rojo por dentro. Las métricas individuales se cumplen, pero el cliente está descontento. Un 99,6 % de disponibilidad parece excelente, salvo que el 0,4 % restante coincida siempre con el cierre de mes.</p>
<h3>De dónde sale la información</h3>
<table><thead><tr><th>Fuente</th><th>Qué aporta</th></tr></thead><tbody>
<tr><td><b>Implicación del cliente</b></td><td>Escucha inicial, descubrimiento y captación de información sobre su trabajo. Conversaciones para medir el progreso. Se hacen preguntas sencillas y abiertas: «¿En qué consiste tu trabajo?», «¿Cuándo es más importante este servicio?»</td></tr>
<tr><td><b>Comentarios del cliente</b></td><td>Encuestas, tras una interacción o periódicas, y medidas clave relacionadas con el negocio</td></tr>
<tr><td><b>Métricas operativas</b></td><td>Disponibilidad, tiempos de respuesta y resolución, tiempos de tramitación de cambios y solicitudes</td></tr>
<tr><td><b>Métricas de negocio</b></td><td>Cualquier actividad que el cliente considere útil o valiosa, como una venta o un registro completados</td></tr>
</tbody></table>
<h3>Competencias necesarias</h3>
<p>Gestión de relaciones, enlace con el negocio, análisis de negocio y gestión comercial o de proveedores. La práctica exige un enfoque pragmático centrado en el <b>servicio completo</b>, y no solo en sus partes.</p>
<aside class="ojo"><b>En el examen</b><p>Una métrica técnica aislada casi nunca es la mejor respuesta. Elige la que refleje lo que el cliente consigue. Y escuchar al cliente es una fuente de información tan válida como los datos.</p></aside>
<details><summary>Comprueba que lo sabes: todos los indicadores se cumplen y el cliente se queja. ¿Qué haces?</summary><p>Hablar con el cliente, revisar el recorrido completo y acordar métricas ligadas a los resultados. Es el efecto sandía.</p></details>
<section class="resumen"><h3>Para recordar</h3><ul>
<li>Objetivos basados en el negocio.</li>
<li>SLA: servicio definido, resultados, acuerdo real y lenguaje sencillo.</li>
<li>Cuatro fuentes: implicación, comentarios, métricas operativas y métricas de negocio.</li>
</ul></section>`
});
