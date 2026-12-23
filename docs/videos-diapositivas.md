# Videos de diapositivas narrados (formato ligero)

Es el formato elegido para **no depender del límite de ~15 s de los generadores
de video con IA** y poder producir los 39 videos en minutos.

## Qué es

Un video de 1920×1080 que muestra el guion del módulo en tarjetas (texto grande,
marca de la academia) con la narración de una voz sintética (edge-tts).

- No hay avatar: es texto + voz. El badge del reproductor dice **"Voz IA"**.
- Duración ≈ la del guion (75–90 s).
- Un archivo por intro: `assets/video/<curso>-<modulo>-1.mp4` + `.jpg` de póster.

## Generarlo

```bash
python .content/video_slides.py cava 1        # módulo 1 de Cava → cava-1-1.mp4
python .content/video_slides.py cava --all     # los 12 módulos + bienvenida
python .content/video_slides.py ingles 3       # módulo 3 de Inglés → eng-3-1.mp4
```

Requiere **Pillow**, **edge-tts** y **ffmpeg/ffprobe** (ya instalados). Si edge-tts
empieza a dar 403 en el handshake, actualízalo (`python -m pip install -U edge-tts`).

Voz por defecto: `es-CO-SalomeNeural` (colombiana). Se puede cambiar con
`--voice es-CO-GonzaloNeural`.

## Cómo funciona

1. Lee el guion desde `.content/guiones-video/<curso>.md` (sección `## Módulo N — …`).
2. Parte el texto en tarjetas (≤32 palabras o 260 caracteres).
3. Dibuja cada tarjeta con Pillow (fondo navy, acento naranja, número de página).
4. Narra cada tarjeta con edge-tts (duración real del audio → duración del clip).
5. Monta todo con ffmpeg (H.264 + AAC).

## Dos problemas que ya quedaron resueltos (si tocas el generador, no los rompas)

- **El demuxer concat con `-c copy` duplicaba la duración del audio AAC** (174 s de
  audio para 87 s de vídeo). Se usa el **filtro concat** (`-filter_complex ... concat`),
  que re-encoda y normaliza los timestamps.
- **El silencio de la tarjeta final** iba en un `.mp3` con códec AAC y fallaba.
  Ahora va en `.wav` (pcm_s16le).

## Después de generar: enchufar el video

En el JSON del módulo, en la primera lección del módulo —para el módulo 1 de Cava
es la 1.1—:

```json
"videoTime": "01:27 / 01:27",
"videoUrl": "assets/video/cava-1-1.mp4",
"videoPoster": "assets/video/cava-1-1.jpg",
```

y luego:

```bash
python .content/build.py --strict
python .content/validate.py --videos
python .content/bundle.py
```

El validador comprueba que los archivos existan.

## Piloto hecho

`cava-1-1.mp4` — 87 s, 10 tarjetas + título + cierre, narración es-CO.
Es la intro del **Módulo 1 — Fundamentos: el oficio y el sistema**, enganchada en
la lección 1.1.
