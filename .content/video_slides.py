#!/usr/bin/env python3
"""Genera un video de diapositivas narrado a partir de un guion de módulo.

Formato "ligero" (el recomendado para no depender del límite de 15 s de los
generadores de video con IA):
  - tarjetas con el texto del guion (1920x1080, marca de la academia)
  - narración con voz neuronal en español (edge-tts, voz es-CO-SalomeNeural)
  - un mp4 H.264 + AAC por intro de módulo, más su póster .jpg

Uso:
    python .content/video_slides.py cava 1          # módulo 1 de Cava → cava-1-1.mp4
    python .content/video_slides.py cava --all      # los 12 módulos + bienvenida
    python .content/video_slides.py cava 1 --voice es-CO-GonzaloNeural

Requiere: Pillow, edge-tts y ffmpeg/ffprobe en el PATH.
"""
import argparse
import asyncio
import os
import re
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
GUIONES = ROOT / ".content" / "guiones-video"
OUT = ROOT / "assets" / "video"

W, H = 1920, 1080

# Prefijo de archivo por curso (convención de assets/video/README.md)
PREFIJO = {"cava": "cava", "ingles": "eng", "inversion": "inv"}

# Colores de marca (mismos que --na-primary / --na-accent)
NAVY_TOP = (6, 24, 73)
NAVY_BOT = (10, 36, 99)
ACCENT = (255, 107, 53)
WHITE = (255, 255, 255)
MUTED = (143, 162, 199)

FONT_DIR = Path(os.environ.get("WINDIR", r"C:\Windows")) / "Fonts"


def font(name, size):
    for cand in (FONT_DIR / name, FONT_DIR / "segoeui.ttf"):
        try:
            return ImageFont.truetype(str(cand), size)
        except OSError:
            continue
    return ImageFont.load_default()


def limpiar_md(t):
    """Quita los marcadores de Markdown del guion: *cursivas*, **negritas**."""
    t = t.replace("**", "").replace("*", "")
    return re.sub(r"\s+", " ", t).strip()


def partir_en_tarjetas(texto, max_palabras=32, max_chars=260):
    """Dividen el guion en trozos que caben en una tarjeta y se leen de un tirón."""
    texto = limpiar_md(texto)
    frases = re.split(r"(?<=[.!?])\s+", texto)
    tarjetas, cur = [], ""
    for f in frases:
        cand = (cur + " " + f).strip()
        if cur and (len(cand.split()) > max_palabras or len(cand) > max_chars):
            tarjetas.append(cur)
            cur = f
        else:
            cur = cand
    if cur:
        tarjetas.append(cur)
    return tarjetas


def fondo():
    """Gradiente vertical navy con un círculo accent translúcido."""
    img = Image.new("RGB", (W, H))
    d = ImageDraw.Draw(img)
    for y in range(H):
        t = y / (H - 1)
        c = tuple(int(NAVY_TOP[i] + (NAVY_BOT[i] - NAVY_TOP[i]) * t) for i in range(3))
        d.line([(0, y), (W, y)], fill=c)
    capa = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dc = ImageDraw.Draw(capa)
    dc.ellipse((1440, -380, 2260, 440), fill=(255, 107, 53, 30))
    dc.ellipse((-300, 760, 300, 1360), fill=(255, 107, 53, 18))
    img = Image.alpha_composite(img.convert("RGBA"), capa).convert("RGB")
    return img


def tracked(draw, xy, texto, fnt, fill, spacing=6):
    """Texto con letter-spacing (Pillow no trae tracking)."""
    x, y = xy
    for ch in texto:
        draw.text((x, y), ch, font=fnt, fill=fill)
        x += draw.textlength(ch, font=fnt) + spacing
    return x


def envolver(draw, texto, fnt, ancho):
    palabras = texto.split()
    lineas, cur = [], ""
    for p in palabras:
        cand = (cur + " " + p).strip()
        if cur and draw.textlength(cand, font=fnt) > ancho:
            lineas.append(cur)
            cur = p
        else:
            cur = cand
    if cur:
        lineas.append(cur)
    return lineas


def tarjeta_titulo(kicker, titulo, subtitulo, ruta):
    img = fondo()
    d = ImageDraw.Draw(img)
    d.rectangle((120, 120, 184, 126), fill=ACCENT)
    tracked(d, (120, 150), kicker.upper(), font("seguisb.ttf", 27), ACCENT, spacing=4)

    y = 380
    for i, linea in enumerate(titulo.split("\n")):
        f = font("georgia.ttf", 150 if i == 0 else 92)
        d.text((120, y), linea, font=f, fill=WHITE)
        y += 160 if i == 0 else 118
    if subtitulo:
        d.text((120, y + 26), subtitulo, font=font("segoeui.ttf", 42), fill=MUTED)

    d.text((120, 980), "Network Academy", font=font("seguisb.ttf", 24), fill=MUTED)
    img.save(ruta)


