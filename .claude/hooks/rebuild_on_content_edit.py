# Hook PostToolUse (Edit|Write|MultiEdit).
# Si la herramienta editó un JSON de contenido (.content/**/mod*.json),
# regenera content.js ejecutando .content/build.py automáticamente.
# Así nunca queda content.js desincronizado de las fuentes.
import sys, os, re, json, subprocess

def main():
    try:
        data = json.load(sys.stdin)
    except Exception:
        return 0

    ti = data.get("tool_input", {}) or {}
    path = ti.get("file_path") or ti.get("filePath") or ""
    norm = path.replace("\\", "/")

    # ¿Es un JSON de módulo de contenido? Cubre .content/mod1.json y .content/<curso>/mod1.json
    if not re.search(r"/\.content/(?:[^/]+/)?mod\d+\.json$", norm):
        return 0

    root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    build = os.path.join(root, ".content", "build.py")
    try:
        r = subprocess.run([sys.executable, build], capture_output=True, text=True, cwd=root)
    except Exception as e:
        print(f"[hook] No pude ejecutar build.py: {e}", file=sys.stderr)
        return 0

    if r.returncode != 0:
        # build.py falló (probablemente JSON inválido). Avisa a Claude por stderr (exit 2).
        print(f"[hook] build.py FALLÓ al regenerar content.js tras editar "
              f"{os.path.basename(path)}:\n{r.stderr.strip() or r.stdout.strip()}",
              file=sys.stderr)
        return 2

    summary = r.stdout.strip().splitlines()
    tail = summary[-1] if summary else "content.js regenerado"
    out = {
        "hookSpecificOutput": {
            "hookEventName": "PostToolUse",
            "additionalContext": (
                f"content.js regenerado automáticamente desde .content/ "
                f"tras editar {os.path.basename(path)} ({tail}). "
                f"Si vas a usar el HTML de un solo archivo, recuerda "
                f"'python .content/bundle.py'."
            )
        }
    }
    print(json.dumps(out, ensure_ascii=False))
    return 0

sys.exit(main())
