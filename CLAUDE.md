# CLAUDE.md

Guía para trabajar en este repositorio. Idioma: el proyecto y su contenido están en
español. Responde y escribe comentarios/contenido en español.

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

## ⚡ Flujo de trabajo: superpowers (OBLIGATORIO)

**Antes de cualquier tarea, comprobar qué skill de superpowers aplica** e invocarla. Son
flujos obligatorios, no sugerencias. Donde un skill choque con otra regla de este archivo
(ramas, merge, despliegue), **manda este archivo**.

| Cambio | Flujo |
|---|---|
| **Breve**: ≤ 2 archivos, bug localizado, UI/copy/config, o ajuste sobre trabajo de esta misma sesión | Sin brainstorming ni plan. Bug → `systematic-debugging` primero. Luego `test-driven-development` → `verification-before-completion`. |
| **Feature o cambio de comportamiento** | `brainstorming` (spec en `docs/superpowers/specs/`) → `writing-plans` (plan en `docs/superpowers/plans/`) → ejecutar el plan → `finishing-a-development-branch`. |

- `test-driven-development` aplica SIEMPRE que se implementa: test que falla, verlo
  fallar, código mínimo, verlo pasar, commit.
- **Ejecutar un plan: `executing-plans` (en línea) por defecto**, con una revisión fresca
  de toda la rama al final (`requesting-code-review`, subagente con `model: "opus"`).
  **`subagent-driven-development` solo si** el plan toca dinero, auth/seguridad,
  concurrencia o aislamiento multi-tenant, o hay **≥ 3 tareas independientes**
  paralelizables. No presentar el menú de opciones de ejecución: decidir con esta regla y
  anunciarlo. *Por qué:* cada subagente arranca en frío, carga este archivo y relee el
  código; los hallazgos que importan los caza la revisión final, no las intermedias.
- **Subagentes siempre con `model` explícito** (sin él heredan el de la sesión, el más
  caro): desarrollo y exploración → `sonnet`; `opus` solo en la revisión final de rama y
  en diffs de riesgo. Explore y Plan no cargan este archivo ni `.claude/rules/`: lo que
  necesiten, va en su prompt. Si Opus da límite de sesión, reintentar con Sonnet y decirlo.
- **`finishing-a-development-branch`**: si este archivo define cómo se cierra el trabajo
  (merge directo, despliegue, verificación en producción), se sigue eso sin presentar el
  menú de opciones.
- Sesión que se porta raro (un skill que salta cuando no debe o calla cuando debe, trabajo
  repetido, un plan ignorado, gasto alto) → `diagnosing-superpowers`.

## Qué es

Network Academy es una plataforma de cursos: una app React **standalone** que compila
JSX en el navegador con Babel. **No usa Node ni npm** — no hay bundler, `package.json`
ni dependencias instaladas. React, ReactDOM y Babel se cargan desde CDN (unpkg).

Tres cursos, todos completos y validados (169 lecciones, 1.799 bloques, 493 preguntas,
519 recursos):

1. `especulacion-cava` — "Especulación en Bolsa — El Método Cava" (55 lecciones)
2. `ingles-basico` — "Inglés Básico — 850 palabras" (50 lecciones)
3. `inversion-poco-capital` — "Invertir en Bolsa con Poco Capital" (64 lecciones)

La firma de la academia: cada curso termina con un módulo 12 de práctica con IA
(badge "Con IA").

**Esto es un prototipo interno.** Hay una barra de demo en la cabecera porque el
instructor, el NIT, los certificados, la comunidad y los precios son marcadores de
posición. Ver "Pendientes antes de publicar" al final.

## Cómo ejecutar / previsualizar

**No abras `index.html` con doble clic** — Babel carga los `.jsx` por XHR y `file://`
lo bloquea por CORS. Dos formas que sí funcionan:

- **Servidor local:** doble clic en `Previsualizar.bat` (`python -m http.server 8000`
  y abre el navegador). Refleja las ediciones al refrescar.
- **Archivo único:** `Network Academy - App.html` es autocontenido y abre con doble
  clic. Se **regenera** con `python .content/bundle.py` tras cualquier cambio.
  Usa React de producción; `index.html` usa React de desarrollo a propósito para ver
  los avisos en consola mientras se itera.

`index.html` es la **única entrada**. `Network Academy.html` es solo una redirección
para no romper enlaces antiguos: antes era un segundo árbol de scripts duplicado que
ya se había desincronizado.

Los `<script src>` llevan `?v=N`; incrementa N para romper la caché.

## Pipeline de contenido (importante)

El contenido **no se edita a mano en `content.js`** (es generado). Hay **una sola
fuente de verdad**:

```
.content/<curso>/mod*.json   ->  python .content/build.py  ->  content.js  (window.NA_CONTENT)
```

- JSON fuente por módulo y curso: Cava → `.content/mod*.json`;
  Inglés → `.content/eng/mod*.json`; Inversión → `.content/inv/mod*.json`.
