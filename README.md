# Syntaxis — Latín I y Griego I

Laboratorio de análisis morfosintáctico y traducción. El corpus activo contiene 44 textos: 16 de Latín I (dos por unidad, UD1–UD8) y 28 de Griego I (dos por unidad, UD1–UD14, incluido el piloto UD6). Se conserva el identificador de ambos pilotos y el texto alternativo de UD4 como reserva, sin aparecer en el selector. La UD0 es introductoria; UD9–10 de Latín I no se incluyen.

## Uso

- El interruptor «Toque: analizar» abre directamente el análisis al tocar una palabra; «Toque: vocabulario» conserva el comportamiento anterior. «Ampliar hasta…» conserva el borrador y requiere un único extremo adicional. «Guardar y seguir» guarda y abre la próxima palabra no analizada. «Quitar palabra» modifica el alcance de un análisis ya abierto y «Volver» cancela únicamente la selección adicional, conservando el borrador. En subordinadas se pueden ampliar los límites o reducirlos por los extremos sin admitir tramos discontinuos. Los borradores se conservan aparte de los análisis entregados y se recuperan al recargar, volver desde el portal o actualizar la PWA. No cuentan como progreso hasta guardar; el descarte explícito elimina el borrador. El editor indica los campos completados y lleva al primer campo pendiente al intentar guardar. En móvil, al escribir una nota se reserva el panel para el vocabulario sin cerrar el editor; al escribir la traducción, el panel inferior deja libre el área de escritura. Se utiliza la altura de la ventana visual sin descontar dos veces el teclado. El acceso desde ScholaClassica puede preseleccionar Latín I o Griego I sin cambiar el progreso previo.

- Abrir `Syntaxis.html` como archivo autónomo, sin conexión ni bibliotecas externas. Para la PWA, servir la raíz mediante HTTPS o localhost: `python3 -m http.server 8080`.
- Elegir curso, unidad y texto en el selector. Tocar una palabra para consultar su enunciado; «Analizar palabra» abre el editor sin marcar dos veces el mismo término. «Desde aquí» o «Seleccionar sintagma» permiten marcar extremos; también se admite arrastre directo con ratón, y arrastre táctil (la selección por extremos evita interferir con el desplazamiento vertical). Ctrl/Cmd + clic añade o quita palabras; Mayús + clic amplía un intervalo. «Añadir tramo» permite selección discontinua dentro de una oración, conservando el borrador del análisis.
- Disposición adaptable: panel lateral fijo durante el desplazamiento en pantallas amplias, panel inferior no modal en móvil/iPad vertical. Vista por oración automática en pantallas estrechas y texto completo en amplias; ambas son elegibles manualmente. Navegación con indicador de palabras anotadas, tamaño tipográfico regulable y modo concentración.
- Botones de selección directa para las categorías gramaticales, con vista previa en vivo. Las etiquetas superior/inferior editan morfología y función sin reseleccionar el texto. No se sugiere la solución. Deshacer/rehacer opera sobre el análisis y conserva traducciones y notas; el historial de hasta 100 cambios por ejercicio se mantiene durante la sesión. La navegación a la siguiente palabra no analizada no consulta la solución.
- Las subordinadas tienen llaves trazadas por fragmentos de línea, marcas de continuidad y niveles de anidación. Cada llave permite editar; se conserva un botón con el tramo completo como alternativa accesible.
- Después de corregir, se puede navegar entre errores o pulsar en la lista de corrección. Consulta «Ayuda» para los atajos de teclado. El progreso anterior mantiene la misma clave de almacenamiento y los mismos identificadores del corpus.
- En Latín I desde UD6 y en Griego I desde UD9, alternar Sintagmas / Subordinadas (en Griego, desde UD10, también genitivo absoluto). Cada subordinada tiene tipo, función y traducción; las anotaciones internas no se sustituyen. Se pueden seleccionar subordinadas contiguas anidadas, no cruzadas. Las relativas incluyen una sustantivada sin antecedente expreso; UD8 incluye AcI y quod causal.
- Finalizar permite consultar el análisis resuelto y traducciones por sintagma, subordinada y oración. Las traducciones libres se comparan mediante autoevaluación, sin falsos negativos automáticos. La segmentación y el análisis se contrastan con una referencia didáctica y alternativas filológicamente justificadas por tramo: coordinaciones, nocte, rasgos pronominales contextuales, infinitivos complementarios y deponentes. La puntuación conserva el mismo denominador; una coordinación aceptada cubre las unidades que sustituye sin doble cómputo.

## Modelo filológico

- Vocabulario cotejado con el cuaderno de Latín I 25–26; los lemas no incluidos en la lista léxica y las ayudas gramaticales tienen glosa contextual. Se conservan las ligaduras æ y œ.
- El editor restringe tiempos, modos, funciones e infinitivos a lo estudiado en cada unidad. Antes de UD3 no se exige voz; en UD8 se incorpora el tiempo de infinitivo. Los deponentes se analizan por su forma pasiva, con traducción activa.
- Pronombres personales sin género morfológico y reflexivo sin género ni número marcado. Dativo complemento adjetival (CAdj.) y dativo posesivo (Dat. pos.) diferenciados.
- Los textos son composiciones didácticas. Se ha efectuado una segunda lectura completa con contraste de gramática de referencia; véase [la auditoría filológica](docs/auditoria-latin-i-ud1-8.md). No equivale al dictamen de un revisor humano independiente. Las variantes no registradas siguen requiriendo criterio docente.
- Griego I: 27 composiciones didácticas nuevas según el orden del cuaderno, con enunciados, traducciones y alternativas explícitas; se conserva el piloto. Véase [el informe de integración](docs/auditoria-griego-i-ud1-14.md). El catálogo léxico parcial se aplica conservadoramente: se ofrece glosa cuando no consta que el lema sea exigible. Las nuevas referencias quedan pendientes de revisión filológica docente independiente. No se altera el banco de exámenes.

