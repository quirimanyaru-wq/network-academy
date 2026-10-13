# assets/video

Aquí van los videos de los cursos. **El plan de producción y los guiones están en
[`.content/guiones-video/README.md`](../../.content/guiones-video/README.md).**

## Convención de nombres

| Tipo | Nombre | Ejemplo |
|---|---|---|
| Bienvenida del curso | `<curso>-bienvenida.mp4` | `cava-bienvenida.mp4` |
| Intro de módulo | `<curso>-<modulo>-<leccion>.mp4` | `cava-3-1.mp4` (intro del módulo 3, va en la 3.1) |

Prefijos: `cava` (Especulación en Bolsa — El Método Cava), `eng` (Inglés Básico),
`inv` (Invertir en Bolsa con Poco Capital).

Cada video necesita también su **póster**: un fotograma exportado como `.jpg` con el
mismo nombre (`cava-3-1.jpg`). Sin póster el reproductor se ve negro hasta que arranca.

## Formato de exportación

- 16:9 horizontal, `.mp4` con códec H.264 y audio AAC.
- 1080p mínimo.

## Estado actual

- `tata-intro.mp4` — **bumper de 10 segundos** (1280×720, 24 fps, con audio). Es una
  cortinilla de entrada para los montajes, **no es el video de ninguna lección** y no
  está referenciado desde el contenido. Se conserva para usarlo al editar los videos
  reales.
- **Ningún video de curso o de módulo está producido todavía.** El estado real, siempre
  al día: `python .content/validate.py --videos`.

## Verificación

El validador comprueba que cada `videoUrl` y `videoPoster` declarado en el contenido
apunte a un archivo que **exista de verdad**. Un `videoUrl` roto da un reproductor en
negro sin ningún error visible, que es justo el tipo de fallo silencioso que este
proyecto ya se comió dos veces.
