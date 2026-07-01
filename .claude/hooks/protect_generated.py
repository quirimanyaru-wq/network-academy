# Hook PreToolUse (Edit|Write|MultiEdit).
# Bloquea ediciones manuales a archivos GENERADOS, porque el siguiente build
# los sobrescribe y se perdería el trabajo. Redirige a la fuente correcta.
#   - content.js               -> se genera con .content/build.py (edita .content/**/mod*.json)
#   - Network Academy - App.html -> se genera con .content/bundle.py (edita los fuentes)
import sys, os, json

GENERATED = {
    "content.js": "Edita el JSON del módulo en .content/**/mod*.json y regenera con "
                  "'python .content/build.py' (el hook lo hace solo al guardar el JSON).",
    "network academy - app.html": "Es el bundle de un solo archivo. Edita los fuentes "
                  "(styles.css, data.js, .jsx o el contenido) y regenera con "
                  "'python .content/bundle.py'.",
}

def main():
    try:
        data = json.load(sys.stdin)
    except Exception:
        return 0

    ti = data.get("tool_input", {}) or {}
    path = ti.get("file_path") or ti.get("filePath") or ""
    base = os.path.basename(path.replace("\\", "/")).lower()

    hint = GENERATED.get(base)
    if hint:
        out = {
            "hookSpecificOutput": {
                "hookEventName": "PreToolUse",
                "permissionDecision": "deny",
                "permissionDecisionReason": (
                    f"'{os.path.basename(path)}' es un archivo GENERADO; no lo edites a mano. {hint}"
                ),
            }
        }
        print(json.dumps(out, ensure_ascii=False))
    return 0

sys.exit(main())
