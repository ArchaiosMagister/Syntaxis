# Syntaxis — Latín I y Griego I

Laboratorio de análisis morfosintáctico y traducción. El corpus activo contiene 16 textos de Latín I (dos por unidad, UD1–UD8) y el piloto de Griego I UD6. Se conserva el identificador de ambos pilotos y el texto alternativo de UD4 como reserva, sin aparecer en el selector. La UD0 es introductoria; UD9–10 no se incluyen.

## Uso

- Abrir `Syntaxis.html` como archivo autónomo, sin conexión ni bibliotecas externas. Para la PWA, servir la raíz mediante HTTPS o localhost: `python3 -m http.server 8080`.
- Elegir curso, unidad y texto en el selector. Tocar una palabra para consultar su enunciado. Seleccionar los extremos de un sintagma, o arrastrar. Añadir tramo permite selección discontinua dentro de una sola oración.
- Desde UD6, alternar Sintagmas / Subordinadas. Cada subordinada tiene tipo, función y traducción; las anotaciones internas no se sustituyen. Se pueden seleccionar subordinadas contiguas anidadas, no cruzadas. Las relativas incluyen una sustantivada sin antecedente expreso; UD8 incluye AcI y quod causal.
- Finalizar permite consultar el análisis resuelto y traducciones por sintagma, subordinada y oración. Las traducciones libres se comparan mediante autoevaluación, sin falsos negativos automáticos. La segmentación y el análisis se contrastan con una referencia didáctica.

## Modelo filológico

- Vocabulario cotejado con el cuaderno de Latín I 25–26; los lemas no incluidos en la lista léxica y las ayudas gramaticales tienen glosa contextual. Se conservan las ligaduras æ y œ.
- El editor restringe tiempos, modos, funciones e infinitivos a lo estudiado en cada unidad. Antes de UD3 no se exige voz; en UD8 se incorpora el tiempo de infinitivo. Los deponentes se analizan por su forma pasiva, con traducción activa.
- Pronombres personales sin género morfológico y reflexivo sin género ni número marcado. Dativo complemento adjetival (CAdj.) y dativo posesivo (Dat. pos.) diferenciados.
- Los textos son composiciones didácticas. La referencia de cada sintagma está revisada en esta ampliación, pero no tiene certificación filológica independiente; las variantes razonables de segmentación requieren validación docente.
- No se cambia el banco de Griego I ni se introducen estructuras de UD9–10.

## Validación

Consultar el resultado del workflow del commit antes de publicar. Las pruebas físicas en Safari/iPad siguen pendientes.
