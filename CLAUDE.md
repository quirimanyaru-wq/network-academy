# CLAUDE.md

## 🎯 Proactividad: hallazgos que corrigen lo ya hecho

**Si aparece un dato que contradice o invalida trabajo ya entregado, actúa sobre él en el
momento**: impleméntalo, pruébalo y cuéntalo hecho. No lo dejes como "posible mejora" ni
preguntes si conviene. El usuario no revisa el código línea a línea: un hallazgo que solo se
menciona no se convierte en corrección, y lo entregado se queda mal.

No es barra libre: aplica a lo que **corrige o completa el trabajo en curso**, no a abrir frentes
nuevos ni a refactors "ya que estoy". El listón de calidad del proyecto (tests, revisión, sus
convenciones) se mantiene igual — ir rápido no es saltárselo.

Las decisiones que son **del usuario** se siguen preguntando: gastar o arriesgar dinero,
desactivar salvaguardas, borrar o sobrescribir datos, publicar o enviar algo al exterior, y
cualquier cosa difícil de revertir.

Y proactividad **no significa traer buenas noticias**: significa medir y reportar el resultado
entero, también cuando la premisa del usuario era falsa o cuando lo que pidió no se puede hacer
como lo pidió. Un "esto no funciona y aquí está la evidencia" vale más que un resultado bonito
que no se sostiene.

## ⚡ Cuándo delegar y reparto de modelos (MUY IMPORTANTE)

**Primero decide si delegar.** La sesión principal (Fable 5; si no está, Opus) edita
directo, sin subagentes, cuando:

- el cambio toca **≤ 2 archivos**, o es UI / copy / config / un bug localizado;
- es un ajuste o corrección sobre trabajo hecho en esta misma sesión;
- ya sabe qué archivos tocar sin necesidad de explorar.

Delegar sólo si hay **≥ 3 unidades de trabajo independientes** paralelizables, o hace falta
explorar código que no está en contexto. Delegar un cambio pequeño cuesta más tiempo del que
ahorra: el subagente arranca en frío y vuelve a leer todo desde cero.

**Modelos (sólo al delegar):** desarrollo y exploración → `model: "sonnet"`. Nunca despachar
un subagente sin `model` explícito — sin él hereda el de la sesión, el más caro.

**Revisión con Opus** (`model: "opus"`) sólo en dos casos: la revisión final de rama antes de
mergear (avisar al usuario al llegar ahí), y diffs que tocan dinero, auth/seguridad,
concurrencia o aislamiento multi-tenant. Todo lo demás no se revisa con subagente: la sesión
principal lee su propio diff.

- Si Opus da límite de sesión, reintentar con Sonnet y **decírselo** al usuario.
- El modelo se asigna vía el parámetro `model` del Agent tool; el usuario **no** cambia su `/model`.


This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Idioma: el proyecto y su contenido están en español. Responde y escribe comentarios/contenido en español.

## Qué es

Network Academy es una plataforma de cursos: una app React **standalone** que compila JSX en el navegador con Babel. **No usa Node ni npm** — no hay bundler, `package.json` ni dependencias instaladas. React, ReactDOM y Babel se cargan desde CDN (unpkg) en `index.html`.

Hay tres cursos publicados, todos completos (ver `curso-cava` en la memoria para el detalle editorial):
1. `especulacion-cava` — "Especulación en Bolsa · El Método Cava"
2. `ingles-basico` — "Inglés Básico · 850 palabras"
3. `inversion-poco-capital` — "Invertir en Bolsa con Poco Capital"

La firma de la academia: cada curso termina con un módulo 12 de práctica con Claude (badge "Con IA").

## Cómo ejecutar / previsualizar

**No abras `Network Academy.html` con doble clic** — Babel carga los `.jsx` por XHR y `file://` lo bloquea por CORS. Dos formas que sí funcionan:

- **Servidor local:** doble clic en `Previsualizar.bat` (arranca `python -m http.server 8000` y abre `Network Academy.html`). Refleja ediciones a los fuentes al refrescar. Nota: `index.html` es el mismo árbol de scripts que `Network Academy.html`.
- **Archivo único:** `Network Academy - App.html` es auto-contenido (todo embebido) y abre con doble clic sin servidor. Se **regenera** con `python .content/bundle.py` tras cualquier cambio en los fuentes.

Para verificación con Preview MCP: `.claude/launch.json` define un server "static" (`python -m http.server 8731`). El server sirve la raíz y `Network Academy.html` no es index — navega a `/Network%20Academy.html` o copia temporalmente a `index.html`. Los `<script src>` llevan `?v=N`; incrementa N para romper caché del preview.

## Pipeline de contenido (importante)

El contenido de las lecciones **no se edita a mano en `content.js`**. Flujo:

```
.content/<curso>/mod*.json   ->  python .content/build.py  ->  content.js  (window.NA_CONTENT)
```

- JSON fuente por módulo, por curso:
  - Cava → `.content/mod*.json`
  - Inglés → `.content/eng/mod*.json`
  - Inversión → `.content/inv/mod*.json`
- `build.py` ensambla `content.js` como `window.NA_CONTENT[cursoId][leccionId]`, namespaced por curso (los ids de lección como `1.2` colisionan entre cursos).
- **Para editar contenido:** edita el JSON del módulo y reejecuta `python .content/build.py`. Luego, si vas a usar el archivo único, `python .content/bundle.py`.

