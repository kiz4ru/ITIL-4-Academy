'use strict';
// Parte I. Cada capítulo: id (enlace), parte, titulo, tema (bloque del examen o null) y html.
window.GUIA = window.GUIA || [];
window.GUIA.push(
{
id: 'examen', parte: 'Antes de empezar', titulo: 'El examen y cómo usar esta guía', tema: null,
html: `
<p class="entradilla">Este libro cubre el temario completo de ITIL 4 Foundation en español. Sigue el orden del programa oficial de PeopleCert, versión 4.2.0 de marzo de 2025.</p>
<h3>Formato del examen</h3>
<table><tbody>
<tr><th scope="row">Preguntas</th><td>40, con cuatro opciones y una sola correcta</td></tr>
<tr><th scope="row">Tiempo</th><td>60 minutos. Puede haber un 25 % adicional (75 minutos en total) si te examinas en un idioma que no es el tuyo ni el de tu trabajo</td></tr>
<tr><th scope="row">Aprobado</th><td>26 aciertos (65 %)</td></tr>
<tr><th scope="row">Penalización</th><td>Ninguna. Contesta siempre, aunque dudes</td></tr>
<tr><th scope="row">Material</th><td>A libro cerrado, sin apuntes</td></tr>
<tr><th scope="row">Nivel</th><td>9 preguntas de recordar (nivel 1 de Bloom) y 31 de comprender (nivel 2)</td></tr>
</tbody></table>
<h3>Los cuatro tipos de pregunta</h3>
<ul>
<li><b>Estándar.</b> Un enunciado y cuatro opciones.</li>
<li><b>Palabra omitida.</b> Una frase con un hueco [?] que hay que completar.</li>
<li><b>Lista.</b> Cuatro afirmaciones numeradas, de las que dos son correctas. Las opciones son parejas, como «1 y 3». Nunca se formula en negativo.</li>
<li><b>Negativa.</b> Pregunta qué NO es cierto. Es excepcional.</li>
</ul>
<h3>El temario oficial, en español</h3>
<table><thead><tr><th>Resultado de aprendizaje</th><th>Qué se evalúa</th><th>Puntos</th></tr></thead><tbody>
<tr><td>1. Conceptos clave de la gestión de servicios</td><td>Definiciones de servicio, utilidad, garantía, cliente, usuario, patrocinador y gestión de servicios. Creación de valor: coste, valor, organización, resultado, salida y riesgo. Relaciones: oferta, provisión, consumo y gestión de la relación</td><td>5</td></tr>
<tr><td>2. Principios guía</td><td>Naturaleza, uso e interacción de los principios, y aplicación de cada uno de los siete</td><td>6</td></tr>
<tr><td>3. Cuatro dimensiones</td><td>Organizaciones y personas, información y tecnología, socios y proveedores, flujos de valor y procesos</td><td>2</td></tr>
<tr><td>4. Sistema de valor del servicio</td><td>Propósito y componentes</td><td>1</td></tr>
<tr><td>5. Cadena de valor del servicio</td><td>Cómo se interconecta y apoya a los flujos de valor (1 punto). Propósito de las seis actividades (1 punto)</td><td>2</td></tr>
<tr><td>6. Propósito y términos de 15 prácticas</td><td>Propósito de las 15 prácticas (5 puntos). Definiciones de activo de TI, evento, elemento de configuración, cambio, incidencia, problema y error conocido (2 puntos)</td><td>7</td></tr>
<tr><td>7. Siete prácticas en detalle</td><td>Mejora continua y su modelo, habilitación del cambio, incidencias, problemas, solicitudes de servicio, mesa de servicio y niveles de servicio</td><td>17</td></tr>
</tbody></table>
<aside class="ojo"><b>Dónde está la nota</b><p>Las prácticas suman 24 de los 40 puntos. Si vas justo de tiempo, asegura primero los capítulos 9 a 16 y los principios guía.</p></aside>
<h3>Cómo estudiar con este libro</h3>
<ol>
<li>Lee un capítulo y cierra la guía. Explica en voz alta las definiciones destacadas.</li>
<li>Abre las preguntas de «Comprueba que lo sabes» sin mirar atrás.</li>
<li>Pulsa «Practicar el bloque» al final del capítulo.</li>
<li>Reserva los tres exámenes completos para los días 9, 11 y 13 del plan. Si los haces antes, pierden valor como medida.</li>
</ol>
<aside class="nota"><b>Sobre la redacción</b><p>Las definiciones están redactadas con palabras propias y conservan los matices que se preguntan. El libro oficial está protegido por derechos de autor y no se reproduce aquí. La traducción del examen puede usar otros nombres para algunos términos: el glosario recoge las variantes.</p></aside>`
},
{
id: 'valor', parte: 'Parte I · Conceptos clave', titulo: 'Servicio, valor, utilidad y garantía', tema: 0,
html: `
<p class="entradilla">Todo ITIL 4 gira en torno a una idea: el valor no se entrega ya hecho, se crea en colaboración.</p>
<h3>Gestión de servicios</h3>
<aside class="definicion"><b>Gestión de servicios</b><p>Conjunto de capacidades organizativas especializadas que permiten aportar valor a los clientes en forma de servicios.</p></aside>
<p>Para desarrollar esas capacidades hay que entender tres cosas: en qué consiste el valor, quiénes intervienen y cómo los servicios hacen posible ese valor.</p>
<h3>Valor</h3>
<aside class="definicion"><b>Valor</b><p>Beneficios, utilidad e importancia que alguien percibe en algo.</p></aside>
<p>La palabra importante es <b>percibe</b>. El valor es subjetivo: un mismo informe puede ser imprescindible para dirección e irrelevante para soporte. Antes se pensaba que el proveedor producía el valor y el cliente lo recibía. ITIL 4 habla de <b>cocreación</b>: proveedor, consumidor y otras partes interesadas lo generan juntos.</p>
<h3>Producto y servicio</h3>
<aside class="definicion"><b>Servicio</b><p>Medio para hacer posible la cocreación de valor. Facilita los resultados que el cliente quiere conseguir, sin que este tenga que gestionar determinados costes y riesgos.</p></aside>
<aside class="definicion"><b>Producto</b><p>Configuración de recursos de una organización, diseñada para ofrecer valor a un consumidor.</p></aside>
<p>Los servicios se apoyan en productos. El consumidor suele ver solo una parte del producto. Por ejemplo, en una tienda en línea ve la página de compra, pero no las bases de datos ni al equipo que la mantiene.</p>
<aside class="ojo"><b>En el examen</b><p>La definición de servicio tiene tres piezas: cocreación de valor, resultados que quiere el cliente y ausencia de gestión de costes y riesgos <b>específicos</b>. Descarta las opciones que digan que el servicio elimina todos los costes o todos los riesgos.</p></aside>
<h3>Salida y resultado</h3>
<table><thead><tr><th>Concepto</th><th>Qué es</th><th>Ejemplo: copias de seguridad</th></tr></thead><tbody>
<tr><td><b>Salida</b></td><td>Entregable tangible o intangible de una actividad</td><td>El archivo de copia y su informe</td></tr>
<tr><td><b>Resultado</b></td><td>Lo que consigue una parte interesada gracias a una o varias salidas</td><td>El negocio vuelve a facturar tras una avería</td></tr>
</tbody></table>
<p>El proveedor produce salidas para ayudar a que el consumidor logre resultados. Una copia que no se puede restaurar es una salida, pero no lleva al resultado.</p>
<h3>Costes</h3>
<aside class="definicion"><b>Coste</b><p>Cantidad de dinero que se gasta en una actividad o un recurso concretos.</p></aside>
<p>Desde el punto de vista del consumidor hay dos tipos:</p>
<ul>
<li><b>Costes que el servicio elimina.</b> Personal, servidores o licencias que ya no tiene que mantener.</li>
<li><b>Costes que el servicio impone.</b> La cuota, la formación, la conexión de red o el tiempo de gestión.</li>
</ul>
<h3>Riesgos</h3>
<aside class="definicion"><b>Riesgo</b><p>Posible suceso que podría causar daños o pérdidas, o dificultar el logro de los objetivos. También puede entenderse como incertidumbre sobre el resultado.</p></aside>
<p>También aquí hay riesgos eliminados (que falle tu propio servidor) y riesgos impuestos (que el proveedor cierre o sufra una brecha). El proveedor gestiona riesgos concretos en nombre del consumidor, y este ayuda a reducirlos de tres maneras:</p>
<ul>
<li>Participa en la definición de los requisitos y de los resultados esperados.</li>
<li>Comunica con claridad sus restricciones y sus factores críticos de éxito.</li>
<li>Da al proveedor el acceso que necesita a sus recursos.</li>
</ul>
<aside class="ojo"><b>El balance del valor</b><p>Un servicio aporta valor cuando sus efectos positivos superan a los negativos. Suma los resultados facilitados y los costes y riesgos eliminados. Resta los resultados perjudicados y los costes y riesgos impuestos.</p></aside>
<h3>Utilidad y garantía</h3>
<table><thead><tr><th></th><th>Utilidad</th><th>Garantía</th></tr></thead><tbody>
<tr><td><b>Pregunta</b></td><td>¿Qué hace el servicio?</td><td>¿Cómo funciona el servicio?</td></tr>
<tr><td><b>Definición</b></td><td>Funcionalidad que ofrece un producto o servicio para cubrir una necesidad concreta</td><td>Seguridad de que un producto o servicio cumplirá los requisitos acordados</td></tr>
<tr><td><b>Fórmula</b></td><td>Apto para el <b>propósito</b></td><td>Apto para el <b>uso</b></td></tr>
<tr><td><b>Condición</b></td><td>Mejora el desempeño del consumidor o elimina una restricción</td><td>Ofrece niveles adecuados de disponibilidad, capacidad, seguridad y continuidad</td></tr>
</tbody></table>
<p>Hacen falta <b>las dos</b>. Una aplicación que calcula bien las nóminas pero está caída el día de pago tiene utilidad y carece de garantía. Otra muy rápida que no calcula el impuesto necesario tiene garantía, pero no utilidad.</p>
<details><summary>Comprueba que lo sabes: ¿una app que admite 10 usuarios cuando se acordaron 100 falla en utilidad o en garantía?</summary><p>En garantía. La función existe, pero la capacidad no cumple lo acordado.</p></details>
<details><summary>Comprueba que lo sabes: ¿quién decide si un servicio aporta valor?</summary><p>Quien lo percibe. Depende del punto de vista de cada parte interesada, no solo del proveedor.</p></details>
<section class="resumen"><h3>Para recordar</h3><ul>
<li>El valor se percibe y se cocrea.</li>
<li>La salida es lo que se entrega. El resultado es lo que se consigue.</li>
<li>Utilidad es apto para el propósito. Garantía es apto para el uso.</li>
<li>Un servicio quita costes y riesgos específicos, y a la vez puede introducir otros.</li>
</ul></section>`
},
{
id: 'roles', parte: 'Parte I · Conceptos clave', titulo: 'Partes interesadas y relaciones de servicio', tema: 0,
html: `
<p class="entradilla">Quién decide, quién usa, quién paga y cómo cooperan proveedor y consumidor.</p>
<h3>Organización</h3>
<aside class="definicion"><b>Organización</b><p>Persona o grupo de personas con funciones propias, y con las responsabilidades, la autoridad y las relaciones necesarias para lograr sus objetivos.</p></aside>
<p>Puede ser una sola persona, un equipo, una empresa o una red de empresas. Una misma organización puede ser proveedora en una relación y consumidora en otra. El proveedor puede ser externo o formar parte de la misma empresa que el consumidor.</p>
<h3>Los tres roles del consumidor</h3>
<table><thead><tr><th>Rol</th><th>Qué hace</th><th>Pista en el enunciado</th></tr></thead><tbody>
<tr><td><b>Cliente</b></td><td>Define los requisitos de un servicio y asume la responsabilidad de los resultados de su consumo</td><td>«requisitos», «resultados»</td></tr>
<tr><td><b>Usuario</b></td><td>Utiliza los servicios</td><td>«utiliza», «en su trabajo diario»</td></tr>
<tr><td><b>Patrocinador</b></td><td>Autoriza el presupuesto para consumir el servicio</td><td>«presupuesto», «aprueba el gasto»</td></tr>
</tbody></table>
<p><b>Ejemplo.</b> Una empresa contrata telefonía móvil. La responsable de comunicaciones define qué cobertura y tarifas hacen falta: es la cliente. El director financiero aprueba el gasto: es el patrocinador. El equipo comercial llama con los móviles: son usuarios. Si una persona contrata un móvil para sí misma, reúne los tres roles.</p>
<p>Distinguir los roles importa porque cada uno puede tener expectativas distintas, incluso opuestas, sobre lo que es valioso.</p>
<h3>Otras partes interesadas</h3>
<p>El valor también afecta a accionistas, empleados, socios, proveedores, reguladores y la sociedad. Un servicio puede aportar al personal experiencia y desarrollo profesional, o a una organización benéfica, donaciones.</p>
<h3>Oferta de servicio</h3>
<aside class="definicion"><b>Oferta de servicio</b><p>Descripción formal de uno o varios servicios, pensada para las necesidades de un grupo de consumidores. Puede incluir bienes, acceso a recursos y acciones de servicio.</p></aside>
<table><thead><tr><th>Componente</th><th>Qué ocurre</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Bienes</b></td><td>La propiedad pasa al consumidor, que se hace responsable de su uso futuro</td><td>Un teléfono vendido con el contrato</td></tr>
<tr><td><b>Acceso a recursos</b></td><td>La propiedad sigue siendo del proveedor. El acceso se concede en condiciones y plazos acordados</td><td>Uso de la red móvil o de almacenamiento en la nube</td></tr>
<tr><td><b>Acciones de servicio</b></td><td>Las realiza el proveedor para cubrir una necesidad</td><td>Atención al usuario, instalación o reparación</td></tr>
</tbody></table>
<p>Con los mismos productos se pueden crear ofertas distintas. Por ejemplo, un programa puede ofrecerse gratis con funciones limitadas o de pago con soporte.</p>
<h3>Relación de servicio</h3>
<p>Es la cooperación entre un proveedor y un consumidor. Reúne tres tipos de actividad:</p>
<table><thead><tr><th>Actividad</th><th>Quién</th><th>Qué incluye</th></tr></thead><tbody>
<tr><td><b>Provisión del servicio</b></td><td>Proveedor</td><td>Gestionar los recursos configurados para prestar el servicio, dar acceso a los usuarios, realizar las acciones acordadas, gestionar los niveles y mejorar. También puede suministrar bienes</td></tr>
<tr><td><b>Consumo del servicio</b></td><td>Consumidor</td><td>Gestionar los recursos propios necesarios para usar el servicio, utilizar los del proveedor y solicitar acciones. También puede recibir bienes</td></tr>
<tr><td><b>Gestión de la relación de servicio</b></td><td>Ambos</td><td>Actividades conjuntas para asegurar una cocreación continua de valor, a partir de las ofertas acordadas y disponibles</td></tr>
</tbody></table>
<p>Las relaciones se encadenan. Cuando una empresa consume un servicio, obtiene recursos nuevos o modifica los que tiene, y con ellos puede prestar sus propios servicios. Así, una empresa de comercio electrónico es consumidora de un proveedor de nube y proveedora de sus compradores.</p>
<aside class="ojo"><b>En el examen</b><p>Si la actividad la realizan las dos partes <b>conjuntamente</b>, es gestión de la relación. Si el enunciado habla de los recursos <b>del consumidor</b>, es consumo. Si habla de los recursos <b>del proveedor</b>, es provisión.</p></aside>
<details><summary>Comprueba que lo sabes: una operadora presta un rúter que sigue siendo suyo. ¿Es un bien o acceso a un recurso?</summary><p>Acceso a un recurso. No se transfiere la propiedad.</p></details>
<section class="resumen"><h3>Para recordar</h3><ul>
<li>Cliente: requisitos y resultados. Usuario: utiliza. Patrocinador: presupuesto.</li>
<li>Una persona puede tener varios roles.</li>
<li>Oferta = bienes + acceso a recursos + acciones de servicio, en cualquier combinación.</li>
<li>Relación = provisión + consumo + gestión conjunta.</li>
</ul></section>`
});
