# Syntaxis — Latín I y Griego I

Laboratorio de análisis morfosintáctico y traducción. El corpus activo contiene 16 textos de Latín I (dos por unidad, UD1–UD8) y el piloto de Griego I UD6. Se conserva el identificador de ambos pilotos y el texto alternativo de UD4 como reserva, sin aparecer en el selector. La UD0 es introductoria; UD9–10 no se incluyen.

## Uso

- Abrir `Syntaxis.html` como archivo autónomo, sin conexión ni bibliotecas externas. Para la PWA, servir la raíz mediante HTTPS o localhost: `python3 -m http.server 8080`.
- Elegir curso, unidad y texto en el selector. Tocar una palabra para consultar su enunciado. Seleccionar los extremos de un sintagma, o arrastrar. Añadir tramo permite selección discontinua dentro de una sola oración.
- Desde UD6, alternar Sintagmas / Subordinadas. Cada subordinada tiene tipo, función y traducción; las anotaciones internas no se sustituyen. Se pueden seleccionar subordinadas contiguas anidadas, no cruzadas. Las relativas incluyen una sustantivada sin antecedente expreso; UD8 incluye AcI y quod causal.
- Finalizar permite consultar el análisis resuelto y traducciones por sintagma, subordinada y oración. Las traducciones libres se comparan mediante autoevaluación, sin falsos negativos automáticos. La segmentación y el análisis se contrastan con una referencia didáctica y alternativas filológicamente justificadas por tramo: coordinaciones, nocte, rasgos pronominales contextuales, infinitivos complementarios y deponentes. La puntuación conserva el mismo denominador; una coordinación aceptada cubre las unidades que sustituye sin doble cómputo.

## Modelo filológico

- Vocabulario cotejado con el cuaderno de Latín I 25–26; los lemas no incluidos en la lista léxica y las ayudas gramaticales tienen glosa contextual. Se conservan las ligaduras æ y œ.
- El editor restringe tiempos, modos, funciones e infinitivos a lo estudiado en cada unidad. Antes de UD3 no se exige voz; en UD8 se incorpora el tiempo de infinitivo. Los deponentes se analizan por su forma pasiva, con traducción activa.
- Pronombres personales sin género morfológico y reflexivo sin género ni número marcado. Dativo complemento adjetival (CAdj.) y dativo posesivo (Dat. pos.) diferenciados.
- Los textos son composiciones didácticas. Se ha efectuado una segunda lectura completa con contraste de gramática de referencia; véase [la auditoría filológica](docs/auditoria-latin-i-ud1-8.md). No equivale al dictamen de un revisor humano independiente. Las variantes no registradas siguen requiriendo criterio docente.
- No se cambia el banco de Griego I ni se introducen estructuras de UD9–10.

## Validación

El workflow comprueba Chromium y WebKit, incluido formato iPad en orientación vertical y horizontal; valida el corpus, los recorridos completos de análisis, las alternativas y los casos negativos, la persistencia, la recarga sin conexión y el HTML autónomo. Consultar el resultado del commit antes de publicar. La prueba en un iPad físico requiere acceso a dicho dispositivo.