- `build.py` **valida antes de escribir**: si hay errores no regenera `content.js`.
  Los avisos solo son fatales con `--strict` (modo CI).
- Antes de nada, `python .content/validate.py` da un informe de cobertura por curso.

**No vuelvas a poner contenido inline en `data.js`.** Hubo 7 lecciones de Cava (1.2 y
todo el módulo 12) así durante un tiempo, y el resultado fue que una comprobación de
cobertura "mentía": esas lecciones parecían no tener contenido. Se migraron a
`.content/mod1.json` y `.content/mod12.json` verificando que el contenido resuelto
fuera idéntico. `validate.py` falla si alguien reintroduce `content: {` en `data.js`.

### Qué valida `validate.py` (y por qué)

Nace de dos bugs que estuvieron meses invisibles porque no había ningún error, solo
contenido que no aparecía en pantalla:

1. **31 citas y 2 prompts del curso de inglés** guardaban su texto en `html`, pero el
   renderizador leía solo `text` → se pintaban **en blanco**.
2. **63 recursos** usaban iconos que no existen en `Icon` (que devuelve `null` en
   silencio) → salían sin icono.

Reglas: cada tipo de bloque debe traer la clave que `LessonBody` lee de verdad; el
quiz necesita `q`, `options` (≥2), `correct` dentro de rango y `feedback.good`/`bad`;
los recursos necesitan `title`, `desc` e `icon` existente; `videoUrl` debe apuntar a un
archivo que exista; `url` debe ser http(s) válida; y toda lección del temario debe
tener contenido (y viceversa).

## Arquitectura del frontend

Orden de carga (`index.html`): `styles.css` → `data.js` → `content.js` → `progress.js`
→ `tweaks-panel.jsx` → `components.jsx` → `home.jsx` → `course.jsx` → `lesson.jsx` →
`app.jsx`. No hay módulos ES ni imports: todo se comunica por **globals en `window`**.

**Routing** (`app.jsx`): las rutas viven en el hash para que se pueda compartir un
enlace y funcione el botón atrás:

```
#/                                      -> home
#/curso/<courseId>                      -> curso
#/curso/<courseId>/leccion/<lessonId>   -> lección
```

`navigate(pagina, id, subId)` navega y hace `pushState`; un listener de `popstate` /
`hashchange` reconstruye el estado. Los formatos antiguos (`#home`, `#course`,
`#lesson`) siguen aceptándose.

**Progreso** (`progress.js` → `window.NA_PROGRESS`): el progreso del alumno es
**mutable** y vive en `localStorage` (`na.progress.v1`), no en `data.js`. Guarda
lecciones completadas, resultado de cada quiz (con las respuestas elegidas), segundos
de estudio y días con actividad (para la racha). Expone `NA_PROGRESS.courseStats(cid)`,
`nextLessonId(cid)` y los hooks de React `useNAProgress(cid)` / `useNADone(cid, lid)`.

`data.js` describe el **curso** (estático); `progress.js` describe **lo que hizo el
alumno**. No mezclar: antes había `done`/`current`/`progress` fijos en `data.js` y por
eso el progreso nunca cambiaba.

**Datos** (`data.js`, bajo `window.NA_DATA`): `COURSES`, `CAVA_MODULES` /
`INGLES_MODULES` / `INVERSION_MODULES` (temario), `COURSE_MODULES` y `DEFAULT_LESSON`.

**Modelo de lección:** `content: { videoTime, videoUrl, videoPoster, body, resources,
quiz }`. `body` es un array de bloques que renderiza `LessonBody`: `h2`, `p`
({text|html}), `blockquote` ({text|html} + cite), `ul` ({items}), `callout`
({title?, text|html}) y `prompt` ({label?, text|html}). Las claves aceptan `text` o
`html` **a propósito** porque los módulos históricos usan una u otra.

**Tweaks** (`app.jsx` + `tweaks-panel.jsx`): panel en vivo de marca/tipografía/densidad.
Los valores por defecto están en `TWEAK_DEFAULTS`, entre marcadores
`/*EDITMODE-BEGIN*/ … /*EDITMODE-END*/` (no romper esos marcadores).

## Añadir un cuarto curso

1. Una fila en `COURSES` y `<NOMBRE>_MODULES` en `data.js`; registrarlo en
   `COURSE_MODULES` y `DEFAULT_LESSON`.
2. Carpeta `.content/<slug>/mod*.json` y **una fila en el registro `COURSES` de
   `.content/build.py`** (id, constante del temario, subcarpeta) — así lo valida y lo
   empaqueta solo.
3. `python .content/build.py` y, si usas el archivo único, `python .content/bundle.py`.

## Videos y avatar

Hay dos caminos, y **el elegido para empezar es el ligero**:

- **Videos de diapositivas narrados** (`.content/video_slides.py`): tarjetas con el
  guion + voz sintética (edge-tts), 1920×1080, ~87 s. No necesita avatar ni grabación.
  Es el formato del piloto ya hecho: `assets/video/cava-1-1.mp4`.
  Documentado en `docs/videos-diapositivas.md`.