## Validación

El workflow comprueba Chromium y WebKit, incluido formato iPad en orientación vertical y horizontal; valida el corpus, los recorridos completos de análisis, las alternativas y los casos negativos, la persistencia, la recarga sin conexión, el HTML autónomo y la ergonomía del editor adaptable. Consultar el resultado del commit antes de publicar. La prueba en un iPad físico requiere acceso a dicho dispositivo.

Los recursos del HTML de la PWA llevan un identificador de versión común con el service worker para evitar combinar un editor antiguo y una interfaz nueva al actualizar.

### Ajustes de pantallas pequeñas y actualización

En móviles horizontales de 620–900 px de ancho y hasta 540 px de alto, la vista conserva la lectura por oración y desplaza el editor a un lateral. En vertical se puede ampliar el panel inferior; el vocabulario se pliega mientras se analiza y puede desplegarse sin perder los campos. Cambiar solo el alcance de un análisis existente también activa la protección de borrador.

El service worker instala y valida una versión completa del HTML y sus recursos antes de activarla. Al haber una actualización disponible muestra «Actualizar», sin recargar ni descartar un análisis en curso. El flujo de pruebas simula una actualización con un despliegue incompleto, la posterior versión coherente y una recarga sin conexión.

La instalación verifica también los identificadores de contenido Git de los cinco recursos no HTML; si alguno no coincide, conserva la versión activa anterior. Las pruebas comprueban que estos identificadores corresponden exactamente a los archivos del commit. Al modificar app.js, style.css, corpus.js, manifest.webmanifest o icon.svg, hay que regenerar BLOBS en sw.js, cambiar VERSION y las referencias de index.html, y regenerar Syntaxis.html.

La reasignación de foco tras guardar un análisis es síncrona; un fotograma pendiente no puede volver a la palabra anterior si ya se ha enfocado otro término. La prueba de teclado de WebKit comprueba esta transición.

## Publicación y aislamiento de la PWA

URL canónica: https://archaiosmagister.github.io/Syntaxis/. En Settings → Pages, usar GitHub Actions como origen (también se admite main / (root), con `.nojekyll`). El workflow de pruebas publica desde main solo cuando Chromium y WebKit han terminado satisfactoriamente; comprueba el SHA actual, empaqueta exclusivamente los archivos públicos en el modo Actions y verifica por HTTPS el contenido desplegado. En el modo de rama GitHub puede iniciar su publicación automática antes de CI.

El manifiesto declara el identificador estable `/Syntaxis/`, con inicio y ámbito relativos a su propio directorio (en producción `/Syntaxis/`). El registro del service worker tiene ámbito explícito, rechaza un ámbito distinto en el dominio de GitHub Pages y nunca registra desde el HTML autónomo. CacheStorage utiliza un prefijo con el ámbito completo y solo migra cachés antiguos cuya totalidad de URLs pertenece a esta aplicación. Se conserva `syntaxis-v1` como clave de almacenamiento. Los recursos y los iconos de 192/512 píxeles se comprueban por contenido; al cambiarlos se actualiza BLOBS. Las pruebas de aislamiento simulan varias aplicaciones vecinas en el mismo origen, conservando sus cachés, controladores y almacenamiento.

Brave: instalar desde la URL canónica con la barra final. Si existe un acceso directo antiguo que abre otra app, eliminar únicamente esa instalación (sin borrar los datos del sitio), volver a abrir la URL correcta e instalarla. No limpiar globalmente datos del origen github.io ni anular registros de otras aplicaciones. El navegador controla la instalación y las asociaciones del escritorio; la app no puede reparar remotamente accesos directos previamente creados.

### Cabecera del análisis y actualización manual

Al analizar una palabra o sintagma, la forma seleccionada, la vista previa y los enunciados léxicos permanecen fijos dentro del editor; únicamente se desplazan las opciones gramaticales. Las glosas reservadas al vocabulario del cuaderno siguen sin mostrarse como solución. Si se amplía la selección, se actualizan los enunciados sin descartar los campos. El botón permanente «Actualizar PWA» comprueba el service worker propio, espera una versión íntegra, protege los borradores y recarga conservando el progreso guardado. Informa cuando no hay actualización o no hay conexión; no borra cachés de otras aplicaciones. El HTML autónomo no ofrece actualización PWA.

### Selector de asignatura

El selector segmentado separa Latín I (verde) y Griego I (azul), también en modo oscuro; el desplegable muestra exclusivamente los textos de la asignatura activa, agrupados por unidad. Se recuerda de forma independiente el último texto de cada asignatura, sin modificar los identificadores, las anotaciones, las traducciones ni el historial guardado. Cambiar de asignatura protege los análisis sin guardar. Los colores de funciones sintácticas se conservan.

### Revisión editorial del corpus

Se han revisado los 44 textos como lecturas: se han sustituido doce textos griegos y cinco latinos y se han ajustado cuatro textos griegos adicionales. Los anteriores ejercicios latinos revisados se mantienen con su identificador y se muestran exclusivamente si existe progreso guardado. Las nuevas ediciones utilizan identificadores nuevos; así no se reinterpretan índices de palabras de una edición anterior. Véase [el informe editorial y léxico](docs/revision-editorial-20261206.md).

La segunda lectura y el dictamen filológico interno están documentados en [Auditoría filológica final](docs/auditoria-filologica-20261206.md). Los datos léxicos han sido recalculados tras la revisión.
