# Genera un HTML auto-contenido (todo embebido) para abrir con doble clic.
# Inlinea styles.css, data.js, content.js y los .jsx. React/ReactDOM/Babel quedan
# desde CDN (requiere conexión a internet la primera vez).
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def read(p):
    return open(os.path.join(ROOT, p), encoding="utf-8").read()

def safe(js):
    # Evita que un "</script>" dentro del código cierre el bloque por accidente.
    return re.sub(r"</script>", r"<\\/script>", js, flags=re.IGNORECASE)

css = read("styles.css")
data = read("data.js")
content = read("content.js")
jsx_files = ["tweaks-panel.jsx", "components.jsx", "home.jsx", "course.jsx", "lesson.jsx", "app.jsx"]
jsx_blocks = "\n".join(
    f'<script type="text/babel" data-presets="react">\n{safe(read(f))}\n</script>'
    for f in jsx_files
)

html = f"""<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Network Academy</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&family=DM+Serif+Display:ital@0;1&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<style>
{css}
</style>
<script src="https://unpkg.com/react@18.3.1/umd/react.development.js"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js"></script>
<script src="https://unpkg.com/@babel/standalone@7.29.0/babel.min.js"></script>
<script>
{safe(data)}
</script>
<script>
{safe(content)}
</script>
</head>
<body>
<div id="root"></div>
{jsx_blocks}
</body>
</html>
"""

out = os.path.join(ROOT, "Network Academy - App.html")
open(out, "w", encoding="utf-8").write(html)
print("Generado:", os.path.basename(out), "-", round(len(html)/1024), "KB")
