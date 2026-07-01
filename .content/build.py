# Ensambla content.js (window.NA_CONTENT) namespaced por curso desde los JSON por módulo.
# Cava: .content/mod*.json  ->  "especulacion-cava"
# Inglés: .content/eng/mod*.json  ->  "ingles-basico"
import json, os, glob, sys

BASE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(BASE)

def load_course(folder, fileglob):
    content = {}
    for p in sorted(glob.glob(os.path.join(folder, fileglob))):
        data = json.load(open(p, encoding="utf-8"))
        for l in data["lessons"]:
            lid = l["id"]
            content[lid] = {k: l[k] for k in ("videoTime", "videoUrl", "videoPoster", "body", "resources", "quiz") if k in l}
    def key(s):
        a, b = s.split("."); return (int(a), int(b))
    return {k: content[k] for k in sorted(content, key=key)}

courses = {}
cava = load_course(BASE, "mod*.json")
if cava:
    courses["especulacion-cava"] = cava
eng_dir = os.path.join(BASE, "eng")
if os.path.isdir(eng_dir):
    eng = load_course(eng_dir, "mod*.json")
    if eng:
        courses["ingles-basico"] = eng
inv_dir = os.path.join(BASE, "inv")
if os.path.isdir(inv_dir):
    inv = load_course(inv_dir, "mod*.json")
    if inv:
        courses["inversion-poco-capital"] = inv

out = "// Network Academy - Contenido de lecciones (generado desde .content/).\n"
out += "// Mapa NA_CONTENT[cursoId][leccionId]. lesson.jsx lo usa como fallback del contenido inline.\n"
out += "window.NA_CONTENT = " + json.dumps(courses, ensure_ascii=False, indent=2) + ";\n"
open(os.path.join(ROOT, "content.js"), "w", encoding="utf-8").write(out)

for cid, c in courses.items():
    print(f"{cid}: {len(c)} lecciones")
print("content.js OK")