`bundle.py` inlinea `styles.css` + `data.js` + `content.js` + los `.jsx` en `Network Academy - App.html` (React/Babel siguen desde CDN).

## Arquitectura del frontend

Orden de carga en `index.html`: `styles.css` → `data.js` → `content.js` → `tweaks-panel.jsx` → `components.jsx` → `home.jsx` → `course.jsx` → `lesson.jsx` → `app.jsx`. No hay módulos ES ni imports; todo se comunica por **globals en `window`** (`window.NA_DATA`, `window.NA_CONTENT`, `window.TweaksPanel`, `window.useTweaks`, componentes como `Header`/`PageTag`).

**Routing** (`app.jsx`): estado `page` (`home` | `course` | `lesson`), `courseId` y `lessonId`. `navigate(page, id)` cambia estado y sincroniza `window.location.hash` para deep-linking. No hay router externo.

**Datos** (`data.js`, todo bajo `window.NA_DATA`):
- `COURSES` — array de metadatos de curso (id, slug, título, libros, instructor, módulos, etc.).
- `CAVA_MODULES` / `INGLES_MODULES` / `INVERSION_MODULES` — temario (módulos → lecciones) por curso.
- `COURSE_MODULES[courseId]` y `DEFAULT_LESSON[courseId]` — registro multi-curso que consumen las páginas.
- Se mantiene el alias `ESPECULACION_MODULES = CAVA_MODULES` por compatibilidad.

**Modelo de lección:** una lección puede llevar `content: { videoTime, videoUrl, videoPoster, body, resources, quiz }`. `body` es un array de bloques (`h2`, `p` {text|html}, `blockquote`, `ul`, `callout`, `prompt`) que renderiza `LessonBody`. En `lesson.jsx`, `resolveLesson()` calcula módulo y prev/next por id; el contenido se resuelve como `lesson.content || NA_CONTENT[cursoId][id]` (inline primero, luego el mapa generado). Si la lección trae `videoUrl`, `LessonVideo` renderiza un `<video>` real (ver `assets/video/`); si no, muestra placeholder.

**Tweaks** (`app.jsx` + `tweaks-panel.jsx`): panel en vivo de marca/tipografía/densidad. Los valores por defecto están en `TWEAK_DEFAULTS`, delimitado por marcadores `/*EDITMODE-BEGIN*/ … /*EDITMODE-END*/` (no romper esos marcadores). Aplica CSS custom properties (`--na-accent`, `--na-primary`, `--font-display`) sobre `document.documentElement`.

## Añadir un cuarto curso

Replica el patrón en todos estos puntos: entrada en `COURSES` (`data.js`); un `<NOMBRE>_MODULES` con el temario; registrarlo en `COURSE_MODULES` y `DEFAULT_LESSON`; carpeta `.content/<slug>/mod*.json` + una rama en `build.py`; reejecutar `build.py` (y `bundle.py`).

## Notas

- `Network Academy - Standalone.html` está **desactualizado** (bundle viejo, sin `content.js`); no es fuente de verdad. Solo `Network Academy.html` / `index.html` y el regenerado `Network Academy - App.html` reflejan todo.
- Los `instructor` de los cursos son placeholder ("Mesa Network Academy") — renombrar al publicar. Recursos/PDF de lecciones son enlaces de pega, no archivos reales.
- Guiones de videos-resumen del avatar en `.content/guiones-video/`.

---

## 🔎 codebase-memory-mcp — la memoria del código (usar SIEMPRE primero)

Este proyecto está indexado en **codebase-memory-mcp** (grafo de conocimiento del código) con el
nombre `D-Network-IA-Solutions-Repos-Network-Solutions-NetworkAcademy` y raíz `D:/Network IA Solutions/Repos/Network Solutions/NetworkAcademy`. **Antes de explorar o buscar código, usar el grafo**;
Grep/Glob/Read quedan para texto libre, configs, documentación y archivos no-código — y siempre
Read antes de editar un archivo.

- `search_graph` — encontrar funciones/clases/rutas por nombre, label o qualified-name.
- `trace_path` — cadenas de llamadas y data-flow (`direction="both"`; `outbound` se pierde los
  llamadores cross-service).
- `get_code_snippet` — fuente exacta de un símbolo por qualified-name.
- `get_architecture` — estructura del proyecto. `search_code` — grep aumentado por grafo.
- `query_graph` — patrones Cypher complejos.

Reglas:

- **Re-indexar tras cambios grandes** (módulos nuevos, refactors amplios, merges a la rama
  principal): `index_repository` con `repo_path="D:/Network IA Solutions/Repos/Network Solutions/NetworkAcademy"`, `mode="moderate"` y
  `name="D-Network-IA-Solutions-Repos-Network-Solutions-NetworkAcademy"` — el nombre explícito evita crear un proyecto duplicado.
- `detect_changes` avisa si el índice quedó desactualizado (drift) y mapea el diff a los símbolos
  afectados: útil antes de una revisión de rama.
- `index_status` para confirmar que el `head_sha` del índice coincide con el HEAD de git; si no
  coincide, el grafo está viejo — re-indexar antes de fiarse de él.
- Al despachar subagentes que tocan código existente, indicarles que usen el grafo primero.