def tarjeta_texto(cuerpo, kicker, pagina, total, ruta):
    img = fondo()
    d = ImageDraw.Draw(img)
    d.rectangle((120, 120, 184, 126), fill=ACCENT)
    tracked(d, (120, 150), kicker.upper(), font("seguisb.ttf", 27), ACCENT, spacing=4)

    # Ajustar el cuerpo al ancho (1500 px) y a ~600 px de alto
    size = 66
    while size > 34:
        fnt = font("segoeui.ttf", size)
        lineas = envolver(d, cuerpo, fnt, 1500)
        alto = len(lineas) * int(size * 1.45)
        if alto <= 620:
            break
        size -= 3

    y = 330
    for ln in lineas:
        d.text((120, y), ln, font=fnt, fill=WHITE)
        y += int(size * 1.45)

    d.text((120, 980), "Network Academy", font=font("seguisb.ttf", 24), fill=MUTED)
    if total:
        txt = f"{pagina} / {total}"
        d.text((W - 120 - d.textlength(txt, font=font("seguisb.ttf", 24)), 980), txt,
               font=font("seguisb.ttf", 24), fill=MUTED)
    img.save(ruta)


def tarjeta_final(titulo, subtitulo, ruta):
    img = fondo()
    d = ImageDraw.Draw(img)
    d.rectangle((120, 120, 184, 126), fill=ACCENT)
    d.text((120, 430), titulo, font=font("georgia.ttf", 96), fill=WHITE)
    d.text((120, 570), subtitulo, font=font("segoeui.ttf", 42), fill=MUTED)
    d.text((120, 980), "Network Academy", font=font("seguisb.ttf", 24), fill=MUTED)
    img.save(ruta)


async def narra(texto, ruta_mp3, voz, rate, pitch="+0Hz"):
    c = edge_tts.Communicate(texto, voz, rate=rate, pitch=pitch)
    await c.save(str(ruta_mp3))


def duracion(path):
    r = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries",
                                 "format=duration", "-of", "csv=p=0", str(path)])
    return float(r.decode().strip())


def clip(card_png, audio_mp3, segundos, out_mp4):
    """Una diapositiva con su audio, H.264/AAC a 30 fps."""
    cmd = ["ffmpeg", "-y", "-loglevel", "error",
           "-loop", "1", "-framerate", "30", "-i", str(card_png),
           "-i", str(audio_mp3),
           "-c:v", "libx264", "-tune", "stillimage", "-pix_fmt", "yuv420p",
           "-r", "30", "-c:a", "aac", "-b:a", "160k",
           "-t", f"{segundos:.2f}", "-shortest", str(out_mp4)]
    subprocess.check_call(cmd)


def lee_seccion(nombre, numero):
    """Lee `## Módulo N — ...` (o `## Bienvenida...` si numero es None)."""
    txt = (GUIONES / nombre).read_text(encoding="utf-8")
    secs = re.split(r"^## ", txt, flags=re.M)[1:]
    for s in secs:
        head, _, body = s.partition("\n")
        if numero is None:
            if head.lower().startswith("bienvenida"):
                return head.strip(), body.strip()
        else:
            m = re.match(r"Módulo\s+(\d+)\s+—\s*(.+)", head.strip())
            if m and int(m.group(1)) == numero:
                return m.group(2).strip(), body.strip()
    raise SystemExit(f"No encontré el módulo {numero} en {nombre}")


