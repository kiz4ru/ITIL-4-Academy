'use strict';
// Historia del mapa mental. Cada escena presenta un término después de mostrar lo que sucede.
window.MAPA_ESCENAS = [
  {
    hora: '08:55',
    titulo: '¿Para qué quieren wifi?',
    texto: 'Ane tiene que entregar sus deberes antes de las diez. El colegio le da acceso a internet.',
    termino: 'Servicio',
    definicion: 'El wifi es el servicio. Entregar los deberes a tiempo es el resultado que busca Ane.'
  },
  {
    hora: '09:00',
    titulo: '¿Qué avisa el ordenador?',
    texto: 'La pantalla del técnico dice que la antena está muy ocupada. Ane aún puede navegar.',
    termino: 'Evento',
    definicion: 'Algo importante ha cambiado. Puede ser solo un aviso.'
  },
  {
    hora: '09:05',
    titulo: '¿Qué ha dejado de funcionar?',
    texto: 'Ahora la página tarda tanto que nadie puede enviar los deberes.',
    termino: 'Incidencia',
    definicion: 'El servicio falla o funciona peor. La prioridad es que vuelva a funcionar.'
  },
  {
    hora: '09:07',
    titulo: '¿A quién piden ayuda?',
    texto: 'La profesora llama a soporte. Una persona anota lo que pasa, avisa al técnico y mantiene informada a la clase.',
    termino: 'Mesa de servicio',
    definicion: 'Es el punto de contacto entre los usuarios y quienes prestan el servicio.'
  },
  {
    hora: '09:12',
    titulo: '¿Cómo pueden seguir trabajando?',
    texto: 'El técnico conecta la clase a otra antena. Ane consigue enviar los deberes. La antena anterior sigue fallando.',
    termino: 'Solución temporal',
    definicion: 'Permite seguir trabajando mientras queda algo por arreglar. También se llama workaround.'
  },
  {
    hora: '09:30',
    titulo: '¿Por qué pasa cada mañana?',
    texto: 'El técnico descubre que la primera antena se bloquea cuando se conecta toda la clase.',
    termino: 'Problema',
    definicion: 'Es la causa real o posible de uno o varios fallos. Si ya se ha analizado y sigue sin resolver, se llama error conocido.'
  },
  {
    hora: '16:00',
    titulo: '¿Cómo lo arreglan?',
    texto: 'El equipo comprueba los riesgos, consigue permiso y actualiza la antena al terminar las clases.',
    termino: 'Cambio',
    definicion: 'Es una modificación que puede afectar al servicio. Aquí se ha cambiado el programa de la antena.'
  },
  {
    hora: 'Al día siguiente',
    titulo: '¿Cómo saben si ha mejorado?',
    texto: 'Antes fallaba al entrar 25 alumnos. Hoy los 30 han podido enviar sus tareas. El equipo repetirá la prueba cada semana.',
    termino: 'Mejora continua',
    definicion: 'Se compara cómo iba antes con lo que pasa ahora y se sigue revisando el servicio.'
  }
];

