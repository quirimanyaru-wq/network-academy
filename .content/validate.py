# Valida el contenido de las lecciones contra el temario declarado en data.js.
#
# Nace de dos bugs reales que pasaron desapercibidos durante meses porque nadie
# comprobaba nada:
#   1. 31 citas y 2 prompts del curso de inglés guardaban su texto en `html`,
#      pero el componente leía solo `text` -> se renderizaban en blanco.
#   2. 63 recursos usaban iconos que no existen en `Icon` (que devuelve null en
#      silencio) -> salían sin icono.
# Los dos eran invisibles: no hay error, simplemente falta contenido en pantalla.
#
# Uso:
#   python .content/validate.py            # informe, exit 1 solo si hay ERROR
#   python .content/validate.py --strict   # exit 1 también si hay AVISO
#
# Se puede importar: build.py lo usa para no generar un content.js roto.
import json
import os
import re
import sys
import glob

# Tipos de bloque que sabe pintar LessonBody() en lesson.jsx, con las claves que
# el renderizador lee de verdad para cada uno.
BLOCK_RULES = {
    "h2":         (("text",), "text"),
    "p":          (("text", "html"), "text o html"),
    "blockquote": (("text", "html"), "text o html"),
    "ul":         (("items",), "items"),
    "callout":    (("text", "html"), "text o html"),
    "prompt":     (("text", "html"), "text o html"),
}


def extract_array(src, const_name):
    """Devuelve el texto del array `const <nombre> = [ ... ]` de data.js.

    Recorre caracteres para no confundirse con corchetes dentro de cadenas
    (las descripciones llevan HTML y signos de puntuación).
    """
    m = re.search(r'const\s+' + re.escape(const_name) + r'\s*=\s*\[', src)
    if not m:
        return None
    i = src.index('[', m.start())
    depth = 0
    j = i
    quote = None
    while j < len(src):
        ch = src[j]
        if quote:
            if ch == '\\':
                j += 2
                continue
            if ch == quote:
                quote = None
            j += 1
            continue
        if ch in '"\'`':
            quote = ch
            j += 1
            continue
        if ch == '[' or ch == '{':
            depth += 1
        elif ch == ']' or ch == '}':
            depth -= 1
            if depth == 0 and ch == ']':
                return src[i:j + 1]
        j += 1
    return None


def declared_lessons(src, const_name):
    """Ids de lección declarados en el temario de un curso, en orden."""
    body = extract_array(src, const_name)
    if body is None:
        return None
    vistos = []
    for m in re.finditer(r'id:\s*"(\d+\.\d+)"', body):
        if m.group(1) not in vistos:
            vistos.append(m.group(1))
    return vistos


def icon_names(components_path):
    """Nombres de icono que reconoce el componente Icon."""
    try:
        s = open(components_path, encoding='utf-8').read()
    except OSError:
        return None
    return set(re.findall(r'case\s+"([a-z0-9-]+)":', s))


def course_const_map(src):
    """Lee el registro COURSE_MODULES para no duplicar la lista de cursos."""
    m = re.search(r'const\s+COURSE_MODULES\s*=\s*\{(.*?)\}', src, re.S)
    if not m:
        return {}
    return dict(re.findall(r'"([^"]+)"\s*:\s*([A-Z_]+)', m.group(1)))


def load_lessons(folder):
    """Carga los JSON de módulo de una carpeta -> {lesson_id: contenido}."""
    out = {}
    dups = []
    for p in sorted(glob.glob(os.path.join(folder, 'mod*.json'))):
        try:
            data = json.load(open(p, encoding='utf-8'))
        except json.JSONDecodeError as e:
            raise SystemExit(f"JSON inválido en {p}: {e}")
        for l in data.get('lessons', []):
            lid = l.get('id')
            if lid in out:
                dups.append((lid, os.path.basename(p)))
            out[lid] = {k: l[k] for k in ('videoTime', 'videoUrl', 'videoPoster', 'body', 'resources', 'quiz') if k in l}
    return out, dups


def sort_key(lid):
    try:
        a, b = lid.split('.')
        return (int(a), int(b))
    except ValueError:
        return (9999, 0)


