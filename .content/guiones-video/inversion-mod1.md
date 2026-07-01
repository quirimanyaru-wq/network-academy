# Guiones de video — Avatar Tatiana · Curso "Invertir en Bolsa con Poco Capital"

Enfoque: **1 video de intro por módulo** (no por lección). Cada intro da la bienvenida y enmarca lo que se aprende en el módulo; el resto de la lección es el contenido de texto.

Voz: cálida, cercana, segura, motivadora. Ritmo conversacional. Tratamiento de "tú".
Duración objetivo: 75–90 s por intro de módulo. Pegar el texto en el servicio de avatar (HeyGen / Synthesia / D-ID).

---

## Módulo 1 — Por qué invertir (y por qué con poco dinero tienes ventaja)  ▶ PILOTO

Hola, soy Tatiana, y te doy la bienvenida a "Invertir en Bolsa con Poco Capital". Si alguna vez pensaste que la bolsa es solo para quien tiene mucho dinero, este curso va a cambiarte esa idea. Porque empezar con poco no es una desventaja: bien usado, es tu mayor ventaja.

En este primer módulo vamos a poner los cimientos. Primero verás la diferencia entre invertir y especular —dos mundos que mucha gente confunde y que les cuesta caro—. Aquí venimos a invertir: a comprar buenos negocios y darles tiempo. Luego descubrirás por qué ese tiempo, a través del interés compuesto, es el verdadero aliado de tu dinero, aunque empieces con cantidades pequeñas.

Después te voy a mostrar algo que casi nadie te cuenta: la ventaja real de ser un inversor pequeño, esa que ni Warren Buffett tiene ya. Hablaremos con total honestidad sobre invertir en un índice frente a elegir tus propias acciones —sin venderte humo—, y cerraremos definiendo tu punto de partida: tus metas, tu horizonte y cuánto riesgo puedes aguantar.

No necesitas ser experto ni tener una fortuna. Solo necesitas entender bien lo esencial y aplicarlo con paciencia. Empecemos.

---

## Cómo enchufar el video generado (intro de módulo)

El reproductor de video vive a nivel de **lección**, así que la intro del módulo se engancha en la **primera lección** de ese módulo (1.1 para el Módulo 1). Al abrir la primera lección, se reproduce la bienvenida del módulo.

1. Genera el video en el servicio de avatar y expórtalo 16:9, `.mp4` (H.264).
2. Cópialo a `assets/video/` con nombre claro: `inv-mod1.mp4`.
3. Añade el `videoUrl` a la lección 1.1 (que vive en `content.js`):
   - Edita `.content/inv/mod1.json` → en la lección con `"id": "1.1"`, agrega el campo:
     `"videoUrl": "assets/video/inv-mod1.mp4"`  (opcional: `"videoPoster": "assets/video/inv-mod1.jpg"`).
   - Reejecuta `python .content/build.py` para regenerar `content.js`.
   - Regenera el bundle: `python .content/bundle.py`.
4. Verifica en el preview que la 1.1 reproduce la intro.

> Nota: si más adelante quieres que la intro aparezca en la **página del módulo** (y no en la primera lección), es un pequeño cambio de código en `course.jsx` para renderizar un video de cabecera de módulo. Dímelo y lo hago; para el piloto, engancharlo en la 1.1 no requiere tocar código.

---

## Plantilla para los demás módulos (cuando aprobemos el piloto)

Estructura de cada intro (~80 s): (1) un gancho de una frase sobre el tema del módulo; (2) qué vas a aprender, hilando las lecciones en 2-3 frases; (3) por qué te sirve / cierre motivador. Solo el Módulo 1 abre con la bienvenida al curso completo; los demás entran directo al tema.