// Árbol de conceptos. Cada punto inicial indica un nivel.
// Campos: nombre|idea clave|ejemplo|id del capítulo de la guía (opcional; si falta, se usa el del concepto superior).
window.MAPA = `ITIL 4 Foundation|ITIL ayuda a organizar un servicio para que la gente pueda usarlo y reciba ayuda cuando algo falla.|Imagina que el colegio ofrece wifi. Primero veremos para qué sirve, después qué necesita y al final cómo se organiza el equipo que lo mantiene.|examen
.Conceptos básicos|Aquí aprendes qué es un servicio, quién lo usa y qué consigue con él.|El colegio instala wifi para que puedas entregar tus deberes por internet.|valor
..Servicio y producto|El producto reúne recursos. El servicio ayuda a conseguir un resultado y evita gestionar ciertos costes y riesgos.|El proveedor mantiene los equipos para que puedas conectarte.
...Producto|Recursos que se combinan para ofrecer algo útil.|Servidores, software y reglas de conexión forman una plataforma.
...Servicio|Ayuda a lograr algo sin ocuparte de toda la infraestructura.|Usas el acceso remoto y el proveedor mantiene los servidores.
...Oferta de servicio|Lo que se ofrece a un grupo de clientes.|Puede combinar bienes, acceso a recursos y acciones de soporte.
....Bienes|El consumidor pasa a ser propietario de algo.|La empresa recibe un teclado en propiedad.
....Acceso a recursos|Puedes usar algo que sigue siendo del proveedor.|Usas un escritorio virtual alojado en su plataforma.
....Acciones de servicio|Trabajo que realiza el proveedor para ti.|Un técnico instala la VPN.
..Quién participa|Una persona puede asumir varios roles.|Una autónoma puede elegir el servicio, pagarlo y usarlo.|roles
...Cliente|Decide los requisitos y responde de los resultados del consumo.|Pide que la plantilla pueda trabajar en remoto.
...Usuario|Utiliza el servicio.|Abre la VPN al comenzar su turno.
...Patrocinador|Autoriza el presupuesto.|Aprueba el gasto anual de licencias.
...Proveedor|Ofrece y presta el servicio.|Opera la plataforma y atiende las averías.
..Valor y resultados|El valor depende del beneficio que percibe cada parte.|Una conexión rápida vale poco si no puedes abrir tus archivos.
...Cocreación de valor|Proveedor y consumidor contribuyen al resultado.|El técnico prepara la VPN y la plantilla configura el segundo factor.
...Salida · output|Lo que produce una actividad.|Recibes un perfil de conexión.
...Resultado · outcome|Lo que consigues gracias a lo entregado.|Puedes tramitar pedidos desde casa.
...Utilidad · utility|¿Sirve para lo que necesito?|La VPN permite entrar en la aplicación de pedidos.
...Garantía · warranty|¿Funciona en las condiciones acordadas?|Admite 500 conexiones, protege los datos y se recupera si falla.
...Coste y riesgo|El servicio evita algunos gastos y riesgos y puede introducir otros.|Ahorras equipos propios y dependes de la conexión del proveedor.
..Relación de servicio|Cómo colaboran proveedor y consumidor.|Ambos revisan si el acceso cumple su objetivo.|roles
...Provisión|Lo que hace el proveedor para prestar el servicio.|Mantiene la plataforma operativa.
...Consumo|Lo que hace el consumidor para usar el servicio.|Decide qué empleados necesitan acceso.
...Gestión de la relación|Actividades conjuntas para mantener el valor.|Acuerdan ampliar la capacidad antes de la campaña.
.Cuatro dimensiones|Son cuatro formas de mirar el mismo servicio. Revisa las cuatro para que no se te escape nada.|Para tener wifi hacen falta personas que sepan arreglarlo, equipos, una compañía de internet y una forma de pedir ayuda.|dimensiones
..Organizaciones y personas|Quién trabaja, con qué formación y responsabilidades.|¿Quién puede autorizar una intervención de madrugada?
..Información y tecnología|Qué datos, conocimientos y herramientas hacen falta.|¿Los certificados están vigentes y el servidor tiene capacidad?
..Socios y proveedores|De qué empresas externas dependemos.|¿Qué soporte incluye el contrato del operador?
..Flujos de valor y procesos|Cómo pasa el trabajo de una tarea a otra.|¿Cuánto espera el alta entre solicitud y aprobación?
.Sistema de valor · SVS|Es la forma en que la organización conecta cinco piezas para convertir una necesidad en algo útil.|Los alumnos necesitan internet. El colegio organiza a los equipos para que todos puedan entregar sus tareas a tiempo.|sistema
..Principios guía|Siete consejos que ayudan a elegir qué hacer. Puedes usar varios a la vez.|Antes de comprar más antenas, pregunta en qué aulas falla el wifi.|principios
...Centrarse en el valor|Empieza por lo que importa al usuario.|Mide si consigue trabajar desde el primer día.
...Empezar donde se está|Comprueba qué funciona antes de cambiarlo.|Observa las altas reales y aprovecha las reglas útiles.
...Progresar iterativamente con retroalimentación|Avanza por partes y aprende de cada prueba.|Prueba con diez personas y ajusta la siguiente entrega.
...Colaborar y promover la visibilidad|Incluye a quienes saben del tema y comparte los bloqueos.|Redes y soporte ven la misma cola de trabajo.
...Pensar y trabajar de manera holística|Mira cómo encajan todas las piezas.|La VPN conecta, pero el empleado sigue sin permisos para trabajar.
...Mantenerlo simple y práctico|Elimina pasos que sobran.|Quita la segunda firma si duplica el mismo control.
...Optimizar y automatizar|Primero mejora el trabajo y luego automatiza lo repetible.|Depura las reglas antes de automatizar las altas.
..Gobernanza|Quien dirige la organización estudia las opciones, decide el rumbo y comprueba si se cumple.|La dirección del colegio decide que todas las aulas deben tener wifi y comprueba el resultado.|sistema
...Evaluar|Entender las necesidades y valorar alternativas.|Comparar capacidad, riesgos y costes.
...Dirigir|Marcar prioridades y criterios.|Fijar un objetivo de continuidad.
...Supervisar|Comprobar el desempeño y el cumplimiento.|Revisar si se alcanza el objetivo.
..Cadena de valor|Seis tipos de trabajo que el equipo combina según lo que necesite. Se pueden repetir y cambiar de orden.|Para conectar un aula nueva hay que escuchar al profesor, conseguir equipos y ayudarle a usarlos.|cadena
...Planificar|Acordar dónde estamos y hacia dónde vamos.|Definir la capacidad necesaria para el próximo año.
...Involucrar|Escuchar a las partes interesadas y mantenerlas informadas.|Preguntar a RR. HH. cuándo empieza la nueva empleada.
...Diseño y transición|Preparar un servicio que cumpla calidad, coste y plazo.|Probar el nuevo acceso antes de lanzarlo.
...Obtener o construir|Conseguir los componentes necesarios a tiempo.|Comprar licencias y preparar la configuración.
...Entregar y soportar|Prestar el servicio y ayudar en el día a día.|Dar acceso y atender consultas.
...Mejorar|Buscar y aplicar mejoras en cualquier actividad.|Corregir un formulario que retrasa las altas.
..Prácticas|Cada práctica reúne personas, herramientas y formas de trabajar para una tarea concreta. Para el examen estudias 15.|Si falla el wifi, un equipo recupera la conexión y otro investiga por qué falla. Aquí las agrupamos en 7 y 8 para estudiar.|practicas
...Siete prácticas en detalle|Aprende a decidir qué práctica interviene según la finalidad.|Recuperar el acceso e investigar el origen del fallo son tareas distintas.|practicas
....Gestión de incidencias|Recuperar el servicio cuanto antes para reducir el daño.|La VPN, una conexión segura para trabajar a distancia, va muy lenta. El equipo autorizado desvía el tráfico.|incidencias
.....Incidencia|Interrupción imprevista o pérdida de calidad.|La aplicación tarda minutos aunque todavía abre.
.....Prioridad|Depende del impacto y la urgencia.|¿A cuántos afecta y cuánto puede esperar?
.....Categorización|Clasificar el fallo para dirigirlo al equipo adecuado.|Se asigna a redes por pérdida de conectividad.
....Gestión de problemas|Investigar causas reales o posibles y reducir el impacto de futuras incidencias.|La VPN se ha caído tres viernes. ¿Qué tienen en común?|problemas
.....Identificación|Detectar una posible causa.|Todos los cortes coinciden con el mismo nodo.
.....Control de problemas|Investigar la causa y documentar alternativas.|El equipo reproduce una fuga de memoria.
......Error conocido|Problema analizado que sigue sin resolverse.|El fallo está identificado y falta el parche.
......Solución temporal · workaround|Alivia el impacto sin resolver del todo la causa.|Se usa un segundo nodo mientras llega el parche.
.....Control de errores|Revisar errores conocidos y valorar correcciones.|Se compara el riesgo de instalar el parche con el de seguir esperando.
....Habilitación del cambio|Evaluar el riesgo y autorizar y coordinar modificaciones que pueden afectar al servicio.|Hay que actualizar el servidor sin dejar fuera a toda la plantilla.|cambios
.....Estándar|Riesgo bajo, procedimiento conocido y autorización previa.|Ampliar disco siguiendo un modelo ya aprobado.
.....Normal|Se evalúa y autoriza según el riesgo y el modelo aplicable.|Migrar la VPN a una nueva infraestructura.
.....De emergencia|Debe hacerse cuanto antes y la autorización se agiliza.|Aplicar un parche crítico urgente.
.....Calendario de cambios|Ayuda a coordinar ventanas y evitar conflictos.|Evitar dos intervenciones simultáneas sobre la VPN.
....Gestión de solicitudes|Atender peticiones previstas como parte habitual del servicio.|Una empleada nueva pide acceso por primera vez.|solicitudes
....Mesa de servicio|Punto de contacto para pedir ayuda, registrar casos y recibir noticias.|Soporte informa al usuario mientras redes investiga.|mesa
....Gestión de niveles de servicio|Acordar objetivos útiles para el negocio y comprobar si se cumplen.|Medir si cada empleado puede empezar su jornada a tiempo.|niveles
.....SLA · acuerdo de nivel de servicio|Documento que recoge el servicio y los niveles esperados.|El 95 % de las altas solicitadas en plazo estará listo a las 9.
.....Efecto sandía|Los indicadores están en verde y la experiencia del usuario está en rojo.|El servidor responde, pero nadie consigue iniciar sesión.
....Mejora continua|Adaptar servicios y prácticas cuando cambian las necesidades.|Todo el equipo puede proponer cómo recuperar antes la VPN.|mejora
.....Registro de mejora · CIR|Lista para recoger, priorizar y seguir propuestas.|Registrar una idea para detectar caídas antes.
.....Modelo de siete pasos|Ordena una mejora desde su objetivo hasta la comprobación y el seguimiento.|Se quiere recuperar antes el servicio remoto.
......1 · Visión|¿Para qué mejoramos?|Evitar que una avería paralice el trabajo.
......2 · Situación actual|¿Qué pasa hoy? Establece la línea base.|La recuperación tarda 90 minutos.
......3 · Meta|¿Dónde queremos estar?|Bajar a 45 minutos en seis semanas.
......4 · Plan|¿Cómo llegamos allí?|Preparar pruebas y asignar responsables.
......5 · Acción|Ejecutar lo previsto.|Probar el nodo de respaldo.
......6 · Verificación|Comparar la medida final con la meta.|Se tarda 48 minutos. Faltan tres para llegar.
......7 · Mantener el impulso|Consolidar lo aprendido y seguir mejorando.|Actualizar el procedimiento y repetir las pruebas.
...Otras ocho prácticas|Reconoce qué intenta conseguir cada una.|Una misma intervención puede necesitar varias prácticas.|propositos
....Seguridad de la información|Proteger la información necesaria para trabajar.|Cuidar la confidencialidad, integridad y disponibilidad.
....Gestión de relaciones|Mantener vínculos con las partes interesadas.|Revisar con RR. HH. sus necesidades futuras.
....Gestión de proveedores|Comprobar que los suministradores cumplen sus compromisos.|Revisar el rendimiento del operador de red.
....Gestión de activos de TI|Gestionar el ciclo de vida de componentes con valor económico.|¿Cuánto cuesta mantener el servidor y cuándo se renueva?
....Gestión de configuración|Conocer qué componentes necesita cada servicio y cómo se relacionan.|¿Qué aplicaciones dependen de este servidor?
.....Elemento de configuración · CI|Componente que se debe gestionar para prestar el servicio.|Un certificado del que depende el inicio de sesión.
....Monitorización y gestión de eventos|Observar el servicio y detectar cambios de estado relevantes.|El uso de disco supera un umbral.
.....Evento|Cambio de estado significativo. Puede existir aunque el servicio siga funcionando.|El disco alcanza el 85 % y aún se guardan archivos.
....Gestión de despliegues|Mover componentes a un entorno técnico.|El sábado se instala una versión que permanece oculta.
....Gestión de versiones · liberación|Poner una función a disposición de los usuarios.|El lunes se habilita esa función para la plantilla.
..Mejora continua en el SVS|La organización revisa lo que hace y busca cómo hacerlo mejor. También hay una práctica que enseña cómo hacerlo paso a paso.|Después de varios cortes, el colegio mide cuánto tarda en recuperar el wifi e intenta reducir ese tiempo.|mejora`;