def validate(root, courses, strict=False):
    """courses: lista de (course_id, const_name, subcarpeta).

    Devuelve (errores, avisos, resumen).
    """
    errors, warns = [], []
    resumen = []

    data_path = os.path.join(root, 'data.js')
    src = open(data_path, encoding='utf-8').read()
    icons = icon_names(os.path.join(root, 'components.jsx'))

    # Guarda contra la regresión que motivó la migración a una sola fuente:
    # si alguien vuelve a pegar contenido dentro del temario de data.js,
    # ese contenido dejará de estar en content.js y no lo verá nadie.
    if re.search(r'content:\s*\{', src):
        errors.append("data.js vuelve a tener contenido inline (`content: {`). "
                      "Muévelo a .content/**/mod*.json y regenera: es el único pipeline.")

    for cid, const_name, sub in courses:
        folder = os.path.join(root, '.content', sub) if sub else os.path.join(root, '.content')
        etiqueta = f"[{cid}]"

        if not os.path.isdir(folder):
            errors.append(f"{etiqueta} no existe la carpeta {folder}")
            continue

        declaradas = declared_lessons(src, const_name)
        if declaradas is None:
            errors.append(f"{etiqueta} no encontré `const {const_name} = [` en data.js")
            continue

        contenido, dups = load_lessons(folder)
        for lid, archivo in dups:
            errors.append(f"{etiqueta} lección {lid} duplicada en {archivo}")

        faltan = [l for l in declaradas if l not in contenido]
        sobran = [l for l in contenido if l not in declaradas]
        for lid in faltan:
            warns.append(f"{etiqueta} lección {lid} está en el temario pero NO tiene contenido")
        for lid in sobran:
            warns.append(f"{etiqueta} lección {lid} tiene contenido pero no está en el temario")

        n_bloques = n_quiz = n_recursos = 0
        sin_quiz = []

        for lid in sorted(contenido, key=sort_key):
            c = contenido[lid]
            prefix = f"{etiqueta} {lid}"

            # Comprobación que faltaba: un videoUrl o un videoPoster roto dan un
            # reproductor en negro sin ningún error visible.
            for campo in ('videoUrl', 'videoPoster'):
                if campo in c:
                    rel = str(c[campo]).replace('/', os.sep)
                    if not rel.startswith(('http://', 'https://')) and not os.path.exists(os.path.join(root, rel)):
                        errors.append(f"{prefix} {campo} apunta a un archivo que no existe: {c[campo]}")

            body = c.get('body')
            if not body:
                errors.append(f"{prefix} no tiene `body`: la lección se vería vacía")
                continue
            if not isinstance(body, list):
                errors.append(f"{prefix} `body` no es una lista")
                continue

            for k, b in enumerate(body):
                n_bloques += 1
                tipo = b.get('type')
                regla = BLOCK_RULES.get(tipo)
                if not regla:
                    errors.append(f"{prefix} bloque {k}: tipo desconocido {tipo!r}")
                    continue
                claves, lee = regla
                if not any(b.get(x) for x in claves):
                    errors.append(
                        f"{prefix} bloque {k} ({tipo}): LessonBody lee {lee} y el bloque no trae ninguna "
                        f"de esas claves -> se renderiza VACÍO (trae: {sorted(b.keys())})")
                if tipo == 'ul':
                    items = b.get('items')
                    if not isinstance(items, list) or not items:
                        errors.append(f"{prefix} bloque {k} (ul): `items` debe ser una lista no vacía")
                    elif not all(isinstance(x, str) and x.strip() for x in items):
                        errors.append(f"{prefix} bloque {k} (ul): hay items vacíos o que no son texto")

            quiz = c.get('quiz') or []
            if not quiz:
                sin_quiz.append(lid)
            for qi, q in enumerate(quiz):
                n_quiz += 1
                if not q.get('q'):
                    errors.append(f"{prefix} pregunta {qi + 1}: falta el enunciado `q`")
                opts = q.get('options')
                if not isinstance(opts, list) or len(opts) < 2:
                    errors.append(f"{prefix} pregunta {qi + 1}: `options` debe tener al menos 2 opciones")
                    continue
                correct = q.get('correct')
                if not isinstance(correct, int) or not (0 <= correct < len(opts)):
                    errors.append(f"{prefix} pregunta {qi + 1}: `correct`={correct!r} fuera de rango")
                fb = q.get('feedback') or {}
                if not fb.get('good') or not fb.get('bad'):
                    errors.append(f"{prefix} pregunta {qi + 1}: falta feedback.good o feedback.bad "
                                  f"(el quiz lo muestra al responder)")

            for ri, r in enumerate(c.get('resources') or []):
                n_recursos += 1
                for campo in ('title', 'desc', 'icon'):
                    if not r.get(campo):
                        errors.append(f"{prefix} recurso {ri + 1}: falta `{campo}`")
                ic = r.get('icon')
                if icons and ic and ic not in icons:
                    errors.append(f"{prefix} recurso {ri + 1}: el icono {ic!r} no existe en Icon "
                                  f"-> se renderiza sin icono")
                # Un recurso sin `url` es un marcador de posición, y la app lo dice
                # con una etiqueta. Si trae `url`, tiene que ser un enlace usable.
                url = r.get('url')
                if url is not None:
                    if not isinstance(url, str) or not url.startswith(('http://', 'https://')) or ' ' in url:
                        errors.append(f"{prefix} recurso {ri + 1}: `url` no es una URL http(s) válida: {url!r}")

        resumen.append({
            'curso': cid,
            'declaradas': len(declaradas),
            'con_contenido': len(contenido),
            'bloques': n_bloques,
            'quiz': n_quiz,
            'recursos': n_recursos,
            'sin_quiz': sin_quiz,
        })

    return errors, warns, resumen


