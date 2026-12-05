# Syntaxis — Latín I y Griego I

Laboratorio de análisis morfosintáctico y traducción. El corpus activo contiene 16 textos de Latín I (dos por unidad, UD1–UD8) y el piloto de Griego I UD6. Se conserva el identificador de ambos pilotos y el texto alternativo de UD4 como reserva, sin aparecer en el selector. La UD0 es introductoria; UD9–10 no se incluyen.

## Uso

- Abrir `Syntaxis.html` como archivo autónomo, sin conexión ni bibliotecas externas. Para la PWA, servir la raíz mediante HTTPS o localhost: `python3 -m http.server 8080`.
- Elegir curso, unidad y texto en el selector. Tocar una palabra para consultar su enunciado; «Analizar palabra» abre el editor sin marcar dos veces el mismo término. «Desde aquí» o «Seleccionar sintagma» permiten marcar extremos; también se admite arrastre directo con ratón, y arrastre táctil (la selección por extremos evita interferir con el desplazamiento vertical). Ctrl/Cmd + clic añade o quita palabras; Mayús + clic amplía un intervalo. «Añadir tramo» permite selección discontinua dentro de una oración, conservando el borrador del análisis.
- Disposición adaptable: panel lateral fijo durante el desplazamiento en pantallas amplias, panel inferior no modal en móvil/iPad vertical. Vista por oración automática en pantallas estrechas y texto completo en amplias; ambas son elegibles manualmente. Navegación con indicador de palabras anotadas, tamaño tipográfico regulable y modo concentración.
- Botones de selección directa para las categorías gramaticales, con vista previa en vivo. Las etiquetas superior/inferior editan morfología y función sin reseleccionar el texto. No se sugiere la solución. Deshacer/rehacer opera sobre el análisis y conserva traducciones y notas; el historial de hasta 100 cambios por ejercicio se mantiene durante la sesión. La navegación a la siguiente palabra no analizada no consulta la solución.
- Las subordinadas tienen llaves trazadas por fragmentos de línea, marcas de continuidad y niveles de anidación. Cada llave permite editar; se conserva un botón con el tramo completo como alternativa accesible.
- Después de corregir, se puede navegar entre errores o pulsar en la lista de corrección. Consulta «Ayuda» para los atajos de teclado. El progreso anterior mantiene la misma clave de almacenamiento y los mismos identificadores del corpus.
- Desde UD6, alternar Sintagmas / Subordinadas. Cada subordinada tiene tipo, función y traducción; las anotaciones internas no se sustituyen. Se pueden seleccionar subordinadas contiguas anidadas, no cruzadas. Las relativas incluyen una sustantivada sin antecedente expreso; UD8 incluye AcI y quod causal.
- Finalizar permite consultar el análisis resuelto y traducciones por sintagma, subordinada y oración. Las traducciones libres se comparan mediante autoevaluación, sin falsos negativos automáticos. La segmentación y el análisis se contrastan con una referencia didáctica y alternativas filológicamente justificadas por tramo: coordinaciones, nocte, rasgos pronominales contextuales, infinitivos complementarios y deponentes. La puntuación conserva el mismo denominador; una coordinación aceptada cubre las unidades que sustituye sin doble cómputo.

## Modelo filológico

- Vocabulario cotejado con el cuaderno de Latín I 25–26; los lemas no incluidos en la lista léxica y las ayudas gramaticales tienen glosa contextual. Se conservan las ligaduras æ y œ.
- El editor restringe tiempos, modos, funciones e infinitivos a lo estudiado en cada unidad. Antes de UD3 no se exige voz; en UD8 se incorpora el tiempo de infinitivo. Los deponentes se analizan por su forma pasiva, con traducción activa.
- Pronombres personales sin género morfológico y reflexivo sin género ni número marcado. Dativo complemento adjetival (CAdj.) y dativo posesivo (Dat. pos.) diferenciados.
- Los textos son composiciones didácticas. Se ha efectuado una segunda lectura completa con contraste de gramática de referencia; véase [la auditoría filológica](docs/auditoria-latin-i-ud1-8.md). No equivale al dictamen de un revisor humano independiente. Las variantes no registradas siguen requiriendo criterio docente.
- No se cambia el banco de Griego I ni se introducen estructuras de UD9–10.

## Validación

El workflow comprueba Chromium y WebKit, incluido formato iPad en orientación vertical y horizontal; valida el corpus, los recorridos completos de análisis, las alternativas y los casos negativos, la persistencia, la recarga sin conexión, el HTML autónomo y la ergonomía del editor adaptable. Consultar el resultado del commit antes de publicar. La prueba en un iPad físico requiere acceso a dicho dispositivo.

Los recursos del HTML de la PWA llevan un identificador de versión común con el service worker para evitar combinar un editor antiguo y una interfaz nueva al actualizar.

### Ajustes de pantallas pequeñas y actualización

En móviles horizontales de 620–900 px de ancho y hasta 540 px de alto, la vista conserva la lectura por oración y desplaza el editor a un lateral. En vertical se puede ampliar el panel inferior; el vocabulario se pliega mientras se analiza y puede desplegarse sin perder los campos. Cambiar solo el alcance de un análisis existente también activa la protección de borrador.

El service worker instala y valida una versión completa del HTML y sus recursos antes de activarla. Al haber una actualización disponible muestra «Actualizar», sin recargar ni descartar un análisis en curso. El flujo de pruebas simula una actualización con un despliegue incompleto, la posterior versión coherente y una recarga sin conexión.

La instalación verifica también los identificadores de contenido Git de los cinco recursos no HTML; si alguno no coincide, conserva la versión activa anterior. Las pruebas comprueban que estos identificadores corresponden exactamente a los archivos del commit. Al modificar app.js, style.css, corpus.js, manifest.webmanifest o icon.svg, hay que regenerar BLOBS en sw.js, cambiar VERSION y las referencias de index.html, y regenerar Syntaxis.html.

La reasignación de foco tras guardar un análisis es síncrona; un fotograma pendiente no puede volver a la palabra anterior si ya se ha enfocado otro término. La prueba de teclado de WebKit comprueba esta transición.
