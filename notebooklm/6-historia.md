# 19. ITIL en una historia: la VPN de diez mil personas

Un proyecto ficticio que recorre casi todo el temario. Léelo o escúchalo de un tirón y fíjate en el nombre de cada escena.

## 1. El encargo

Acabas de aprobar ITIL 4 Foundation y trabajas en operaciones. Tu responsable te llama: «Vamos a renovar el acceso remoto de una organización pública. Pasaremos de trescientas personas a diez mil en tres meses. Quiero que entres desde el principio».

En la primera reunión hay gente de sistemas, redes, seguridad y dirección. Alguien propone servidores nuevos y más ancho de banda. Pero Laura, la directora del proyecto, pregunta: «¿Qué quiere de verdad el cliente?».

«Una VPN», dices. «¿Y para qué?». «Para que la plantilla trabaje desde casa».

Ahí aparece el primer concepto. Un servicio (service) permite cocrear valor (value co-creation) al facilitar los resultados que el cliente busca, sin que tenga que gestionar ciertos costes y riesgos específicos.

La VPN instalada es la salida (output). Que diez mil personas trabajen con seguridad es el resultado (outcome). Puedes entregar una VPN impecable y fracasar si nadie consigue usarla.

También separáis los roles. El cliente (customer) define los requisitos y responde de los resultados del consumo. Los usuarios (users) utilizan el servicio. El patrocinador (sponsor) autoriza el presupuesto. Una misma persona puede tener varios roles.

## 2. La primera prueba

Dos semanas después, la VPN permite entrar en las aplicaciones, pero con quinientas conexiones simultáneas se bloquea.

Tenía utilidad (utility), porque hacía lo necesario. Le faltaba garantía (warranty), en este caso por capacidad. La garantía también cubre disponibilidad, continuidad y seguridad.

Para el examen: utilidad es «apto para el propósito» y garantía es «apto para el uso».

## 3. Los siete principios guía

Laura evita empezar de cero y se apoya en los siete principios.

- Centrarse en el valor (Focus on value). Habláis con los usuarios y dais prioridad al acceso al comenzar la jornada.

- Empezar donde se está (Start where you are). Descubrís que los servidores sirven y que el cuello de botella está en la red.

- Progresar de forma iterativa con retroalimentación (Progress iteratively with feedback). Hacéis pilotos de cien, quinientas y dos mil personas antes de llegar a diez mil.

- Colaborar y promover la visibilidad (Collaborate and promote visibility). Operaciones, redes, seguridad y soporte comparten el estado y los bloqueos.

- Pensar y trabajar de manera holística (Think and work holistically). No basta con decir «mi servidor funciona» si falla el servicio completo.

- Mantenerlo simple y práctico (Keep it simple and practical). Quitáis aprobaciones inútiles y conserváis los controles necesarios.

- Optimizar y automatizar (Optimize and automate). Primero arregláis el flujo y después automatizáis las altas autorizadas. Automatizar un proceso malo solo multiplica sus errores.

## 4. Las cuatro dimensiones

- Organizaciones y personas (Organizations and people): formación, turnos y responsabilidades.

- Información y tecnología (Information and technology): servidores, certificados, datos, herramientas y la propia VPN.

- Socios y proveedores (Partners and suppliers): operador, fabricantes y contratos de licencias.

- Flujos de valor y procesos (Value streams and processes): cómo se solicita, autoriza, configura y soporta el acceso.

También vigiláis los factores externos: políticos, económicos, sociales, tecnológicos, legales y medioambientales.

## 5. El sistema y la cadena de valor

Después de un café, Laura dibuja el sistema de valor del servicio (service value system, SVS). La demanda y las oportunidades entran y el valor sale. Dentro hay cinco componentes: los principios guía, la gobernanza (governance), que evalúa, dirige y supervisa, la cadena de valor, las prácticas y la mejora continua.

La cadena de valor (service value chain) tiene seis actividades: planificar (plan), mejorar (improve), involucrar (engage), diseño y transición (design and transition), obtener o construir (obtain/build) y entregar y soportar (deliver and support).

Para lanzar la VPN combináis esas actividades en un flujo de valor (value stream) concreto: entender la necesidad, diseñar, construir, probar, desplegar, dar soporte y aprender.

## 6. El viernes negro

A las ocho, una alerta avisa de que el procesador de la VPN está al noventa y cinco por ciento, aunque la gente todavía trabaja con normalidad. Es un evento (event): un cambio de estado relevante para la gestión del servicio. Lo detecta la práctica de monitorización y gestión de eventos (monitoring and event management).

