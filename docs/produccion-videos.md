# Producción de los 39 videos — runbook

Pasos para grabar el avatar de Tatiana y producir los videos. Las fases 0 a 2 se hacen
**una sola vez**; la fase 3 se repite por cada video.

Los guiones están en [`../.content/guiones-video/`](../.content/guiones-video/): `cava.md`,
`ingles.md` e `inversion.md`. Antes de grabar nada, comprueba que siguen bien:

```
python .content/check_guiones.py
```

---

## Fase 0 — Antes de grabar (esto es bloqueante)

1. **Firmar la autorización** de uso de imagen y voz:
   [`autorizacion-uso-imagen-y-voz.md`](autorizacion-uso-imagen-y-voz.md). Si no lo has
   revisado con un abogado, hazlo.
2. **Grabar el video de consentimiento** que exige la plataforma. Dura unos 30 segundos:
   la persona mirando a cámara, con buena luz, diciendo su nombre completo y que autoriza
   el uso de su imagen y su voz para crear un avatar digital. Sin ese video la plataforma
   no genera el clon.
3. **Crear la cuenta y elegir plan** (HeyGen, Synthesia o D-ID). Compara lo que cobran por
   minuto de video, no el precio de la suscripción: ahí está la trampa.
4. Decidir **quién es Tatiana**. Los guiones dicen "soy Tatiana" en primera persona, así que
   la persona clonada tiene que ser la que presente los tres cursos.

---

## Fase 1 — Grabar el material fuente (aquí se decide la calidad)

Todo lo demás depende de esta grabación. Si la fuente es mala, el avatar sale mal y no hay
forma de arreglarlo después.

**Equipo mínimo**

- Micrófono cerca de la boca. **El audio importa más que el video**: una voz clonada con eco
  arruina el resultado aunque la imagen sea perfecta.
- Luz suave de frente (una ventana sin sol directo, o un aro de luz). Nada de luz lateral
  dura: crea sombras que el modelo interpreta como rasgos.
- Trípode o apoyo fijo. Cámara a la altura de los ojos.
- Fondo liso y sin movimiento.

**Qué grabar**

- 3–5 minutos útiles para un avatar estándar (10–20 min si quieres uno profesional).
- Habla despacio y articulando, con expresividad natural. Una lectura plana produce un
  avatar plano y robótico.
- Graba frases de varios tipos: afirmaciones, preguntas, enumeraciones. El modelo aprende
  tu rango.
- Deja 1–2 minutos de pausas y gestos naturales mirando a cámara.
- Puedes usar como texto la bienvenida de `cava.md`: te sirve de ensayo y de material.

**Evita**

- Gafas con reflejo, ropa de rayas finas o cuadros (el muaré confunde a los modelos).
- Girar la cabeza fuera de plano, taparte la boca con la mano.
- Tomas con tos, ruido de fondo o el móvil vibrando.

**Comprueba antes de subir**

- [ ] 1080p o más, horizontal 16:9
- [ ] Audio sin eco ni ruido de fondo
- [ ] La cara se ve nítida y bien iluminada de frente
- [ ] No hay cortes ni movimientos bruscos de cámara

---

## Fase 2 — Crear el avatar

1. Sube el material y pasa la verificación de identidad.
2. Clona la voz por separado si la plataforma lo permite (y compara: a veces la clonación de
   ElevenLabs suena mejor en español).
3. **Antes de producir nada en serie**, genera una frase de prueba de 10 segundos y
   escúchala con auriculares. Si la voz no suena a la persona, para aquí: no sigas
   produciendo 39 videos con una voz que no convence.

---

## Fase 3 — Producir el piloto (una sola vez, antes de comprometerte con 39)

El piloto son **2 videos**: la bienvenida del curso de Cava y la intro del módulo 1. Los dos
están marcados `▶ PILOTO` en `cava.md`.

**Al pegar el guion en la plataforma**

- Pega **solo el texto del guion**. No pegues el encabezado del archivo, ni el marcador
  `▶ PILOTO`, ni los `---`.
- **Quita el formato Markdown**: los `*asteriscos*` de las cursivas y los `**dobles**` de
  las negritas se leen como pausas raras o se pronuncian. Pega texto limpio.
- Revisa la pronunciación antes de exportar (apéndice A).
- Baja un poco la velocidad si la plataforma lo permite: estos guiones son densos.

**Exportación**

- 16:9, `.mp4`, H.264.
- Exporta además **un fotograma** como `.jpg` (el póster). Sin póster el reproductor se ve
  negro hasta que arranca.
- Nombres exactos:

| Video | Archivo | Póster |
|---|---|---|
| Bienvenida de Cava | `cava-bienvenida.mp4` | `cava-bienvenida.jpg` |
| Intro del módulo 1 | `cava-1-1.mp4` | `cava-1-1.jpg` |

---

