'use strict';
// Parte IV: repaso, casos, glosario y plan de estudio.
window.GUIA = window.GUIA || [];
window.GUIA.push(
{
id: 'confusiones', parte: 'Parte IV · Repaso final', titulo: 'Parejas que se confunden', tema: null,
html: `
<p class="entradilla">Muchas respuestas incorrectas son la definición correcta de otra cosa. Repasa esta página la víspera del examen.</p>
<table><thead><tr><th>Dudas entre…</th><th>La diferencia</th></tr></thead><tbody>
<tr><td><b>Salida</b> y <b>resultado</b></td><td>Lo que se entrega, frente a lo que consigue la parte interesada</td></tr>
<tr><td><b>Utilidad</b> y <b>garantía</b></td><td>Qué hace (propósito), frente a cómo funciona (uso)</td></tr>
<tr><td><b>Cliente</b> y <b>patrocinador</b></td><td>Define requisitos, frente a autoriza el presupuesto</td></tr>
<tr><td><b>Producto</b> y <b>servicio</b></td><td>Configuración de recursos, frente a medio para cocrear valor</td></tr>
<tr><td><b>Bien</b> y <b>acceso a un recurso</b></td><td>La propiedad se transfiere, frente a la conserva el proveedor</td></tr>
<tr><td><b>SVS</b> y <b>cadena de valor</b></td><td>El sistema completo, frente a uno de sus cinco componentes</td></tr>
<tr><td><b>Flujo de valor</b> y <b>proceso</b></td><td>Pasos para entregar valor al consumidor, frente a actividades que transforman entradas en salidas</td></tr>
<tr><td><b>Proceso</b> y <b>práctica</b></td><td>Solo actividades, frente a todos los recursos de las cuatro dimensiones</td></tr>
<tr><td><b>Evento</b> e <b>incidencia</b></td><td>Cambio de estado relevante, frente a interrupción o pérdida de calidad. No todo evento es una incidencia</td></tr>
<tr><td><b>Incidencia</b> y <b>problema</b></td><td>El efecto que sufre el servicio, frente a su causa</td></tr>
<tr><td><b>Problema</b> y <b>error conocido</b></td><td>Causa real o potencial, frente a un problema ya analizado y sin resolver</td></tr>
<tr><td><b>Incidencia</b> y <b>solicitud</b></td><td>Algo ha fallado, frente a una petición prevista</td></tr>
<tr><td><b>Activo de TI</b> y <b>elemento de configuración</b></td><td>Valor económico, frente a necesidad de gestionarlo para prestar el servicio</td></tr>
<tr><td><b>Despliegue</b> y <b>liberación</b></td><td>Mover al entorno, frente a poner a disposición para su uso</td></tr>
<tr><td><b>Control de problemas</b> y <b>control de errores</b></td><td>Analizar y documentar, frente a gestionar los errores conocidos y buscar solución permanente</td></tr>
<tr><td><b>Gestión de relaciones</b> y <b>de niveles de servicio</b></td><td>Vínculos estratégicos y tácticos con todas las partes, frente a objetivos de servicio acordados</td></tr>
<tr><td><b>Gestión de proveedores</b> y <b>de relaciones</b></td><td>Solo suministradores y su desempeño, frente a todas las partes interesadas</td></tr>
<tr><td><b>Habilitación del cambio</b> y <b>cambio organizativo</b></td><td>Cambios en productos y servicios, frente a la adopción por las personas</td></tr>
<tr><td><b>Cambio normal</b> y <b>estándar</b></td><td>Se evalúa y autoriza en cada caso, frente a preautorizado y de bajo riesgo</td></tr>
</tbody></table>
<h3>Palabras que suelen delatar una opción falsa</h3>
<p>Desconfía de «siempre», «todos los riesgos», «únicamente», «exige consenso» y «elimina la necesidad de». ITIL es adaptable y rara vez impone absolutos. Aun así, lee la frase entera: a veces sí son correctas, como en «todas las incidencias se registran».</p>
<h3>Técnica para el examen</h3>
<ol>
<li>Lee la última frase antes que el caso, para saber qué se pregunta.</li>
<li>Subraya mentalmente la palabra clave: causa, presupuesto, preautorizado, línea base.</li>
<li>Descarta dos opciones y decide entre las otras dos.</li>
<li>En las de lista, busca una afirmación que sepas falsa y elimina las parejas que la incluyen.</li>
<li>Marca las dudosas y sigue. Tienes 90 segundos por pregunta.</li>
<li>No dejes ninguna en blanco.</li>
</ol>`
},
{
id: 'casos', parte: 'Parte IV · Repaso final', titulo: 'Casos prácticos', tema: null,
html: `
<p class="entradilla">Resuelve cada caso antes de desplegar la respuesta.</p>
<details><summary>1. El monitor avisa de que un disco supera el umbral. Todo funciona dentro de lo acordado. ¿Qué se ha observado?</summary><p><b>Un evento.</b> No se describe ninguna interrupción ni pérdida de calidad.</p></details>
<details><summary>2. Los usuarios tardan tres minutos en abrir un archivo que antes tardaba un segundo. ¿Hay que esperar a una caída total?</summary><p><b>No, ya es una incidencia.</b> La degradación no planificada cuenta.</p></details>
<details><summary>3. Una técnica restaura el acceso desviando el tráfico. La causa sigue sin corregirse. ¿Cómo se llama la medida?</summary><p><b>Solución temporal.</b> Reduce el impacto mientras falta la resolución.</p></details>
<details><summary>4. Se analiza un fallo del controlador y queda pendiente de parche. ¿Qué término corresponde?</summary><p><b>Error conocido.</b> Es un problema analizado y no resuelto.</p></details>
<details><summary>5. Se instala código en producción el lunes y la función se activa el jueves. ¿Qué ocurre cada día?</summary><p><b>Lunes, despliegue. Jueves, liberación.</b></p></details>
<details><summary>6. Una persona pide por primera vez una licencia del catálogo. ¿Qué práctica la tramita?</summary><p><b>Gestión de solicitudes de servicio.</b> Es una petición predefinida.</p></details>
<details><summary>7. Un responsable quiere saber qué servicios dependen de un conmutador de red. ¿Qué práctica le da la información?</summary><p><b>Gestión de configuración del servicio.</b> Pregunta por relaciones entre elementos.</p></details>
<details><summary>8. Tras medir la situación actual se fija una meta para el mes siguiente. ¿Qué paso del modelo es fijar la meta?</summary><p><b>El 3, ¿dónde queremos estar?</b> La medición previa era el paso 2.</p></details>
<details><summary>9. Una responsable de ventas define qué necesita del CRM. El director financiero aprueba el pago. ¿Qué rol tiene cada uno?</summary><p><b>Ella es la cliente y él, el patrocinador.</b></p></details>
<details><summary>10. La VPN cumple el 99,9 %, pero se cae cada lunes a las 9:00 y los comerciales se quejan. ¿Qué ocurre?</summary><p><b>Efecto sandía.</b> La métrica está en verde y la experiencia, en rojo. Hay que acordar objetivos ligados al negocio.</p></details>
<details><summary>11. Un equipo quiere automatizar un proceso con nueve aprobaciones. ¿Qué debe hacer primero?</summary><p><b>Simplificarlo y optimizarlo.</b> Después, automatizar.</p></details>
<details><summary>12. Un fabricante avisa de un defecto que aún no ha causado fallos en tu empresa. ¿Qué registras?</summary><p><b>Un problema.</b> Es una causa potencial, y se ha detectado en la fase de identificación.</p></details>
<details><summary>13. Hay una vulnerabilidad crítica y se instala el parche de inmediato. ¿Se omite la autorización?</summary><p><b>No.</b> Es un cambio de emergencia: la autorización se acelera, pero existe.</p></details>
<details><summary>14. Una cadena de tiendas contrata nube y ofrece su propia app a los compradores. ¿Es proveedora o consumidora?</summary><p><b>Las dos cosas,</b> en relaciones distintas.</p></details>`
},
{
id: 'historia', parte: 'Parte IV · Repaso final', titulo: 'ITIL en una historia: la VPN de diez mil personas', tema: null,
html: `
<p class="entradilla">Un proyecto ficticio que recorre casi todo el temario. Léelo o escúchalo de un tirón y fíjate en el nombre de cada escena.</p>
<h3>1. El encargo</h3>
<p>Acabas de aprobar ITIL 4 Foundation y trabajas en operaciones. Tu responsable te llama: «Vamos a renovar el acceso remoto de una organización pública. Pasaremos de trescientas personas a diez mil en tres meses. Quiero que entres desde el principio».</p>
<p>En la primera reunión hay gente de sistemas, redes, seguridad y dirección. Alguien propone servidores nuevos y más ancho de banda. Pero Laura, la directora del proyecto, pregunta: «¿Qué quiere de verdad el cliente?».</p>
<p>«Una VPN», dices. «¿Y para qué?». «Para que la plantilla trabaje desde casa».</p>
<p>Ahí aparece el primer concepto. Un <b>servicio</b> (<i lang="en">service</i>) permite cocrear valor (<i lang="en">value co-creation</i>) al facilitar los resultados que el cliente busca, sin que tenga que gestionar ciertos costes y riesgos específicos.</p>
<p>La VPN instalada es la <b>salida</b> (<i lang="en">output</i>). Que diez mil personas trabajen con seguridad es el <b>resultado</b> (<i lang="en">outcome</i>). Puedes entregar una VPN impecable y fracasar si nadie consigue usarla.</p>
<p>También separáis los roles. El <b>cliente</b> (<i lang="en">customer</i>) define los requisitos y responde de los resultados del consumo. Los <b>usuarios</b> (<i lang="en">users</i>) utilizan el servicio. El <b>patrocinador</b> (<i lang="en">sponsor</i>) autoriza el presupuesto. Una misma persona puede tener varios roles.</p>
<h3>2. La primera prueba</h3>
<p>Dos semanas después, la VPN permite entrar en las aplicaciones, pero con quinientas conexiones simultáneas se bloquea.</p>
<p>Tenía <b>utilidad</b> (<i lang="en">utility</i>), porque hacía lo necesario. Le faltaba <b>garantía</b> (<i lang="en">warranty</i>), en este caso por capacidad. La garantía también cubre disponibilidad, continuidad y seguridad.</p>
<p>Para el examen: utilidad es «apto para el propósito» y garantía es «apto para el uso».</p>
<h3>3. Los siete principios guía</h3>
<p>Laura evita empezar de cero y se apoya en los siete principios.</p>
<ul>
<li><b>Centrarse en el valor</b> (<i lang="en">Focus on value</i>). Habláis con los usuarios y dais prioridad al acceso al comenzar la jornada.</li>
<li><b>Empezar donde se está</b> (<i lang="en">Start where you are</i>). Descubrís que los servidores sirven y que el cuello de botella está en la red.</li>
<li><b>Progresar de forma iterativa con retroalimentación</b> (<i lang="en">Progress iteratively with feedback</i>). Hacéis pilotos de cien, quinientas y dos mil personas antes de llegar a diez mil.</li>
<li><b>Colaborar y promover la visibilidad</b> (<i lang="en">Collaborate and promote visibility</i>). Operaciones, redes, seguridad y soporte comparten el estado y los bloqueos.</li>
<li><b>Pensar y trabajar de manera holística</b> (<i lang="en">Think and work holistically</i>). No basta con decir «mi servidor funciona» si falla el servicio completo.</li>
<li><b>Mantenerlo simple y práctico</b> (<i lang="en">Keep it simple and practical</i>). Quitáis aprobaciones inútiles y conserváis los controles necesarios.</li>
<li><b>Optimizar y automatizar</b> (<i lang="en">Optimize and automate</i>). Primero arregláis el flujo y después automatizáis las altas autorizadas. Automatizar un proceso malo solo multiplica sus errores.</li>
</ul>
<h3>4. Las cuatro dimensiones</h3>
<ul>
<li><b>Organizaciones y personas</b> (<i lang="en">Organizations and people</i>): formación, turnos y responsabilidades.</li>
<li><b>Información y tecnología</b> (<i lang="en">Information and technology</i>): servidores, certificados, datos, herramientas y la propia VPN.</li>
<li><b>Socios y proveedores</b> (<i lang="en">Partners and suppliers</i>): operador, fabricantes y contratos de licencias.</li>
<li><b>Flujos de valor y procesos</b> (<i lang="en">Value streams and processes</i>): cómo se solicita, autoriza, configura y soporta el acceso.</li>
</ul>
<p>También vigiláis los factores externos: políticos, económicos, sociales, tecnológicos, legales y medioambientales.</p>
<h3>5. El sistema y la cadena de valor</h3>
<p>Después de un café, Laura dibuja el <b>sistema de valor del servicio</b> (<i lang="en">service value system, SVS</i>). La demanda y las oportunidades entran y el valor sale. Dentro hay cinco componentes: los principios guía, la gobernanza (<i lang="en">governance</i>), que evalúa, dirige y supervisa, la cadena de valor, las prácticas y la mejora continua.</p>
<p>La <b>cadena de valor</b> (<i lang="en">service value chain</i>) tiene seis actividades: planificar (<i lang="en">plan</i>), mejorar (<i lang="en">improve</i>), involucrar (<i lang="en">engage</i>), diseño y transición (<i lang="en">design and transition</i>), obtener o construir (<i lang="en">obtain/build</i>) y entregar y soportar (<i lang="en">deliver and support</i>).</p>
<p>Para lanzar la VPN combináis esas actividades en un <b>flujo de valor</b> (<i lang="en">value stream</i>) concreto: entender la necesidad, diseñar, construir, probar, desplegar, dar soporte y aprender.</p>
<h3>6. El viernes negro</h3>
<p>A las ocho, una alerta avisa de que el procesador de la VPN está al noventa y cinco por ciento, aunque la gente todavía trabaja con normalidad. Es un <b>evento</b> (<i lang="en">event</i>): un cambio de estado relevante para la gestión del servicio. Lo detecta la práctica de monitorización y gestión de eventos (<i lang="en">monitoring and event management</i>).</p>
<p>A las ocho y cinco empiezan los avisos: «No conecta», «va lentísimo». Ahora hay <b>incidencias</b> (<i lang="en">incidents</i>): interrupciones no planificadas del servicio o reducciones de su calidad. No hace falta que se haya caído todo.</p>
<p>La <b>mesa de servicio</b> (<i lang="en">service desk</i>) es el punto de contacto. Registra los síntomas, informa a los usuarios y los mantiene al tanto. La prioridad se fija según el impacto y la urgencia, y se escala si hace falta.</p>
<p>Doce minutos después desviáis el tráfico a un servidor secundario y restauráis el servicio. Ese desvío es una <b>solución temporal</b> (<i lang="en">workaround</i>). Aún no sabéis la causa, pero la incidencia puede cerrarse, porque el servicio funciona de nuevo.</p>
<h3>7. La causa y el cambio</h3>
<p>El lunes investigáis por qué se repite. Un <b>problema</b> (<i lang="en">problem</i>) es la causa, o la posible causa, de una o más incidencias. Encontráis una fuga de memoria. Como está analizada pero no resuelta, tenéis un <b>error conocido</b> (<i lang="en">known error</i>).</p>
<p>Hay una actualización, pero instalarla sin evaluarla podría dejar fuera a diez mil personas. La <b>habilitación del cambio</b> (<i lang="en">change enablement</i>) asegura que se evalúan los riesgos, autoriza el cambio y gestiona el calendario.</p>
<ul>
<li>El cambio <b>estándar</b> (<i lang="en">standard change</i>) es conocido, de bajo riesgo y está preautorizado.</li>
<li>El cambio <b>normal</b> (<i lang="en">normal change</i>) se programa, se evalúa y se autoriza.</li>
<li>El cambio <b>de emergencia</b> (<i lang="en">emergency change</i>) se acelera, pero también se autoriza.</li>
</ul>
<p>Y no, no todos los cambios necesitan un comité.</p>
<p>El sábado instaláis la nueva versión en producción: eso es <b>despliegue</b> (<i lang="en">deployment</i>). El lunes activáis la función para los usuarios: eso es <b>liberación</b> (<i lang="en">release</i>). Pueden coincidir, pero no son lo mismo.</p>
<h3>8. Tres llamadas</h3>
<ul>
<li>«Soy nuevo y necesito acceso». Es una <b>solicitud de servicio</b> (<i lang="en">service request</i>).</li>
<li>«Ayer entraba y hoy no». Es una <b>incidencia</b>.</li>
<li>«Es la cuarta caída de la semana». Cada caída es una incidencia. La causa común se investiga como <b>problema</b>.</li>
</ul>
<p>Una solicitud puede tramitarse mediante un cambio estándar, pero solicitud y cambio siguen siendo conceptos distintos.</p>
<h3>9. Un servidor, dos preguntas</h3>
<p>Te preguntan cuánto cuesta un servidor, cuándo vence su contrato y cuántas licencias tiene. Es la <b>gestión de activos de TI</b> (<i lang="en">IT asset management</i>), que se ocupa del ciclo de vida, el coste y el riesgo.</p>
<p>Luego preguntan qué servicios y bases de datos dependen de él. Es la <b>gestión de configuración del servicio</b> (<i lang="en">service configuration management</i>), que mantiene información fiable sobre los elementos de configuración (<i lang="en">configuration items</i>, CI) y sus relaciones. El mismo servidor puede ser un activo y un elemento de configuración.</p>
<p>Cuando falla el operador, interviene la <b>gestión de proveedores</b> (<i lang="en">supplier management</i>), con sus contratos y su rendimiento. Para cuidar los vínculos con las partes interesadas está la <b>gestión de relaciones</b> (<i lang="en">relationship management</i>). Y para corregir permisos excesivos, la <b>gestión de la seguridad de la información</b> (<i lang="en">information security management</i>), que protege la confidencialidad, la integridad y la disponibilidad.</p>
<h3>10. La sandía</h3>
<p>Los servidores están al noventa y nueve coma noventa y nueve por ciento de disponibilidad, pero la plantilla tarda quince minutos en empezar a trabajar. Es el <b>efecto sandía</b> (<i lang="en">watermelon effect</i>): verde por fuera y rojo por dentro.</p>
<p>La <b>gestión de niveles de servicio</b> (<i lang="en">service level management</i>) fija objetivos claros, ligados a lo que importa al negocio, y los recoge en acuerdos de nivel de servicio (<i lang="en">service level agreements</i>, SLA). Ya no basta con medir máquinas. Medís también si la gente puede empezar a tiempo.</p>
<h3>11. Mejorar y volver a empezar</h3>
<p>Al final lideras una <b>mejora continua</b> (<i lang="en">continual improvement</i>) y sigues los siete pasos del modelo.</p>
<ol>
<li><b>¿Cuál es la visión?</b> Que una avería no paralice a toda la organización.</li>
<li><b>¿Dónde estamos ahora?</b> Tardáis noventa minutos en recuperar el servicio.</li>
<li><b>¿Dónde queremos estar?</b> En cuarenta y cinco minutos.</li>
<li><b>¿Cómo llegamos?</b> Con un plan, responsables y pruebas.</li>
<li><b>Actuar.</b> Ejecutáis el plan.</li>
<li><b>¿Lo hemos conseguido?</b> Medís cuarenta y ocho minutos. Habéis mejorado, pero faltan tres.</li>
<li><b>¿Cómo mantenemos el impulso?</b> Compartís lo aprendido y preparáis otra iteración.</li>
</ol>
<p>Las nuevas ideas se anotan en el <b>registro de mejora continua</b> (<i lang="en">continual improvement register, CIR</i>).</p>
<section class="resumen"><h3>Para recordar</h3><ul>
<li>El evento avisa. La incidencia se restaura. El problema explica la causa.</li>
<li>El error conocido ya está analizado. La solución temporal (<i lang="en">workaround</i>) reduce el impacto.</li>
<li>La habilitación del cambio controla el riesgo.</li>
<li>El despliegue mueve componentes. La liberación los pone a disposición de los usuarios.</li>
</ul></section>`
},
{
id: 'glosario', parte: 'Parte IV · Repaso final', titulo: 'Glosario español e inglés', tema: null,
html: `
<p class="entradilla">Úsalo si consultas material en inglés o si el examen emplea otra traducción. Las variantes son traducciones habituales, no una lista oficial.</p>
<table><thead><tr><th>En esta guía</th><th>En inglés</th><th>Variantes que puedes encontrar</th></tr></thead><tbody>
<tr><td>Activo de TI</td><td lang="en">IT asset</td><td></td></tr>
<tr><td>Acuerdo de nivel de servicio</td><td lang="en">Service level agreement (SLA)</td><td></td></tr>
<tr><td>Autoridad de cambio</td><td lang="en">Change authority</td><td>Autoridad de cambios</td></tr>
<tr><td>Cadena de valor del servicio</td><td lang="en">Service value chain</td><td></td></tr>
<tr><td>Calendario de cambios</td><td lang="en">Change schedule</td><td>Programación de cambios</td></tr>
<tr><td>Cambio de emergencia</td><td lang="en">Emergency change</td><td></td></tr>
<tr><td>Cambio estándar</td><td lang="en">Standard change</td><td></td></tr>
<tr><td>Cambio normal</td><td lang="en">Normal change</td><td></td></tr>
<tr><td>Centrarse en el valor</td><td lang="en">Focus on value</td><td>Enfocarse en el valor</td></tr>
<tr><td>Cliente</td><td lang="en">Customer</td><td></td></tr>
<tr><td>Cocreación de valor</td><td lang="en">Value co-creation</td><td>Creación conjunta de valor</td></tr>
<tr><td>Colaborar y promover la visibilidad</td><td lang="en">Collaborate and promote visibility</td><td></td></tr>
<tr><td>Consumo del servicio</td><td lang="en">Service consumption</td><td></td></tr>
<tr><td>Despliegue</td><td lang="en">Deployment</td><td>Implementación</td></tr>
<tr><td>Diseño y transición</td><td lang="en">Design and transition</td><td>Diseñar y hacer la transición</td></tr>
<tr><td>Efecto sandía</td><td lang="en">Watermelon effect</td><td></td></tr>
<tr><td>Elemento de configuración</td><td lang="en">Configuration item (CI)</td><td>Ítem de configuración</td></tr>
<tr><td>Empezar donde se está</td><td lang="en">Start where you are</td><td>Empezar por donde está</td></tr>
<tr><td>Entregar y soportar</td><td lang="en">Deliver and support</td><td>Entrega y soporte</td></tr>
<tr><td>Error conocido</td><td lang="en">Known error</td><td></td></tr>
<tr><td>Evento</td><td lang="en">Event</td><td></td></tr>
<tr><td>Flujo de valor</td><td lang="en">Value stream</td><td>Corriente de valor</td></tr>
<tr><td>Garantía</td><td lang="en">Warranty</td><td></td></tr>
<tr><td>Gestión de activos de TI</td><td lang="en">IT asset management</td><td></td></tr>
<tr><td>Gestión de configuración del servicio</td><td lang="en">Service configuration management</td><td></td></tr>
<tr><td>Gestión de despliegues</td><td lang="en">Deployment management</td><td>Gestión de la implementación</td></tr>
<tr><td>Gestión de incidencias</td><td lang="en">Incident management</td><td>Gestión de incidentes</td></tr>
<tr><td>Gestión de la seguridad de la información</td><td lang="en">Information security management</td><td></td></tr>
<tr><td>Gestión de niveles de servicio</td><td lang="en">Service level management</td><td></td></tr>
<tr><td>Gestión de problemas</td><td lang="en">Problem management</td><td></td></tr>
<tr><td>Gestión de proveedores</td><td lang="en">Supplier management</td><td></td></tr>
<tr><td>Gestión de relaciones</td><td lang="en">Relationship management</td><td></td></tr>
<tr><td>Gestión de solicitudes de servicio</td><td lang="en">Service request management</td><td>Gestión de peticiones de servicio</td></tr>
<tr><td>Gestión de versiones o liberaciones</td><td lang="en">Release management</td><td>Gestión de entregas</td></tr>
<tr><td>Gobernanza</td><td lang="en">Governance</td><td>Gobierno</td></tr>
<tr><td>Habilitación del cambio</td><td lang="en">Change enablement</td><td>Control de cambios, gestión de cambios</td></tr>
<tr><td>Incidencia</td><td lang="en">Incident</td><td>Incidente</td></tr>
<tr><td>Involucrar</td><td lang="en">Engage</td><td>Interactuar, implicar</td></tr>
<tr><td>Liberación</td><td lang="en">Release</td><td>Versión, entrega</td></tr>
<tr><td>Mantenerlo simple y práctico</td><td lang="en">Keep it simple and practical</td><td>Mantenerlo sencillo y práctico</td></tr>
<tr><td>Mejora continua</td><td lang="en">Continual improvement</td><td></td></tr>
<tr><td>Mesa de servicio</td><td lang="en">Service desk</td><td>Centro de servicio al usuario</td></tr>
<tr><td>Monitorización y gestión de eventos</td><td lang="en">Monitoring and event management</td><td>Supervisión y gestión de eventos</td></tr>
<tr><td>Obtener o construir</td><td lang="en">Obtain/build</td><td>Obtener/construir</td></tr>
<tr><td>Oferta de servicio</td><td lang="en">Service offering</td><td></td></tr>
<tr><td>Optimizar y automatizar</td><td lang="en">Optimize and automate</td><td></td></tr>
<tr><td>Parte interesada</td><td lang="en">Stakeholder</td><td>Interesado</td></tr>
<tr><td>Patrocinador</td><td lang="en">Sponsor</td><td></td></tr>
<tr><td>Pensar y trabajar de manera holística</td><td lang="en">Think and work holistically</td><td></td></tr>
<tr><td>Problema</td><td lang="en">Problem</td><td></td></tr>
<tr><td>Progresar de forma iterativa con retroalimentación</td><td lang="en">Progress iteratively with feedback</td><td></td></tr>
<tr><td>Provisión del servicio</td><td lang="en">Service provision</td><td>Prestación del servicio</td></tr>
<tr><td>Registro de mejora continua</td><td lang="en">Continual improvement register (CIR)</td><td></td></tr>
<tr><td>Resultado</td><td lang="en">Outcome</td><td></td></tr>
<tr><td>Salida</td><td lang="en">Output</td><td>Producto, entregable</td></tr>
<tr><td>Servicio</td><td lang="en">Service</td><td></td></tr>
<tr><td>Sistema de valor del servicio</td><td lang="en">Service value system (SVS)</td><td></td></tr>
<tr><td>Solicitud de servicio</td><td lang="en">Service request</td><td>Petición de servicio</td></tr>
<tr><td>Solución temporal</td><td lang="en">Workaround</td><td>Solución provisional</td></tr>
<tr><td>Trabajo en enjambre</td><td lang="en">Swarming</td><td></td></tr>
<tr><td>Usuario</td><td lang="en">User</td><td></td></tr>
<tr><td>Utilidad</td><td lang="en">Utility</td><td></td></tr>
</tbody></table>`
},
{
id: 'version5', parte: 'Parte IV · Repaso final', titulo: 'ITIL 4 y la nueva versión 5', tema: null,
html: `
<p class="entradilla">En 2026 PeopleCert lanzó ITIL Foundation (Version 5). Comprueba a qué examen te has inscrito antes de seguir estudiando.</p>
<h3>¿Sigue valiendo ITIL 4?</h3>
<p>Sí. Las dos versiones conviven. Según las preguntas frecuentes de PeopleCert, el plan actual es retirar los módulos de ITIL 4 el <b>31 de diciembre de 2027</b>. Es un plan y puede cambiar, así que confirma la fecha y la validez de tu cupón en su web.</p>
<h3>¿Tendré que volver a examinarme?</h3>
<p>PeopleCert indica que quien tenga ITIL 4 Foundation no necesita repetir el nivel Foundation para seguir con los módulos superiores de la versión 5. También hay un examen puente para quien quiera actualizarse.</p>
<h3>Qué cambia en el examen</h3>
<table><thead><tr><th></th><th>ITIL 4</th><th>Version 5</th></tr></thead><tbody>
<tr><td><b>Formato</b></td><td>40 preguntas, 60 minutos, 65 %</td><td>40 preguntas, 60 minutos, 65 %</td></tr>
<tr><td><b>Enfoque</b></td><td>Gestión de servicios</td><td>Gestión de productos y servicios digitales</td></tr>
<tr><td><b>Temas añadidos</b></td><td></td><td>Ciclo de vida del producto y del servicio, y mapeo y gestión de flujos de valor</td></tr>
<tr><td><b>Temas comunes</b></td><td colspan="2">Cocreación de valor, dimensiones, sistema de valor, principios guía, prácticas y mejora continua</td></tr>
</tbody></table>
<aside class="ojo"><b>Importante</b><p>Esta web prepara <b>ITIL 4 Foundation</b>. Si tu reserva dice «Version 5», gran parte de los conceptos te servirán, pero necesitas el temario de esa versión.</p></aside>
<p>Información consultada en diciembre de 2026: <a href="https://www.peoplecert.org/help-and-support/faq-itil" target="_blank" rel="noopener">preguntas frecuentes de PeopleCert sobre ITIL</a>.</p>`
},
{
id: 'plan', parte: 'Parte IV · Repaso final', titulo: 'Plan de 14 días', tema: null,
html: `
<p class="entradilla">Está pensado para dos horas al día: 20 minutos de recordar sin mirar, 50 de estudio, 35 de preguntas y 15 de anotar errores.</p>
<table><thead><tr><th>Día</th><th>Estudia</th><th>Objetivo comprobable</th></tr></thead><tbody>
<tr><td>1</td><td>El examen. Servicio, valor, utilidad y garantía</td><td>Definir servicio con sus tres piezas</td></tr>
<tr><td>2</td><td>Partes interesadas y relaciones</td><td>Dar un ejemplo propio de cada rol y de cada tipo de oferta. Bloque 1 de Entrenar</td></tr>
<tr><td>3</td><td>Siete principios guía</td><td>Escribir los siete de memoria con un ejemplo. Bloque 2</td></tr>
<tr><td>4</td><td>Dimensiones, sistema y cadena de valor</td><td>Dibujar el sistema y las seis actividades. Bloques 3, 4 y 5</td></tr>
<tr><td>5</td><td>Ocho prácticas y términos</td><td>Decir cada propósito en una frase. Bloque 6</td></tr>
<tr><td>6</td><td>Incidencias y problemas</td><td>Reconstruir la caída de la VPN sin mirar</td></tr>
<tr><td>7</td><td>Cambios y solicitudes</td><td>Rellenar de memoria la tabla de tipos de cambio</td></tr>
<tr><td>8</td><td>Mesa, mejora continua y niveles</td><td>Los siete pasos en orden y un SLA bien escrito. Bloque 7</td></tr>
<tr><td>9</td><td><b>Examen completo 1</b></td><td>Corregir leyendo todas las explicaciones, también las de los aciertos por descarte</td></tr>
<tr><td>10</td><td>Capítulos de los bloques fallados</td><td>Vaciar la lista de errores</td></tr>
<tr><td>11</td><td><b>Examen completo 2</b></td><td>Al menos 30 aciertos</td></tr>
<tr><td>12</td><td>Parejas que se confunden y casos prácticos</td><td>Explicar cada diferencia en voz alta</td></tr>
<tr><td>13</td><td><b>Examen completo 3</b></td><td>Al menos 32 aciertos en menos de 50 minutos</td></tr>
<tr><td>14</td><td>Repaso ligero de resúmenes y errores</td><td>Comprobar documento de identidad, equipo y conexión. Descansar</td></tr>
</tbody></table>
<aside class="nota"><b>¿Cuándo estoy preparado?</b><p>Como referencia propia de esta web, busca dos exámenes seguidos con 30 aciertos o más. Deja margen sobre los 26 necesarios por los nervios y los matices de traducción.</p></aside>
<h3>Si solo tienes una semana</h3>
<p>Junta los días 1 y 2, el 3 y el 4, el 5 y el 6, y el 7 y el 8. Reserva los tres últimos días para los exámenes completos y el repaso de errores.</p>`
});