def genera(curso, numero, voz, rate, tmpbase, pitch="+0Hz"):
    nombre = f"{curso}.md"
    titulo_mod, cuerpo = lee_seccion(nombre, numero)

    if numero is None:
        kicker = "Especulación en Bolsa — El Método Cava" if curso == "cava" else curso
        titulo = "Bienvenida al curso"
        tts_titulo = f"Bienvenida al curso. {titulo_mod}"
    else:
        kicker = ("Especulación en Bolsa — El Método Cava" if curso == "cava" else curso)
        titulo = f"Módulo {numero} — {titulo_mod}"
        tts_titulo = f"Módulo {numero}. {titulo_mod}."

    tarjetas = partir_en_tarjetas(cuerpo)
    total = len(tarjetas)
    tmp = Path(tmpbase); tmp.mkdir(parents=True, exist_ok=True)

    # Título + cada tarjeta + final
    with open(tmp / "partes.txt", "w", encoding="utf-8") as f:
        pass

    trozos = []  # (png, mp3, texto para tts o None)

    p0 = tmp / "00_titulo.png"
    tarjeta_titulo(kicker, (("Bienvenida al curso" if numero is None else f"Módulo {numero}") + "\n" + titulo_mod),
                   kicker, p0)
    trozos.append([p0, tts_titulo])

    for i, t in enumerate(tarjetas, 1):
        p = tmp / f"{i:02d}.png"
        tarjeta_texto(t, f"Módulo {numero} · {titulo_mod}" if numero else "Bienvenida", i, total, p)
        trozos.append([p, t])

    pfin = tmp / "99_final.png"
    tarjeta_final("Sigue en la lección", ("1.1" if numero in (None, 1) else f"{numero}.1") +
                  " · " + (titulo_mod if numero else ""), pfin)
    trozos.append([pfin, None])

    clips = []
    for i, (png, texto) in enumerate(trozos):
        if texto:
            audio = tmp / f"audio_{i:02d}.mp3"
            asyncio.run(narra(texto, audio, voz, rate, pitch))
            dur = duracion(audio) + 0.45
        else:
            # tarjeta final muda: 2,5 s de silencio (WAV: AAC dentro de .mp3 es inválido)
            audio = tmp / f"audio_{i:02d}.wav"
            subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi",
                                   "-i", "anullsrc=r=48000:cl=stereo", "-t", "2.5",
                                   "-c:a", "pcm_s16le", str(audio)])
            dur = 2.5
        c = tmp / f"clip_{i:02d}.mp4"
        clip(png, audio, dur, c)
        clips.append(c)

    if numero is None:
        nombre_out = f"{PREFIJO[curso]}-bienvenida"
    else:
        nombre_out = f"{PREFIJO[curso]}-{numero}-1"

    out_mp4 = OUT / f"{nombre_out}.mp4"
    out_jpg = OUT / f"{nombre_out}.jpg"

    # OJO: el demuxer concat con -c copy duplicaba la duración de la pista AAC
    # (audio 174 s para 87 s de vídeo). El filtro concat re-encoda y normaliza los
    # timestamps: es la forma fiable.
    cmd = ["ffmpeg", "-y", "-loglevel", "error"]
    for c in clips:
        cmd += ["-i", str(c)]
    filtro = "".join(f"[{i}:v][{i}:a]" for i in range(len(clips)))
    filtro += f"concat=n={len(clips)}:v=1:a=1[v][a]"
    cmd += ["-filter_complex", filtro, "-map", "[v]", "-map", "[a]",
            "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k",
            str(out_mp4)]

    subprocess.check_call(cmd)
    Image.open(p0).convert("RGB").save(out_jpg, quality=88)

    return out_mp4, out_jpg, duracion(out_mp4)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("curso", choices=list(PREFIJO))
    ap.add_argument("modulo", nargs="?", type=int)
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--bienvenida", action="store_true")
    ap.add_argument("--voice", default="es-CO-SalomeNeural")
    ap.add_argument("--rate", default="-4%")
    ap.add_argument("--pitch", default="+0Hz")
    args = ap.parse_args()

    OUT.mkdir(parents=True, exist_ok=True)
    tmpbase = Path(os.environ.get("TEMP", "/tmp")) / "na-video-slides"

    hechos = []
    if args.all:
        for n in range(1, 13):
            p,_,d = genera(args.curso, n, args.voice, args.rate, tmpbase / f"{args.curso}-{n}", args.pitch)
            hechos.append((p.name, round(d,1)))
        p,_,d = genera(args.curso, None, args.voice, args.rate, tmpbase / f"{args.curso}-welcome", args.pitch)
        hechos.append((p.name, round(d,1)))
    elif args.bienvenida:
        p,_,d = genera(args.curso, None, args.voice, args.rate, tmpbase / f"{args.curso}-welcome", args.pitch)
        hechos.append((p.name, round(d,1)))
    elif args.modulo:
        p,_,d = genera(args.curso, args.modulo, args.voice, args.rate, tmpbase / f"{args.curso}-{args.modulo}", args.pitch)
        hechos.append((p.name, round(d,1)))
    else:
        ap.error("indica un módulo, --all o --bienvenida")

    for n, d in hechos:
        print(f"  {n}  {d}s")


if __name__ == "__main__":
    main()
