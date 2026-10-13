# Verifica los guiones de video de .content/guiones-video/.
#
# Tres comprobaciones, las tres sobre cosas que se rompen sin hacer ruido:
#
#  1. DURACIÓN. Un guion de 140 palabras produce un video de ~55 s cuando el formato
#     acordado es de 75-90 s. El avatar se graba sobre el texto, así que el largo del
#     texto ES el largo del video.
#  2. PROMESAS. Ningún guion puede prometer resultados ("vas a ganar", plazos
#     garantizados) ni anunciar cosas que no existen (PDFs, certificados). En un curso
#     de bolsa no es estilo: es una afirmación que no se puede sostener.
#  3. FIDELIDAD. Todo nombre propio y toda cifra de un guion debe existir en el contenido
#     real de ese curso. Es lo que impide que un guion "invente" un autor, un dato o un
#     concepto que las lecciones no enseñan.
#
# Uso: python .content/check_guiones.py
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from validate import extract_array, load_lessons  # noqa: E402

try:
    sys.stdout.reconfigure(encoding='utf-8')  # la consola de Windows es cp1252
except Exception:
    pass

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIR = os.path.join(ROOT, '.content', 'guiones-video')

# Rangos de palabras aceptados por tipo de guion.
RANGOS = {'bienvenida': (260, 320), 'modulo': (185, 235)}

# archivo de guion -> (constante del temario en data.js, subcarpeta de contenido)
CURSOS = {
    'cava.md': ('CAVA_MODULES', ''),
    'ingles.md': ('INGLES_MODULES', 'eng'),
    'inversion.md': ('INVERSION_MODULES', 'inv'),
}

PROHIBIDO = [
    (r'\busted\b', 'tratamiento de usted'),
    (r'\bustedes\b', 'tratamiento de usted'),
    (r'\btenés\b|\bquerés\b|\bsos\b', 'voseo'),
    (r'ganar[áa]s|multiplicar[áa]s|te har[áa] rico', 'promesa de resultados'),
    (r'rentabilidad garantizada|garantizad[oa]', 'garantía de rentabilidad'),
    (r'\b\d+\s*%\s*(anual|de rentabilidad)', 'cifra de rentabilidad'),
    (r'\bPDF\b|planilla descargable', 'recurso que no existe'),
    (r'certificado verificable', 'certificado que no existe'),
    (r'fluido en \d|en \d+ (d[íi]as|semanas|meses) hablar[áa]s', 'plazo garantizado de idioma'),
]

# Palabras capitalizadas que son español corriente: no son nombres propios.
COMUNES = {
    'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'y', 'o', 'pero', 'si', 'no',
    'que', 'como', 'cuando', 'donde', 'porque', 'para', 'con', 'sin', 'sobre', 'entre',
    'esto', 'esta', 'este', 'estos', 'estas', 'eso', 'esa', 'esos', 'esas', 'es', 'son',
    'su', 'sus', 'tu', 'tus', 'te', 'se', 'lo', 'le', 'les', 'me', 'mi', 'mis', 'nos',
    'en', 'de', 'del', 'al', 'a', 'hay', 'más', 'muy', 'ya', 'aquí', 'ahora', 'luego',
    'hola', 'soy', 'todos', 'todo', 'toda', 'nada', 'solo', 'también', 'además', 'casi',
    'antes', 'después', 'primero', 'segundo', 'tercero', 'módulo', 'módulos', 'lección',
    'lecciones', 'curso', 'vamos', 'vas', 'verás', 'aprenderás', 'empieza', 'empezar',
    'bienvenida', 'bienvenido', 'piloto', 'network', 'academy', 'claude',
}


def trocea_guiones(texto):
    """[(titulo, cuerpo, numero_de_modulo_o_None), ...]"""
    salida = []
    for p in re.split(r'^## ', texto, flags=re.M)[1:]:
        lineas = p.split('\n')
        titulo = lineas[0].strip()
        cuerpo = '\n'.join(l for l in lineas[1:] if l.strip() not in ('', '---'))
        m = re.match(r'Módulo\s+(\d+)', titulo)
        salida.append((titulo, cuerpo, int(m.group(1)) if m else None))
    return salida


def bloques_a_texto(c):
    """Todo el texto legible de una lección."""
    partes = []
    for b in c.get('body', []):
        for k in ('text', 'html', 'title', 'label', 'cite'):
            if b.get(k):
                partes.append(str(b[k]))
        if b.get('items'):
            partes.extend(str(i) for i in b['items'])
    for r in c.get('resources', []):
        partes.extend(str(r.get(k, '')) for k in ('title', 'desc'))
    for q in c.get('quiz', []):
        partes.append(str(q.get('q', '')))
        partes.extend(str(o) for o in q.get('options', []))
        fb = q.get('feedback') or {}
        partes.extend(str(fb.get(k, '')) for k in ('good', 'bad'))
    return partes


