'use strict';
// Partes II y III: principios guía, dimensiones, sistema y cadena de valor.
window.GUIA = window.GUIA || [];
window.GUIA.push(
{
id: 'principios', parte: 'Parte II · Marco de ITIL 4', titulo: 'Los siete principios guía', tema: 1,
html: `
<p class="entradilla">Son seis puntos del examen. Casi todas las preguntas describen una decisión y piden reconocer el principio que hay detrás.</p>
<aside class="definicion"><b>Principio guía</b><p>Recomendación que orienta a una organización en cualquier circunstancia, aunque cambien sus objetivos, su estrategia, el tipo de trabajo o su estructura de gestión.</p></aside>
<h3>Cómo se usan</h3>
<ul>
<li>Son <b>universales y duraderos</b>. Sirven para cualquier iniciativa y para la relación con cualquier parte interesada.</li>
<li><b>Interactúan entre sí.</b> No se elige uno y se olvidan los demás. Conviene revisar los siete y decidir cuáles son relevantes en cada situación.</li>
<li>No todos pesan lo mismo en cada caso, y no hay un orden obligatorio.</li>
<li>También aparecen en otros marcos, como Lean, Agile, DevOps y COBIT, por lo que facilitan combinarlos.</li>
</ul>
<h3>1. Centrarse en el valor</h3>
<p>Todo lo que hace la organización debe relacionarse, de forma directa o indirecta, con el valor para ella, sus clientes y otras partes interesadas.</p>
<ul>
<li>Empieza por saber <b>quién es el consumidor</b> y qué considera valioso.</li>
<li>Incluye la <b>experiencia del cliente</b> y la del usuario: el conjunto de interacciones con el servicio y lo que siente al respecto.</li>
<li>Se aplica también al trabajo diario, no solo a los proyectos de mejora.</li>
</ul>
<p><b>Ejemplo.</b> Antes de acelerar el cierre de registros, se pregunta qué necesita recuperar el usuario para volver a facturar.</p>
<h3>2. Empezar donde se está</h3>
<p>No conviene partir de cero sin mirar antes lo que ya existe y se puede aprovechar.</p>
<ul>
<li>Se evalúa el estado actual con <b>observación directa</b>. Los informes pueden inducir a error por falta de contexto.</li>
<li>Quien observa puede hacer preguntas que parezcan obvias. Eso saca a la luz supuestos ocultos.</li>
<li>Las mediciones <b>apoyan</b> lo observado, no lo sustituyen. Además, medir algo puede cambiar cómo se comporta la gente.</li>
<li>A veces, tras analizarlo, se concluye que nada es reutilizable. También es una respuesta válida.</li>
</ul>
<p><b>Ejemplo.</b> Antes de comprar otra herramienta, el equipo comprueba qué módulos de la actual funcionan bien.</p>
<h3>3. Progresar de forma iterativa con retroalimentación</h3>
<p>No hay que intentar hacerlo todo a la vez. El trabajo se divide en partes pequeñas y manejables que se puedan terminar a tiempo.</p>
<ul>
<li>Cada iteración busca un resultado útil y se adapta con los comentarios recibidos <b>antes, durante y después</b>.</li>
<li>Un <b>bucle de retroalimentación</b> usa parte de la salida de una actividad como entrada de otra.</li>
<li>Los plazos acotados dan flexibilidad, permiten detectar fallos antes y mejoran la calidad.</li>
<li>Hay que <b>entender el conjunto y, aun así, avanzar</b>. Analizar demasiado puede paralizar.</li>
<li>Rápido no significa incompleto: cada iteración debe cumplir su objetivo.</li>
</ul>
<p><b>Ejemplo.</b> El nuevo catálogo se prueba con un departamento y la siguiente versión incorpora sus comentarios.</p>
<h3>4. Colaborar y promover la visibilidad</h3>
<p>Trabajar entre equipos con la información adecuada da resultados más relevantes y duraderos.</p>
<ul>
<li>Trabajar en silos lleva a decisiones peores. Hay que identificar a <b>todas las partes interesadas</b>, empezando por los clientes.</li>
<li>Colaborar <b>no exige consenso</b>. No hace falta que todos estén de acuerdo para avanzar.</li>
<li>Si el trabajo no se ve, parece que no es prioritario. Conviene mostrar el flujo, los cuellos de botella y el trabajo sobrante.</li>
<li>La comunicación se adapta a cada público.</li>
<li>Solo se puede decidir bien con <b>datos visibles</b>. Hay que valorar qué datos hacen falta y cuánto cuesta obtenerlos.</li>
</ul>
<p><b>Ejemplo.</b> Redes y soporte comparten un tablero con los bloqueos y consultan a los afectados.</p>
<h3>5. Pensar y trabajar de manera holística</h3>
<p>Ningún servicio, práctica, proceso o departamento funciona aislado. Hay que tratar el conjunto y no solo sus partes.</p>
<ul>
<li>Exige coordinar las cuatro dimensiones y entender cómo se transforma la demanda en resultados, de extremo a extremo.</li>
<li>Hay que reconocer la complejidad del sistema y buscar patrones en las relaciones entre sus elementos.</li>
<li>La colaboración ayuda a ver el conjunto. La automatización puede facilitar la visibilidad de extremo a extremo.</li>
</ul>
<p><b>Ejemplo.</b> Acelerar la creación de cuentas satura al equipo que entrega portátiles. Se revisa el alta completa.</p>
<h3>6. Mantenerlo simple y práctico</h3>
<p>Se usa el mínimo número de pasos necesario para lograr el objetivo. Si un proceso, servicio, acción o métrica no aporta valor, se elimina.</p>
<ul>
<li>El <b>pensamiento basado en resultados</b> ayuda a diseñar soluciones prácticas.</li>
<li>No se crea una solución para cada excepción. Se fijan reglas que sirvan para gestionar las excepciones en general.</li>
<li>Conviene empezar por un enfoque sencillo y añadir controles solo cuando se vea que hacen falta.</li>
<li>Antes de eliminar algo, pregunta <b>para qué existe</b>. Un paso que parece inútil puede cumplir un requisito legal.</li>
<li>Lo que se entiende fácilmente se adopta mejor, y ayuda a lograr mejoras rápidas.</li>
</ul>
<p><b>Ejemplo.</b> Se retiran dos campos duplicados que nadie usa y se mantiene el control requerido.</p>
<h3>7. Optimizar y automatizar</h3>
<p>Hay que sacar el máximo partido al trabajo de las personas y de la tecnología. La intervención humana se reserva para donde realmente aporta valor.</p>
<ul>
<li><b>Optimizar</b> es hacer algo tan eficaz y útil como tenga sentido. <b>Automatizar</b> es usar tecnología para realizar pasos de forma correcta y constante con poca o ninguna intervención humana.</li>
<li>El orden importa: <b>primero se simplifica y optimiza, después se automatiza</b>. Automatizar un proceso malo solo lo hace fallar más rápido.</li>
<li>Se usan métricas para comprobar el efecto.</li>
</ul>
<p>El camino recomendado para optimizar es:</p>
<ol>
<li>Entender y acordar el contexto de la optimización.</li>
<li>Evaluar el estado actual.</li>
<li>Acordar el estado futuro y las prioridades, buscando la simplificación.</li>
<li>Asegurar la implicación y el compromiso de las partes interesadas.</li>
<li>Ejecutar las mejoras de forma iterativa.</li>
<li>Supervisar de manera continua el efecto.</li>
</ol>
<h3>Cómo decidir entre dos principios parecidos</h3>
<table><thead><tr><th>Si el enunciado destaca…</th><th>El principio es…</th></tr></thead><tbody>
<tr><td>Observar y medir lo que hay antes de cambiarlo</td><td>Empezar donde se está</td></tr>
<tr><td>Quitar pasos, campos o métricas</td><td>Mantenerlo simple y práctico</td></tr>
<tr><td>Mejorar el flujo y después usar tecnología</td><td>Optimizar y automatizar</td></tr>
<tr><td>Dependencias, conjunto, extremo a extremo</td><td>Pensar y trabajar de manera holística</td></tr>
<tr><td>Partes interesadas, silos, transparencia</td><td>Colaborar y promover la visibilidad</td></tr>
<tr><td>Entregas pequeñas ajustadas con comentarios</td><td>Progresar de forma iterativa con retroalimentación</td></tr>
<tr><td>Qué es importante para el consumidor</td><td>Centrarse en el valor</td></tr>
</tbody></table>
<details><summary>Comprueba que lo sabes: ¿hay que aplicar los siete principios con la misma intensidad?</summary><p>No. Se consideran todos y se decide cuáles son relevantes en cada caso y cómo aplicarlos.</p></details>
<details><summary>Comprueba que lo sabes: ¿colaborar significa que todos deben aprobar la decisión?</summary><p>No. Significa contar con las personas adecuadas y darles información, sin exigir unanimidad.</p></details>
<section class="resumen"><h3>Para recordar</h3><ul>
<li>Son recomendaciones universales, no normas ni pasos.</li>
<li>Se consideran juntos.</li>
<li>Observación directa antes que informes. Simplificar antes que automatizar.</li>
</ul></section>`
},
{
id: 'dimensiones', parte: 'Parte II · Marco de ITIL 4', titulo: 'Las cuatro dimensiones', tema: 2,
html: `
<p class="entradilla">Cuatro perspectivas que hay que cuidar a la vez para que un producto o servicio aporte valor de forma eficaz y eficiente.</p>
<p>Las dimensiones se aplican a <b>todo el sistema de valor del servicio</b> y a cada servicio concreto. Si se descuida una, el servicio puede no llegar a prestarse o no cumplir lo esperado en calidad o eficiencia. No tienen límites rígidos y se solapan.</p>
<h3>1. Organizaciones y personas</h3>
<p>Incluye la estructura formal, la cultura, los roles y responsabilidades, los sistemas de autoridad y comunicación, la dotación de personal y las competencias.</p>
<ul>
<li>La estructura por sí sola no basta. Hace falta una <b>cultura</b> que apoye los objetivos, con confianza y transparencia.</li>
<li>Los líderes deben defender valores que motiven a trabajar bien.</li>
<li>Cada persona debe entender cómo contribuye a crear valor. Conviene combinar una especialización con conocimientos generales de otras áreas.</li>
</ul>
<h3>2. Información y tecnología</h3>
<p>Tiene dos caras: la información y la tecnología que se necesitan para <b>gestionar</b> los servicios, y las que forman parte de <b>cada servicio</b>. Abarca también las relaciones entre los componentes.</p>
<ul>
<li>Para gestionar: herramientas de flujo de trabajo, bases de conocimiento, inventarios, comunicación y analítica.</li>
<li>Para prestar: bases de datos, aplicaciones, redes, nube, inteligencia artificial.</li>
<li>Al elegir una tecnología se valora si encaja con la arquitectura, si cumple la normativa, si se podrá mantener y qué riesgos introduce.</li>
<li>La información debe ser disponible, fiable, accesible, oportuna, exacta y pertinente. Su seguridad y el cumplimiento normativo también se tratan aquí.</li>
</ul>
<h3>3. Socios y proveedores</h3>
<p>Abarca las relaciones con otras organizaciones que participan en el diseño, desarrollo, despliegue, entrega, soporte o mejora de los servicios, junto con los contratos y acuerdos.</p>
<ul>
<li>Las relaciones van desde el suministro básico, con contrato formal y responsabilidades separadas, hasta la asociación, con objetivos y riesgos compartidos.</li>
<li>En la estrategia influyen el foco estratégico, la cultura, la escasez de recursos, el coste, la experiencia en la materia, las restricciones externas y los patrones de demanda.</li>
<li>La <b>integración y gestión de servicios</b> usa un integrador que coordina a varios proveedores. Puede ser interno o externo.</li>
</ul>
<h3>4. Flujos de valor y procesos</h3>
<p>Define qué actividades se realizan, cómo se organizan y cómo se asegura que crean valor de forma eficaz y eficiente para las partes interesadas.</p>
<aside class="definicion"><b>Flujo de valor</b><p>Serie de pasos que sigue una organización para crear y entregar productos y servicios a los consumidores.</p></aside>
<aside class="definicion"><b>Proceso</b><p>Conjunto de actividades relacionadas o que interactúan y que transforman entradas en salidas. Define la secuencia de acciones y sus dependencias.</p></aside>
<p>Dibujar el flujo ayuda a encontrar pasos sin valor, esperas y desperdicio. Después se eliminan o se automatizan.</p>
<h3>Factores externos</h3>
<p>Las cuatro dimensiones están limitadas por factores que el proveedor a menudo no controla: <b>políticos, económicos, sociales, tecnológicos, legales y ambientales</b>. Una ley de protección de datos, por ejemplo, afecta a las personas, los sistemas, los contratos y los procesos.</p>
<h3>Ejemplo completo: ampliar una VPN de 30 a 300 usuarios</h3>
<table><thead><tr><th>Dimensión</th><th>Qué comprobar</th></tr></thead><tbody>
<tr><td>Organizaciones y personas</td><td>¿Hay personal formado y con autoridad para el nuevo turno?</td></tr>
<tr><td>Información y tecnología</td><td>¿Hay capacidad, cifrado y documentación suficientes?</td></tr>
<tr><td>Socios y proveedores</td><td>¿El contrato con el operador cubre el aumento?</td></tr>
<tr><td>Flujos de valor y procesos</td><td>¿Qué pasos y esperas tiene el alta de un acceso?</td></tr>
</tbody></table>
<details><summary>Comprueba que lo sabes: ¿en qué dimensión está la cultura? ¿Y la gestión del conocimiento como contenido?</summary><p>La cultura, en organizaciones y personas. El conocimiento como información, en información y tecnología.</p></details>
<section class="resumen"><h3>Para recordar</h3><ul>
<li>Se consideran las cuatro, en todo el sistema.</li>
<li>Contratos: socios y proveedores. Cultura y competencias: organizaciones y personas.</li>
<li>Los factores externos afectan a todas.</li>
</ul></section>`
},
{
id: 'sistema', parte: 'Parte II · Marco de ITIL 4', titulo: 'El sistema de valor del servicio', tema: 3,
html: `
<p class="entradilla">El sistema de valor del servicio (SVS) explica cómo encajan todas las piezas de una organización para crear valor.</p>
<aside class="definicion"><b>Propósito del SVS</b><p>Asegurar que la organización cocrea valor de forma continua con todas las partes interesadas mediante el uso y la gestión de productos y servicios.</p></aside>
<div class="flujo" role="img" aria-label="La oportunidad y la demanda entran en el sistema de valor del servicio, formado por principios guía, gobernanza, cadena de valor, prácticas y mejora continua, que produce valor">
<div>Oportunidad y demanda</div><span aria-hidden="true">→</span>
<div class="centro"><b>Sistema de valor</b>Principios guía<br>Gobernanza<br>Cadena de valor<br>Prácticas<br>Mejora continua</div>
<span aria-hidden="true">→</span><div>Valor</div></div>
<h3>Entradas y salida</h3>
<ul>
<li><b>Oportunidad.</b> Opciones o posibilidades de añadir valor para las partes interesadas o de mejorar la organización.</li>
<li><b>Demanda.</b> Necesidad o deseo de productos y servicios por parte de consumidores internos y externos.</li>
<li><b>Valor.</b> Es la salida del sistema.</li>
</ul>
<p>Ambas entran siempre en el sistema, pero la organización no está obligada a aceptar todas las oportunidades ni a satisfacer toda la demanda.</p>
<h3>Los cinco componentes</h3>
<table><thead><tr><th>Componente</th><th>Qué aporta</th></tr></thead><tbody>
<tr><td><b>Principios guía</b></td><td>Recomendaciones que orientan en cualquier circunstancia</td></tr>
<tr><td><b>Gobernanza</b></td><td>Medio por el que se dirige y controla la organización</td></tr>
<tr><td><b>Cadena de valor del servicio</b></td><td>Conjunto de actividades interconectadas para entregar un producto o servicio y facilitar valor</td></tr>
<tr><td><b>Prácticas</b></td><td>Conjuntos de recursos organizativos para realizar un trabajo o cumplir un objetivo</td></tr>
<tr><td><b>Mejora continua</b></td><td>Actividad recurrente, en todos los niveles, para que el desempeño responda a las expectativas</td></tr>
</tbody></table>
<h3>Gobernanza: evaluar, dirigir y supervisar</h3>
<ul>
<li><b>Evaluar</b> la organización, su estrategia y sus relaciones con las partes interesadas.</li>
<li><b>Dirigir</b> mediante estrategias y políticas, asignando responsabilidades.</li>
<li><b>Supervisar</b> el desempeño y comprobar que se ajusta a lo dirigido.</li>
</ul>
<p>El órgano de gobierno responde de que la organización cumpla. Puede delegar tareas, pero conserva la responsabilidad última.</p>
<h3>Por qué un sistema</h3>
<p>Uno de los grandes obstáculos para crear valor son los <b>silos</b>: equipos aislados que no comparten información y se resisten al cambio. El SVS fomenta la integración y la coordinación, y da una dirección común. También es flexible, por lo que admite trabajar con Agile, DevOps o Lean.</p>
<aside class="ojo"><b>En el examen</b><p>Las cuatro dimensiones <b>no</b> son un componente del SVS: se aplican a todo el sistema. La oportunidad y la demanda son <b>entradas</b>, y el valor es la <b>salida</b>.</p></aside>
<details><summary>Comprueba que lo sabes: ¿qué diferencia hay entre el SVS y la cadena de valor?</summary><p>El SVS es el sistema completo, con cinco componentes. La cadena de valor es uno de ellos: el modelo operativo central.</p></details>
<section class="resumen"><h3>Para recordar</h3><ul>
<li>Entran oportunidad y demanda, sale valor.</li>
<li>Cinco componentes: principios, gobernanza, cadena, prácticas y mejora continua.</li>
<li>Gobernanza: evaluar, dirigir y supervisar.</li>
</ul></section>`
},
{
id: 'cadena', parte: 'Parte II · Marco de ITIL 4', titulo: 'La cadena de valor del servicio', tema: 4,
html: `
<p class="entradilla">Es el modelo operativo del sistema: seis actividades que se combinan para responder a la demanda y crear valor.</p>
<h3>Las seis actividades</h3>
<table><thead><tr><th>Actividad</th><th>Propósito</th><th>Ejemplo: alta de un empleado</th></tr></thead><tbody>
<tr><td><b>Planificar</b></td><td>Asegurar una comprensión compartida de la visión, el estado actual y la dirección de mejora, para las cuatro dimensiones y todos los productos y servicios</td><td>Se acuerda que el personal nuevo pueda trabajar desde el primer día</td></tr>
<tr><td><b>Mejorar</b></td><td>Asegurar la mejora continua de productos, servicios y prácticas en toda la cadena y en las cuatro dimensiones</td><td>Se revisan los retrasos y se corrige el formulario</td></tr>
<tr><td><b>Involucrar</b></td><td>Comprender bien las necesidades de las partes interesadas, mantener la transparencia y una relación continua y buena con todas ellas</td><td>Se confirman con Recursos Humanos el puesto y la fecha</td></tr>
<tr><td><b>Diseño y transición</b></td><td>Asegurar que los productos y servicios cumplen de forma continua las expectativas de calidad, coste y plazo de comercialización</td><td>Se diseña y se prueba el paquete de bienvenida</td></tr>
<tr><td><b>Obtener o construir</b></td><td>Asegurar que los componentes están disponibles donde y cuando se necesitan, y cumplen las especificaciones</td><td>Se compra el portátil y se prepara su imagen</td></tr>
<tr><td><b>Entregar y soportar</b></td><td>Asegurar que los servicios se prestan y se apoyan según las especificaciones acordadas y las expectativas de las partes interesadas</td><td>Se entrega el equipo y se resuelven dudas</td></tr>
</tbody></table>
<h3>Cómo se interconectan</h3>
<ul>
<li>Cada actividad recibe entradas y genera salidas. Las salidas de una sirven de entrada a otras.</li>
<li>Cada actividad utiliza <b>distintas combinaciones de prácticas</b>, con recursos internos y de terceros.</li>
<li>No hay un orden fijo. No es un proceso lineal.</li>
</ul>
<p>Se aplican estas reglas generales:</p>
<ul>
<li>Las interacciones con partes externas a la cadena pasan por <b>involucrar</b>.</li>
<li>Los recursos nuevos se consiguen mediante <b>obtener o construir</b>.</li>
<li>La planificación, a cualquier nivel, se hace mediante <b>planificar</b>.</li>
<li>Las mejoras, a cualquier nivel, se inician y gestionan mediante <b>mejorar</b>.</li>
</ul>
<h3>Cadena, flujo de valor, proceso y práctica</h3>
<aside class="definicion"><b>Flujo de valor</b><p>Combinación concreta de actividades y prácticas, diseñada para un escenario determinado. Puede repetir actividades o no usar alguna.</p></aside>
<table><thead><tr><th>Término</th><th>Comparación con una cocina</th></tr></thead><tbody>
<tr><td>Actividad de la cadena</td><td>Tipos de trabajo posibles: comprar, preparar, servir</td></tr>
<tr><td>Flujo de valor</td><td>El recorrido de un pedido concreto hasta la mesa</td></tr>
<tr><td>Proceso</td><td>La receta: transforma ingredientes en un plato</td></tr>
<tr><td>Práctica</td><td>La capacidad de cocinar: personal, conocimientos, utensilios y recetas</td></tr>
</tbody></table>
<h3>Dos flujos distintos</h3>
<ol>
<li><b>Alta habitual.</b> Involucrar aclara la petición, obtener o construir prepara el equipo, entregar y soportar lo pone en manos del usuario. Si falta información, se vuelve a involucrar.</li>
<li><b>Caída del servicio.</b> Involucrar recoge el aviso, entregar y soportar recupera el servicio, involucrar informa a los afectados y mejorar reduce el tiempo de detección.</li>
</ol>
<aside class="ojo"><b>En el examen</b><p>Fíjate en las palabras del propósito. «Visión compartida» es planificar. «Transparencia y relaciones» es involucrar. «Calidad, coste y plazo» es diseño y transición. «Componentes» es obtener o construir. «Especificaciones acordadas» al prestar es entregar y soportar.</p></aside>
<details><summary>Comprueba que lo sabes: ¿todos los flujos de valor empiezan por planificar?</summary><p>No. La cadena es flexible: cada flujo usa las actividades que necesita, en el orden que le conviene.</p></details>
<section class="resumen"><h3>Para recordar</h3><ul>
<li>Seis actividades, sin orden fijo.</li>
<li>Los flujos de valor son recorridos concretos por la cadena.</li>
<li>Cualquier práctica puede contribuir a varias actividades.</li>
</ul></section>`
});
