# Genera un HTML auto-contenido (todo embebido) para abrir con doble clic,
# sin servidor local (Babel carga los .jsx por XHR y file:// lo bloquea por CORS).
#
# Inlinea styles.css, data.js, content.js, progress.js y los .jsx.
# React/ReactDOM/Babel siguen viniendo de CDN, así que hace falta internet.
#
# Diferencias con la entrada de desarrollo (index.html):
#   - React/ReactDOM en versión de PRODUCCIÓN (más rápido, sin warnings).
#   - Todo embebido: no necesita servidor.
#
# Uso: python .content/bundle.py
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Se embeben en este orden; el mismo que en index.html.
PLAIN_SCRIPTS = ["data.js", "content.js", "progress.js"]
JSX_SCRIPTS = ["tweaks-panel.jsx", "components.jsx", "home.jsx", "course.jsx", "lesson.jsx", "app.jsx"]


def read(p):
    return open(os.path.join(ROOT, p), encoding="utf-8").read()


def safe(js):
    # Evita que un "</script>" dentro del código cierre el bloque por accidente.
    return re.sub(r"</script>", r"<\\/script>", js, flags=re.IGNORECASE)


css = read("styles.css")
plain_blocks = "\n".join(
    f"<script>\n{safe(read(f))}\n</script>" for f in PLAIN_SCRIPTS
)
jsx_blocks = "\n".join(
    f'<script type="text/babel" data-presets="react">\n{safe(read(f))}\n</script>'
    for f in JSX_SCRIPTS
)

html = f"""<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Network Academy</title>
<meta name="description" content="Network Academy: cursos construidos sobre libros de referencia, con un módulo de práctica con IA en cada uno. Prototipo interno." />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&family=DM+Serif+Display:ital@0;1&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<style>
{css}
</style>
<script src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script src="https://unpkg.com/@babel/standalone@7.29.0/babel.min.js"></script>
{plain_blocks}
</head>
<body>
<div id="root"></div>
{jsx_blocks}
</body>
</html>
"""

out = os.path.join(ROOT, "Network Academy - App.html")
# newline='\n' para no depender del sistema operativo.
with open(out, "w", encoding="utf-8", newline="\n") as f:
    f.write(html)
print("Generado:", os.path.basename(out), "-", round(len(html) / 1024), "KB")
