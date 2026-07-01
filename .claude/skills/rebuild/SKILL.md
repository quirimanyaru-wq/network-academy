---
name: rebuild
description: Regenera los artefactos de Network Academy — content.js desde los JSON de .content/ y el HTML de un solo archivo (Network Academy - App.html). Úsalo tras editar contenido o fuentes para dejar todo sincronizado.
disable-model-invocation: true
---

# Rebuild — Network Academy

Dos scripts Python, en este orden:

1. **`python .content/build.py`** — ensambla `content.js` (`window.NA_CONTENT[curso][leccion]`) desde `.content/<curso>/mod*.json`. Imprime nº de lecciones por curso. Córrelo tras editar cualquier `modN.json`.

2. **`python .content/bundle.py`** — regenera `Network Academy - App.html` (auto-contenido, abre con doble clic) inlineando `styles.css` + `data.js` + `content.js` + los `.jsx`. Córrelo tras cualquier cambio en fuentes **o** en contenido si vas a repartir ese archivo.

## Ejecución
```bash
python .content/build.py && python .content/bundle.py
```

## Notas
- Un hook `PostToolUse` ya ejecuta `build.py` automáticamente al guardar un `.content/**/mod*.json`, así que muchas veces solo necesitas `bundle.py`. Ejecuta ambos si no estás seguro.
- **No edites `content.js` ni `Network Academy - App.html` a mano** — son generados (un hook lo bloquea). Edita los JSON de `.content/` o los fuentes y vuelve a construir.
- Para previsualizar la app viva (no el archivo único): `Previsualizar.bat` (arranca `python -m http.server 8000` sobre `Network Academy.html`).
