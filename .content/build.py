# Ensambla content.js (window.NA_CONTENT) namespaced por curso desde los JSON por módulo.
#
#   .content/mod*.json      ->  "especulacion-cava"
#   .content/eng/mod*.json  ->  "ingles-basico"
#   .content/inv/mod*.json  ->  "inversion-poco-capital"
#
# Antes de escribir nada, valida con .content/validate.py. Si hay ERRORES no
# regenera (para no dejar un content.js roto); los AVISOS solo son fatales con
# --strict, que es el modo pensado para CI.
#
# Uso:
#   python .content/build.py
#   python .content/build.py --strict
import json
import os
import sys

BASE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(BASE)
sys.path.insert(0, BASE)

from validate import validate, load_lessons, sort_key  # noqa: E402

# Registro único de cursos: id, constante del temario en data.js, subcarpeta.
# Añadir un curso = añadir una fila aquí + su carpeta en .content/.
COURSES = [
    ("especulacion-cava", "CAVA_MODULES", ""),
    ("ingles-basico", "INGLES_MODULES", "eng"),
    ("inversion-poco-capital", "INVERSION_MODULES", "inv"),
]


def build():
    strict = "--strict" in sys.argv

    errors, warns, _ = validate(ROOT, COURSES, strict=strict)

    if warns:
        print(f"Avisos ({len(warns)}):")
        for w in warns:
            print(f"  ! {w}")

    if errors:
        print(f"\nErrores ({len(errors)}) — NO regenero content.js:")
        for e in errors:
            print(f"  x {e}")
        print("\nCorrige los errores y vuelve a ejecutar. Cada error describe contenido "
              "que se vería VACÍO o roto en la app.")
        return 1

    courses_out = {}
    for cid, _const, sub in COURSES:
        folder = os.path.join(BASE, sub) if sub else BASE
        lessons, _dups = load_lessons(folder)
        if lessons:
            courses_out[cid] = {k: lessons[k] for k in sorted(lessons, key=sort_key)}

    out = "// Network Academy - Contenido de lecciones (generado desde .content/).\n"
    out += "// NO editar a mano: se sobrescribe. Edita .content/**/mod*.json y ejecuta\n"
    out += "// `python .content/build.py`. Mapa NA_CONTENT[cursoId][leccionId].\n"
    out += "window.NA_CONTENT = " + json.dumps(courses_out, ensure_ascii=False, indent=2) + ";\n"

    # newline='\n' para que la salida sea idéntica en Windows y en Linux: si no,
    # cada build en Windows metía CRLF y ensuciaba todos los diffs.
    with open(os.path.join(ROOT, "content.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write(out)

    for cid, c in courses_out.items():
        print(f"{cid}: {len(c)} lecciones")
    print(f"content.js OK ({round(len(out) / 1024)} KB)")
    return 0


if __name__ == "__main__":
    sys.exit(build())