A las ocho y cinco empiezan los avisos: «No conecta», «va lentísimo». Ahora hay incidencias (incidents): interrupciones no planificadas del servicio o reducciones de su calidad. No hace falta que se haya caído todo.

La mesa de servicio (service desk) es el punto de contacto. Registra los síntomas, informa a los usuarios y los mantiene al tanto. La prioridad se fija según el impacto y la urgencia, y se escala si hace falta.

Doce minutos después desviáis el tráfico a un servidor secundario y restauráis el servicio. Ese desvío es una solución temporal (workaround). Aún no sabéis la causa, pero la incidencia puede cerrarse, porque el servicio funciona de nuevo.

## 7. La causa y el cambio

El lunes investigáis por qué se repite. Un problema (problem) es la causa, o la posible causa, de una o más incidencias. Encontráis una fuga de memoria. Como está analizada pero no resuelta, tenéis un error conocido (known error).

Hay una actualización, pero instalarla sin evaluarla podría dejar fuera a diez mil personas. La habilitación del cambio (change enablement) asegura que se evalúan los riesgos, autoriza el cambio y gestiona el calendario.

- El cambio estándar (standard change) es conocido, de bajo riesgo y está preautorizado.

- El cambio normal (normal change) se programa, se evalúa y se autoriza.

- El cambio de emergencia (emergency change) se acelera, pero también se autoriza.

Y no, no todos los cambios necesitan un comité.

El sábado instaláis la nueva versión en producción: eso es despliegue (deployment). El lunes activáis la función para los usuarios: eso es liberación (release). Pueden coincidir, pero no son lo mismo.

## 8. Tres llamadas

- «Soy nuevo y necesito acceso». Es una solicitud de servicio (service request).

- «Ayer entraba y hoy no». Es una incidencia.

- «Es la cuarta caída de la semana». Cada caída es una incidencia. La causa común se investiga como problema.

Una solicitud puede tramitarse mediante un cambio estándar, pero solicitud y cambio siguen siendo conceptos distintos.

## 9. Un servidor, dos preguntas

Te preguntan cuánto cuesta un servidor, cuándo vence su contrato y cuántas licencias tiene. Es la gestión de activos de TI (IT asset management), que se ocupa del ciclo de vida, el coste y el riesgo.

Luego preguntan qué servicios y bases de datos dependen de él. Es la gestión de configuración del servicio (service configuration management), que mantiene información fiable sobre los elementos de configuración (configuration items, CI) y sus relaciones. El mismo servidor puede ser un activo y un elemento de configuración.

Cuando falla el operador, interviene la gestión de proveedores (supplier management), con sus contratos y su rendimiento. Para cuidar los vínculos con las partes interesadas está la gestión de relaciones (relationship management). Y para corregir permisos excesivos, la gestión de la seguridad de la información (information security management), que protege la confidencialidad, la integridad y la disponibilidad.

## 10. La sandía

Los servidores están al noventa y nueve coma noventa y nueve por ciento de disponibilidad, pero la plantilla tarda quince minutos en empezar a trabajar. Es el efecto sandía (watermelon effect): verde por fuera y rojo por dentro.

La gestión de niveles de servicio (service level management) fija objetivos claros, ligados a lo que importa al negocio, y los recoge en acuerdos de nivel de servicio (service level agreements, SLA). Ya no basta con medir máquinas. Medís también si la gente puede empezar a tiempo.

## 11. Mejorar y volver a empezar

Al final lideras una mejora continua (continual improvement) y sigues los siete pasos del modelo.

- ¿Cuál es la visión? Que una avería no paralice a toda la organización.

- ¿Dónde estamos ahora? Tardáis noventa minutos en recuperar el servicio.

- ¿Dónde queremos estar? En cuarenta y cinco minutos.

- ¿Cómo llegamos? Con un plan, responsables y pruebas.

- Actuar. Ejecutáis el plan.

- ¿Lo hemos conseguido? Medís cuarenta y ocho minutos. Habéis mejorado, pero faltan tres.

- ¿Cómo mantenemos el impulso? Compartís lo aprendido y preparáis otra iteración.

Las nuevas ideas se anotan en el registro de mejora continua (continual improvement register, CIR).

## Para recordar

- El evento avisa. La incidencia se restaura. El problema explica la causa.

- El error conocido ya está analizado. La solución temporal (workaround) reduce el impacto.

- La habilitación del cambio controla el riesgo.

- El despliegue mueve componentes. La liberación los pone a disposición de los usuarios.