def texto_del_curso(src, const_name, sub):
    partes = [extract_array(src, const_name) or '']
    folder = os.path.join(ROOT, '.content', sub) if sub else os.path.join(ROOT, '.content')
    contenido, _ = load_lessons(folder)
    for lid, c in contenido.items():
        partes.extend(bloques_a_texto(c))
    return ' \n '.join(partes)


def texto_del_modulo(src, const_name, sub, n):
    """Temario de ese módulo (para tener los títulos y descripciones) + su contenido."""
    body = extract_array(src, const_name) or ''
    partes = []
    m = re.search(r'\bn:\s*%d\s*,' % n, body)
    if m:
        siguiente = re.search(r'\bn:\s*%d\s*,' % (n + 1), body)
        partes.append(body[m.start():siguiente.start() if siguiente else len(body)])
    folder = os.path.join(ROOT, '.content', sub) if sub else os.path.join(ROOT, '.content')
    contenido, _ = load_lessons(folder)
    for lid, c in contenido.items():
        if lid.split('.')[0] == str(n):
            partes.extend(bloques_a_texto(c))
    return ' \n '.join(partes)


# El nombre del avatar no es un concepto del curso: aparece en los guiones a propósito.
AVATAR = {'tatiana'}

# Terminaciones verbales típicas en español: si el token acaba así, es un verbo
# capitalizado al empezar la frase, no un nombre propio.
VERBO = re.compile(r'(aremos|eremos|iremos|arás|erás|irás|amos|emos|imos|ando|iendo|arlas|erlas|irlas)$')


def candidatos(cuerpo):
    """Nombres propios y cifras que el guion afirma como hechos.

    Un nombre propio se acepta solo si aparece AL MENOS UNA VEZ a mitad de frase
    (precedido por una palabra en minúscula o una coma). Así se descartan los verbos
    capitalizados al inicio ("Trabajaremos con...", "Empezaremos por..."), que no son
    nombres propios de nada, y el informe queda con señal y no con ruido.
    """
    props = set()
    patron = re.compile(r'(?<![\wÁÉÍÓÚÑáéíóúñ])([A-ZÁÉÍÓÚÑ][a-záéíóúñ]{2,})')
    for m in patron.finditer(cuerpo):
        t = m.group(1)
        bajo = t.lower()
        if bajo in COMUNES or bajo in AVATAR or VERBO.search(bajo):
            continue
        j = m.start() - 1
        while j >= 0 and cuerpo[j] in ' \t\n"«»\'([;:-—–':
            j -= 1
        if j >= 0 and (cuerpo[j].islower() or cuerpo[j] == ','):
            props.add(t)
    nums = set(re.findall(r'\b\d{2,4}\b', cuerpo))
    return props, nums


def main():
    src = open(os.path.join(ROOT, 'data.js'), encoding='utf-8').read()
    total = 0

    for nombre, (const, sub) in CURSOS.items():
        ruta = os.path.join(DIR, nombre)
        if not os.path.exists(ruta):
            print(f'FALTA {nombre}')
            total += 1
            continue

        texto = open(ruta, encoding='utf-8').read()
        guiones = trocea_guiones(texto)
        print(f'\n=== {nombre} : {len(guiones)} guiones ===')

        curso_low = texto_del_curso(src, const, sub).lower()

        for titulo, cuerpo, n in guiones:
            palabras = len(re.findall(r"[\w'áéíóúñü-]+", cuerpo))
            lo, hi = RANGOS['bienvenida' if n is None else 'modulo']
            dentro = lo <= palabras <= hi
            if not dentro:
                total += 1
            print(f'  {"ok " if dentro else "FUERA"} {palabras:>4} palabras  {titulo[:56]}')

            if n is None:
                continue

            mod_low = texto_del_modulo(src, const, sub, n).lower()
            props, nums = candidatos(cuerpo)
            fuera, en_otro = [], []
            for t in sorted(props):
                tl = t.lower()
                if tl in mod_low:
                    continue
                (en_otro if tl in curso_low else fuera).append(t)
            for x in sorted(nums):
                if x not in mod_low and x not in curso_low:
                    fuera.append(f'cifra {x}')

            if fuera:
                print(f'      NO ESTÁ EN EL CURSO: {", ".join(fuera)}')
                total += len(fuera)
            if en_otro:
                print(f'      (viene de otro módulo: {", ".join(en_otro)})')

        # Las promesas se buscan solo en los GUIONES, no en la nota de estilo del
        # encabezado (que dice literalmente 'nunca "usted"').
        cuerpo_completo = texto[texto.index('## '):] if '## ' in texto else texto
        for pat, motivo in PROHIBIDO:
            for m in re.finditer(pat, cuerpo_completo, re.I):
                ini = max(0, m.start() - 60)
                print(f'  PROHIBIDO ({motivo}): {cuerpo_completo[ini:m.end() + 60]!r}')
                total += 1

    print()
    if total:
        print(f'{total} cosas que revisar.')
        return 1
    print('Guiones correctos: en rango, sin promesas y sin datos que el curso no respalde.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
