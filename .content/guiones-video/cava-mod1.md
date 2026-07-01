# Guiones de video — Avatar Tatiana · Curso Cava · Módulo 1

Voz: cálida, cercana, segura. Ritmo conversacional. Tratamiento de "tú".
Duración objetivo: 60–75 s por guion. Pegar en el servicio de avatar (HeyGen/Synthesia/D-ID).

---

## Lección 1.1 — Especular no es predecir  ▶ PILOTO

Hola, soy Tatiana, y te doy la bienvenida al Método Cava. Antes de hablar de medias o de indicadores, quiero que entiendas algo que lo cambia todo: especular no es predecir. Cualquiera puede opinar si la bolsa va a subir; eso es gratis y no compromete a nada. Especular es actuar con un sistema y un riesgo definido. Por eso los que ganan no buscan el análisis más brillante: repiten, una y otra vez, una operación sencilla que tiene ventaja. Operan productos líquidos, aciertan más del sesenta por ciento de las veces y, cuando pierden, pierden poco. Y lo aplican de forma mecánica, sin discutir consigo mismos. Una última cosa: esto es una maratón, no un sprint. Al principio se opera con cantidades pequeñas, para que tus errores cuesten barato. Recuerda la frase: el objetivo no es hacer análisis fabulosos, sino obtener beneficios fabulosos. Empecemos.

---

## Lección 1.2 — Qué es un sistema de especulación

En la lección anterior dijimos que especular es actuar con un sistema. Pero, ¿qué es un sistema exactamente? Es muy sencillo: un conjunto de reglas escritas. Qué tiene que pasar para abrir una posición, qué tiene que pasar para cerrarla, y dónde colocas el stop. Nada más. ¿Por qué escribirlo? Porque sin reglas operas con el estómago, y el estómago siempre vende abajo y compra arriba. Cava mide cada sistema por tres números que debes conocer de memoria: acierta en más del sesenta por ciento de las ocasiones, sus pérdidas son limitadas, y se aplica de forma mecánica. Como decía Livermore: no hay nada nuevo en Wall Street, porque la naturaleza humana no cambia. Tu trabajo en esta lección es entender esas tres características, porque serán la vara con la que midas todo sistema que conozcas de aquí en adelante.

---

## Lección 1.3 — Tendenciales vs no-tendenciales · automáticos vs manuales

No todos los sistemas sirven para todo, y elegir mal la herramienta es una de las causas más comunes de pérdidas. Hay dos grandes divisiones. La primera: sistemas tendenciales, que siguen la tendencia, frente a no-tendenciales, que trabajan cuando no la hay. La segunda: automáticos frente a manuales. Los sistemas automáticos son reglas tan rígidas que un programa dispara las órdenes solo; funcionan de maravilla cuando la tendencia es fuerte, pero en mercados laterales generan señales falsas y enriquecen a tu bróker en comisiones. Los discrecionales mantienen reglas claras, pero te dejan filtrar según el contexto. La regla práctica de Cava es esta: tendencia fuerte, usa seguimiento de tendencia; tendencia débil o lateral, usa sistemas no-tendenciales. Por eso el orden correcto es siempre: primero diagnostica si hay tendencia y de qué fuerza, y solo después eliges el tipo de sistema que encaja.

---

## Lección 1.4 — La psicología del especulador de éxito

Cava es tajante: el enemigo eres tú mismo. La técnica se aprende; lo difícil es gobernar las emociones cuando hay dinero en juego. Hablemos de tres pilares. El primero, la ecuanimidad estable: ni te hundes con una pérdida ni te crees un genio con una ganancia. Esa calma nace de confiar en un sistema probado, no en corazonadas. El segundo, la humildad. Cuando ganamos tendemos a sobreoperar, a creernos más listos; pero tras una buena racha somos los mismos de antes, solo que con algo más de dinero. La humildad te frena, y eso te hace ganar. El tercero, la fortaleza: vencer el miedo sin caer en la temeridad. Es preferible dejar escapar una oportunidad que adelantarte y perder. Y graba esta definición: un error no es perder una operación, eso es parte del negocio. Un error es incumplir una regla de tu sistema.

---

## Lección 1.5 — Taller: redacta las reglas de tu primer sistema

Cerramos el módulo construyendo algo tangible: las reglas de tu primer sistema en una sola página. Si no cabe en una página y no se puede verificar, todavía no es un sistema. Tu sistema debe responder tres preguntas. Entrada: ¿qué tiene que verse en el gráfico, exactamente, para abrir? Salida: ¿qué señal cierra la operación cuando va a tu favor? Y stop: ¿dónde sales si va en contra, y por qué ahí? Te dejo un ejemplo sencillo al estilo Cava: predisposición alcista cuando el precio está sobre la media de cincuenta y cinco con pendiente positiva; entras cuando, tras un retroceso, el MACD diario cruza al alza por encima de cero; sales cuando cruza a la baja; y el stop, bajo el último mínimo relevante. Pero óyeme bien: ninguna regla entra en producción sin probarse sobre el papel durante cuatro a seis meses. Guarda esa página. Has terminado los fundamentos.

---

## Cómo enchufar cada video generado
1. Exporta el video del servicio (idealmente 16:9, .mp4 H.264).
2. Cópialo a `assets/video/` con nombre claro, p. ej. `cava-1-1.mp4`.
3. En el `content` de la lección, añade `videoUrl: "assets/video/cava-1-1.mp4"`.
   - 1.2 es inline en `data.js`.
   - 1.1, 1.3, 1.4, 1.5 viven en `content.js` → editar `.content/mod1.json` y reejecutar `python .content/build.py`.
