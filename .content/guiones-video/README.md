# Guiones de video — pipeline

## La decisión tomada

**39 videos en total, narrados todos por Tatiana** (el avatar de IA):

| Video | Cuántos | Duración | Dónde vive en la app |
|---|---|---|---|
| Bienvenida del curso | 3 | 100–120 s | Botón **"Ver tráiler"** de la página del curso |
| Intro de módulo | 36 | 75–90 s | Primera lección de cada módulo |

**No hay video por lección.** Serían 169 videos y multiplicaría por cinco el coste sin
aportar nada: el video enmarca y motiva, el texto de la lección enseña. La única
excepción son las lecciones que explican gráficos en el curso de Cava: ahí conviene
**captura de pantalla** (TradingView) y no un busto parlante, porque lo que hay que ver
son las medias, el MACD y el conteo de ondas.

**Tatiana narra en español.** En el curso de inglés sus intros son comentario en español
sobre lo que vas a aprender; **no son el modelo de pronunciación**. El modelo lo dan
voces nativas dentro de las lecciones. Clonar una voz con acento colombiano para
enseñar inglés sería enseñar el acento.

## Guiones disponibles

| Archivo | Curso | Contenido |
|---|---|---|
| `cava.md` | Especulación en Bolsa — El Método Cava | Bienvenida + 12 intros de módulo |
| `ingles.md` | Inglés Básico — 850 palabras | Bienvenida + 12 intros de módulo |
| `inversion.md` | Invertir en Bolsa con Poco Capital | Bienvenida + 12 intros de módulo |

Estado real de la producción (qué video existe ya y cuál falta):

```
python .content/validate.py --videos
```

## Cómo enchufar un video ya generado

Todas las lecciones viven en `.content/**/mod*.json`. **No hay contenido inline en
`data.js`.**

1. Exporta del servicio de avatar: 16:9, `.mp4` H.264.
2. Cópialo a `assets/video/` con el nombre `<curso>-<leccion>.mp4`:
   - Intro de módulo 3 de Cava → va en la lección 3.1 → `cava-3-1.mp4`
   - Bienvenida del curso de Inversión → `inv-bienvenida.mp4`
3. Exporta también un fotograma bonito como `.jpg` con el mismo nombre.
4. Añade los campos en el JSON de esa lección:

```json
{
  "id": "3.1",
  "videoUrl": "assets/video/cava-3-1.mp4",
  "videoPoster": "assets/video/cava-3-1.jpg",
  "videoTime": "01:22 / 01:22",
  "body": [ ... ]
}
```

5. Regenera y verifica:

```
python .content/build.py      # valida y regenera content.js
python .content/bundle.py     # regenera el HTML de un solo archivo
python .content/validate.py   # comprueba que los archivos existan de verdad
```

El validador comprueba que `videoUrl` y `videoPoster` apunten a archivos que **existan**.
Un videoUrl roto da un reproductor en negro sin ningún error visible.

## Antes de grabar: consentimiento

El avatar es un clon de una persona real. Dos cosas que hay que tener resueltas antes de
tocar una plataforma:

1. **Consentimiento técnico**: HeyGen y Synthesia exigen que la persona grabe un video
   de consentimiento mirando a cámara, diciendo su nombre y autorizando el uso. Sin ese
   video no hay avatar.
2. **Consentimiento legal**: en Colombia la imagen y la voz son derecho a la propia
   imagen (Art. 15 CP) y la voz tratada biométricamente es dato sensible (Ley 1581). Hace
   falta autorización expresa, informada y **por escrito**, con alcance, plazo y forma de
   revocarla. Hay un borrador listo para firmar en
   [`docs/autorizacion-uso-imagen-y-voz.md`](../../docs/autorizacion-uso-imagen-y-voz.md).

## Transparencia (no es opcional)

Todo video con avatar de IA debe decir que lo es: en el propio video o, como mínimo, en
la descripción. YouTube exige declarar el contenido sintético o alterado. Y en un curso
de bolsa, un presentador sintético sin anunciar es justo el tipo de afirmación que se
retiró del resto del proyecto (testimonios y clientes inventados). La app ya muestra la
etiqueta **"avatar de IA"** sobre el reproductor.

## Grabar el material fuente

La calidad del avatar clonado depende casi por completo de esta grabación:

- **2–5 min** para un avatar estándar; **10–20 min** de estudio para uno profesional.
- Frontal, **ojos al objetivo** (no al teleprompter), luz suave y difusa de frente, fondo liso.
- **Audio limpio con micrófono cerca y sin eco. El audio importa más que el video**: si la
  voz clonada suena mal, el avatar se cae entero.
- Hablar **despacio y articulando**, con expresividad natural. Una grabación neutra
  produce un avatar plano y robótico.
- 1080p o más, horizontal 16:9. Sin gafas con reflejo y sin ropa rayada (el muaré
  confunde a los modelos).
- Graba también 1–2 min de pausas y gestos naturales.