## Fase 4 — Enchufarlo en la app

1. Copia los archivos a `assets/video/`.
2. **Intro del módulo 1**: añádela a la lección 1.1 en `.content/mod1.json`.

```json
{
  "id": "1.1",
  "videoTime": "01:25 / 01:25",
  "videoUrl": "assets/video/cava-1-1.mp4",
  "videoPoster": "assets/video/cava-1-1.jpg",
  "body": [ ... ]
}
```

3. **Bienvenida del curso**: se declara en `data.js`, dentro del curso de Cava.

```js
introVideo: "assets/video/cava-bienvenida.mp4",
```

4. Regenera y verifica:

```
python .content/build.py        # valida y regenera content.js
python .content/bundle.py       # regenera el HTML de un solo archivo
python .content/validate.py --videos   # debe decir: intros de módulo 1/12, bienvenida lista
```

El validador comprueba que los archivos **existan de verdad**. Un `videoUrl` roto da un
reproductor en negro sin ningún error visible.

---

## Fase 5 — Decidir si se producen los otros 37

Antes de seguir, responde con honestidad estas cuatro preguntas sobre el piloto:

1. **¿La voz suena a la persona?** Si no, no sigas: no vas a mejorar con el volumen.
2. **¿Aguanta 70 segundos sin resultar incómodo?** Pásaselo a alguien que no sepa que es un
   avatar y pregúntale después. Si lo notó raro desde el segundo 10, el formato no funciona.
3. **¿Cuánto costó y cuánto tardó?** Multiplícalo por 39.
4. **¿Merece la pena frente a grabar con voz real?** Esta es la pregunta importante: en las
   lecciones de gráficos de Cava, una captura de pantalla con tu voz explica mejor y cuesta
   menos. El avatar es para enmarcar, no para enseñar conteo de ondas.

Si las respuestas son buenas, produce **por tandas de un módulo (12 videos)**, revisando
cada tanda. Si no, quédate con el avatar para el bumper de 10 s y pasa a voz real + capturas.

---

## Apéndice A — Glosario de pronunciación

Estos guiones están llenos de nombres extranjeros y siglas. La mayoría de los TTS en español
los pronuncia mal, y **es lo primero que delata que el presentador es un avatar**. Escúchalos
en la frase de prueba y corrígelos en la plataforma (suelen permitir escribir la fonética).

| Término | Debería sonar | Riesgo típico |
|---|---|---|
| Elliott | *É-liot* | "El-liott" deletreado |
| Wyckoff | *Uái-kof* | "Ui-cóf" o "guay-cof" |
| Donchian | *Dón-chian* | "Don-quián" |
| Fibonacci | *Fi-bo-ná-chi* | "Fi-bo-ná-ki" |
| Graham | *Gré-am* | "Grajam" |
| Buffett | *Bá-fet* | "Bu-fett" |
| Lynch | *Linch* | "Lin-ktch" |
| Greenblatt | *Grín-blat* | "Gre-en-blatt" |
| Ogden | *Óg-den* | "Og-dén" |
| Ghio | *Yío* | "Gui-o" o "Gi-o" |
| Cava | *Cá-va* | correcto, pero comprueba el apellido completo |
| MACD | *mac-dí* | "m-a-c-d" deletreado |
| RSI | *erre-ese-i* | "rsi" como palabra |
| CCI | *ce-ce-i* | "cci" como palabra |
| ADX | *a-de-equis* | "adx" como palabra |
| VIX | *bics* | "víx" con x fuerte |
| FED | *fed* | "efe-e-de" |
| BCE | *be-ce-e* | "bce" como palabra |
| BoJ | *be-o-yota* | "boy" o "boj" |
| M2 | *eme-dos* | "metro cuadrado" |
| ETF | *e-te-efe* | "etf" como palabra |
| gap | *gap* | "yap" |
| drawdown | *dró-daun* | "drau-don" |
| backtesting | *bac-testin* | "bact-esting" |
| spin-off | *espín-of* | "spin of" |
| Confusión de Confusiones | español | es un título de 1688; verifica que no lo lea raro |

---

## Apéndice B — Errores típicos al producir

- **Pegar el Markdown.** Los asteriscos se leen. Pega texto limpio.
- **Frases demasiado largas.** El avatar acelera y pierde la entonación. Si una frase no la
  dirías de un tirón, pártela en dos en la plataforma.
- **Enumerar con "Uno: ... Dos: ..."** sale en tono plano y monótono. Si suena mal, cambia la
  enumeración en el guion por frases seguidas.
- **No revisar la pronunciación** antes de exportar. Es el error que más se nota.
- **Exportar sin póster.** El reproductor se queda en negro hasta que empieza el video.
- **Subir el video con el nombre equivocado.** El validador no lo detecta (solo comprueba que
  el archivo exista), pero después no sabrás qué video es cuál.
