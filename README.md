# Syntaxis — prototipo 0.1

Laboratorio de análisis morfosintáctico y traducción de Latín I y Griego I.

## Ejercicios
- Latín I, UD4: El regreso de los soldados (50 palabras).
- Griego I, UD6: En la escuela (51 palabras; minúsculas incluso tras punto).

## Uso
1. Descarga [Syntaxis.html](Syntaxis.html) y ábrelo con un navegador moderno. No necesita servidor ni bibliotecas externas. El almacenamiento local en archivos file: depende del navegador.
2. Para la PWA: servir el contenido de la raíz mediante HTTPS, o en localhost para pruebas: `python3 -m http.server 8080`. Abrir `http://localhost:8080`. El service worker almacena todos los recursos necesarios después de la primera carga. No se ha habilitado aquí un despliegue público.
3. Tocar una palabra para consultar el enunciado; activar selección para elegir los extremos de un sintagma, o arrastrar. Añadir tramo permite selección discontinua. La morfología se compone con selectores, y el color representa la función.
4. Finalizar permite consultar el análisis resuelto, la traducción contextual de cada sintagma y la traducción de cada oración. Las traducciones libres se comparan mediante autoevaluación, sin falsos negativos automáticos.

## Modelo filológico
- Unidades lineales sin jerarquía; sintagmas preposicionales con caso y número, CC salvo CAg; adverbios Adv. CC; conjunciones y nexos Nx.; partículas Part.; correlaciones agrupadas.
- Infinitivos: voz desde la introducción de la pasiva/media; no tiempo mientras solo se estudie el presente.
- Enunciados alineados con cada palabra. Vocabularios de los cuadernos cotejados; antea y καλῶς reciben ayuda, así como el artículo griego a título gramatical.
- Colores sintácticos constantes con abreviaturas visibles. Tema editorial clásico, modo oscuro.
- Corpus piloto revisado, no certificado mediante revisión filológica independiente; cotejo exacto con GeneradorExamenes pendiente. Las construcciones de unidades posteriores (relativas, infinitivo no concertado, participios) aún no están implementadas.

## Validación
Comprobaciones de integridad del corpus, sintaxis JS y 17 ensayos de interacción mediante simulación DOM superados. El workflow de Chromium en GitHub Actions comprueba selección táctil, corrección, persistencia y recarga offline; consultar su resultado antes de considerar certificado el prototipo. No hay pruebas de Safari/iPad físicas.