def main():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    src = open(os.path.join(root, 'data.js'), encoding='utf-8').read()

    # Mapa curso -> constante del temario, igual que en build.py.
    consts = course_const_map(src)
    default_consts = {
        'especulacion-cava': 'CAVA_MODULES',
        'ingles-basico': 'INGLES_MODULES',
        'inversion-poco-capital': 'INVERSION_MODULES',
    }
    carpetas = {
        'especulacion-cava': '',
        'ingles-basico': 'eng',
        'inversion-poco-capital': 'inv',
    }
    courses = [(cid, consts.get(cid, default_consts.get(cid, '')), carpetas.get(cid, ''))
               for cid in default_consts]

    strict = '--strict' in sys.argv
    errors, warns, resumen = validate(root, courses, strict)

    print("=" * 72)
    print("RESUMEN POR CURSO")
    print("=" * 72)
    tot_l = tot_b = tot_q = tot_r = 0
    for r in resumen:
        tot_l += r['con_contenido']; tot_b += r['bloques']; tot_q += r['quiz']; tot_r += r['recursos']
        print(f"  {r['curso']:<24} {r['con_contenido']:>3} lecciones  "
              f"({r['declaradas']} en el temario)  {r['bloques']:>4} bloques  "
              f"{r['quiz']:>3} preguntas  {r['recursos']:>3} recursos")
        if r['sin_quiz']:
            print(f"      sin quiz (no se completan solas): {', '.join(r['sin_quiz'])}")
    print(f"  {'TOTAL':<24} {tot_l:>3} lecciones  {'':>16} {tot_b:>4} bloques  "
          f"{tot_q:>3} preguntas  {tot_r:>3} recursos")

    print()
    if warns:
        print(f"AVISOS ({len(warns)}):")
        for w in warns:
            print(f"  ! {w}")
        print()
    if errors:
        print(f"ERRORES ({len(errors)}):")
        for e in errors:
            print(f"  x {e}")
    else:
        print("ERRORES: ninguno")

    if '--videos' in sys.argv:
        video_report(root, courses)

    if errors or (strict and warns):
        return 1
    print("\nContenido válido.")
    return 0


def video_report(root, courses):
    """Informe de producción de video: qué falta por grabar.

    El formato acordado son 39 videos: 1 bienvenida por curso + 1 intro por módulo.
    La intro de un módulo se engancha en su PRIMERA lección, y la bienvenida del
    curso se declara con `introVideo` en ese curso dentro de data.js (es lo que
    reproduce el botón "Ver tráiler" de la página del curso).
    """
    src = open(os.path.join(root, 'data.js'), encoding='utf-8').read()

    # Trocea el array COURSES por curso para poder buscar `introVideo` en cada uno.
    courses_arr = extract_array(src, 'COURSES') or ''
    partes = re.split(r'\{\s*id:\s*"([^"]+)"', courses_arr)
    bloques = {partes[i]: partes[i + 1] for i in range(1, len(partes) - 1, 2)}

    print()
    print("=" * 72)
    print("PRODUCCIÓN DE VIDEO (plan: 1 bienvenida por curso + 1 intro por módulo)")
    print("=" * 72)

    total_videos = 0
    faltan = 0

    for cid, const_name, sub in courses:
        declaradas = declared_lessons(src, const_name) or []
        folder = os.path.join(root, '.content', sub) if sub else os.path.join(root, '.content')
        contenido, _ = load_lessons(folder)

        # Primera lección de cada módulo = donde vive la intro de ese módulo.
        primeros = {}
        for lid in declaradas:
            mod = int(lid.split('.')[0])
            if mod not in primeros or sort_key(lid) < sort_key(primeros[mod]):
                primeros[mod] = lid

        con_video = [l for l in declaradas if contenido.get(l, {}).get('videoUrl')]
        con_poster = [l for l in declaradas if contenido.get(l, {}).get('videoPoster')]
        intros_ok = [l for l in primeros.values() if contenido.get(l, {}).get('videoUrl')]

        m = re.search(r'introVideo:\s*"([^"]+)"', bloques.get(cid, ''))
        bienvenida = m.group(1) if m else None
        bienvenida_ok = bool(bienvenida) and os.path.exists(
            os.path.join(root, bienvenida.replace('/', os.sep)))

        print(f"\n  {cid}")
        if bienvenida_ok:
            print(f"    bienvenida del curso ....... lista ({bienvenida})")
        elif bienvenida:
            print(f"    bienvenida del curso ....... declarada pero FALTA el archivo: {bienvenida}")
        else:
            print("    bienvenida del curso ....... falta (se declara con introVideo en data.js)")

        print(f"    intros de módulo ........... {len(intros_ok)}/{len(primeros)}")
        pendientes = [primeros[x] for x in sorted(primeros) if primeros[x] not in intros_ok]
        if pendientes:
            print(f"      pendientes (lección donde va): {', '.join(pendientes)}")

        extra = [l for l in con_video if l not in primeros.values()]
        if extra:
            print(f"    videos de lección (extra) .. {len(extra)}: {', '.join(extra)}")
        if con_video:
            print(f"    pósters .................... {len(con_poster)}/{len(con_video)} de los videos")

        total_videos += len(primeros) + 1
        faltan += len(pendientes) + (0 if bienvenida_ok else 1)

    print()
    print(f"  Plan completo: {total_videos} videos · quedan por grabar: {faltan}")
    print()


if __name__ == '__main__':
    sys.exit(main())
