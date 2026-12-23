# Videos con MiniMax (Hailuo 3) — cómo sería

Consultado el 23 de diciembre de 2026. Los precios y límites cambian: verifica en la
página oficial antes de pagar.

## Qué es MiniMax H3 (Hailuo 3)

- Genera **video con audio nativo** en una sola pasada: el personaje habla y el
  movimiento de la boca va con la voz. Hasta 2K.
- **R2V (referencia a video)**: acepta hasta ~9 imágenes de referencia, y audio/video
  de referencia (rostro, ropa, voz).
- **Clips de máximo ~15 segundos** por generación.
- Voz: tiene diseño de voz y clonación de voz (≈ 9,90 CNY por voz).
- Precio aproximado: **768p ≈ $0,047/s**, **2K ≈ $0,08–0,10/s** (planes de suscripción;
  el de $14,99/mes da ~84 s de 2K). API: ~$0,07/s.

Fuentes: [MiniMax H3 explicado](https://minimax3.com/blog/what-is-minimax-h3-hailuo-3),
[planes Hailuo](https://hailuoai.video/zh-Intl/subscribe),
[precios API](https://platform.minimax.io/docs/llms-full.txt),
[MiniMax H3 open source](https://www.minimax.cn/news/minimax-h3-open-source).

## Lo que implica para nuestros 39 guiones

Un guion de modulo tiene ~200 palabras ≈ 80 s. **No cabe en una sola generación de
H3** (máximo ~15 s). Hay que partirlo en 5–6 clips y empalmarlos:

```
guion de 80 s → 5-6 clips de ~13 s → 5-6 generaciones R2V → empalmar con ffmpeg
```

Riesgos:
- Que la cara, la ropa o la luz cambien entre clips (mitigable con las imágenes de
  referencia; hay que revisarlo).
- Que el lip-sync en español no sea perfecto (hay reportes de peor resultado en otros
  idiomas que en inglés).
- Que el modelo añada o se coma palabras: hay que comprobar el texto contra el guion.
- Pronunciación de los nombres: Elliott, Wyckoff, Fibonacci, BoJ, M2… (ver el
  glosario de `produccion-videos.md`).

## ¿MiniMax o un avatar dedicado (HeyGen / Synthesia)?

| | MiniMax H3 | HeyGen / Synthesia |
|---|---|---|
| Precio por segundo | ~$0,05–0,10 | por suscripción / créditos |
| Personaje | se diseña (sintético) | avatar fijo, o clon de persona real |
| Consistencia entre clips | hay que trabajarla (referencias) | muy alta (avatar fijo) |
| Duración por toma | ~15 s → hay que empalmar | 80 s del tirón |
| Consentimiento | no hay persona real | sí, si se clona a alguien |
| Control del guion | aproximado | exacto (texto a voz) |

**Recomendación:** probar **el piloto con MiniMax** (1 guion) porque permite un
personaje sintético —no expone a nadie— y es barato. Si la consistencia falla, el
plan B es un avatar dedicado.

## Piloto paso a paso (1 guion: intro del Módulo 1 de Cava)

1. **Crear el personaje**: una imagen frontal, fondo liso, luz pareja. Guárdala como
   referencia. Exporta 2–3 variaciones (plano medio y primer plano).
2. **Voz**: elige una voz del catálogo (o diseña una) y guárdala como referencia de
   audio. No clones una voz real sin la autorización de `docs/autorizacion-...`.
3. **Partir el guion** en 5–6 trozos de una o dos frases (por pausas naturales), cada
   uno ≤ ~13 s. En R2V usa la imagen y el audio de referencia en todos los clips.
4. **Generar** cada clip. Revisa: misma cara, misma voz, mismo encuadre.
5. **Empalmar** con ffmpeg (`-f concat`) → `cava-1-1.mp4` (16:9, H.264).
6. **Exportar un fotograma** → `cava-1-1.jpg` (póster).
7. Enchufarlo: `python .content/build.py` → `bundle.py` → `validate.py --videos`.

Coste estimado de los 39 videos: ~3.120 s → **≈ $150 (768p) – $320 (2K)**.

## Y lo que no cambia

**Los videos no bloquean el lanzamiento.** El curso completo funciona con texto,
quizzes y progreso. El orden sensato es: lanzar → probar el piloto de video → luego
producir los 39.