- **Avatar con IA** (MiniMax H3 / HeyGen / Synthesia): más calidad visual, pero no es
  necesario. Ver `docs/videos-minimax.md`.

El plan son **39 videos**: 1 bienvenida por curso + 1 intro por módulo (75–90 s).
**No hay video por lección** —serían 169—; la excepción son las lecciones de gráficos
de Cava, que piden captura de pantalla y no busto parlante.

- Guiones: **`.content/guiones-video/README.md`** (los 39 escritos).
- Generar diapositivas: `python .content/video_slides.py cava 1` (o `--all`).
- Verificar guiones (duración y promesas prohibidas): `python .content/check_guiones.py`.
- Estado real: `python .content/validate.py --videos`.
- Convención: `assets/video/<curso>-<leccion>.mp4` + su `.jpg` de póster.
- La bienvenida del curso se declara con `introVideo` en `data.js` (es lo que reproduce
  el botón "Ver tráiler").
- El badge del reproductor dice **"Voz IA"** (el video de diapositivas no tiene avatar).

Dos reglas que no son de estilo:

1. **Consentimiento.** La imagen y la voz son derecho a la propia imagen (Art. 15 CP) y la
   voz tratada biométricamente es dato sensible (Ley 1581). Hay un borrador de
   autorización para firmar en `docs/autorizacion-uso-imagen-y-voz.md`, y las plataformas
   exigen además un video de consentimiento grabado por la persona. (Para las diapositivas
   con voz sintética estándar no hay persona que consentir.)
2. **Transparencia.** Lo generado con IA se declara. La app muestra la etiqueta
   "Voz IA" sobre el reproductor. Es coherente con haber retirado los testimonios y
   clientes inventados: no se presenta como real lo que no lo es.

## Pendientes antes de publicar

Lo que sigue siendo marcador de posición y **hay que resolver antes de vender esto**:

- **Instructor**: `"Mesa Network Academy"` es un relleno en los tres cursos.
- **Datos legales**: `© 2026 Network Solutions S.A.S. · NIT 900.xxx.xxx-x` en el footer.
- **Certificado y comunidad**: se anuncian como "próximamente" (marcados con `soon:
  true` en `includes`). No existen.
- **Recursos**: de 519, solo **40 tienen URL real** (los canales de YouTube de Cava y
  Alex Ruiz, y BasicEnglish.org — verificados con HTTP 200 en su momento). Los demás
  son marcadores de posición y la interfaz lo dice con una etiqueta. No hay ningún PDF.
- **Video**: **ninguna lección tiene video todavía**. Los guiones de los 39 videos están
  escritos; queda producirlos. `assets/video/tata-intro.mp4` es solo un bumper de 10 s y
  ya no está referenciado desde el contenido. Los `videoTime` del contenido son
  ficticios: hay que ajustarlos al video real cuando se produzca.
- **Sin cuentas ni backend**: el progreso vive en el `localStorage` del navegador. No
  se sincroniza entre dispositivos y se pierde al borrar datos del sitio.
- **Reseñas**: se retiraron los testimonios inventados (nombres, ciudades y resultados
  ficticios) y la franja de logos de empresas (Bancolombia, Rappi, etc.) porque afirmar
  clientes que no existen es publicidad engañosa. La pestaña de reseñas muestra un
  estado vacío honesto. Si se recuperan, tienen que ser reseñas reales.

## Estado del repositorio

- **Publicado:** https://quirimanyaru-wq.github.io/network-academy/ (GitHub Pages, sirve
  `main` desde la raíz). Repo: https://github.com/quirimanyaru-wq/network-academy.
  El remoto original `Jdrg4/NetworkAcademy` ya no existe (404); queda como `old-origin`.
- Árbol limpio: los cambios de la revisión están commiteados y sincronizados con `origin/main`.
- `Network Academy - Standalone.html` (1,6 MB) está **desactualizado** y no es fuente
  de verdad. Candidato a borrar.
- `.gitattributes` fija `eol=lf` para todo el repo (los `.bat` van en CRLF). Antes había
  CRLF y LF mezclados según qué herramienta hubiera escrito cada archivo.

---

## 🔎 codebase-memory-mcp — la memoria del código (usar SIEMPRE primero)

> **Aviso (2026-11-09): la ruta indexada ya no coincide con la del repo.** El grafo se
> indexó sobre `D:/Network IA Solutions/Repos/Network Solutions/NetworkAcademy` y hoy el repo vive en `C:\Users\quiri\OneDrive\Desktop\Repositorios\Network Academy`.
> Antes de fiarse del grafo, comprueba con `index_status` que el `head_sha` coincide con el
> HEAD de git; si no, re-indexa con la ruta y el nombre de abajo. Un grafo apuntando a una
> ubicación antigua devuelve símbolos que ya no existen y es peor que no tenerlo.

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
