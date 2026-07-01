---
name: nuevo-curso
description: Da de alta un curso nuevo en Network Academy conectando los 5 puntos de wiring (COURSES, *_MODULES, COURSE_MODULES/DEFAULT_LESSON, carpeta de contenido y rama en build.py). Úsalo cuando el usuario quiera añadir un curso a la plataforma.
disable-model-invocation: true
---

# Nuevo curso — Network Academy

Añadir un curso toca **5 sitios**. Si olvidas uno, el curso no aparece o no carga contenido. Sigue el checklist en orden. Todo el contenido va en **español**.

Primero define con el usuario (si no lo dio): **título**, `id` (kebab-case, ej. `finanzas-personales`), `slug`, categoría, nº de módulos y de qué fuente/libros sale. La firma de la academia: el **último módulo es de práctica con Claude** (badge "Con IA").

## Checklist

1. **Entrada en `COURSES`** (`data.js`). Copia un objeto de curso existente como plantilla y ajusta: `id`, `slug`, `title`, `subtitle`, `category`, `level`, `duration`, `modules`, `lessons`, `books`/`book` (define los `BOOK_*` que falten arriba en `data.js`), `instructor` (placeholder "Mesa Network Academy" está bien) y `about`.

2. **Temario `<NOMBRE>_MODULES`** (`data.js`). Array de módulos:
   ```js
   { n: 1, title: "Título del módulo", duration: "1 h 20 min", lessons: [
     { id: "1.1", title: "Título lección", duration: "16 min", desc: "Una frase de qué enseña." },
     ...
   ]}
   ```
   Los `id` son `"<módulo>.<lección>"` y deben ser únicos dentro del curso. El último módulo (n=12 por convención) es el de práctica con Claude.

3. **Registrar en los mapas** (`data.js`, cerca de la línea ~1191):
   - `COURSE_MODULES["<id>"] = <NOMBRE>_MODULES`
   - `DEFAULT_LESSON["<id>"] = "1.1"` (o la primera lección real)
   - Exponer `<NOMBRE>_MODULES` dentro de `window.NA_DATA = { ... }`.

4. **Carpeta de contenido** `.content/<carpeta>/` con un `modN.json` por módulo. Cada archivo es `{ "lessons": [ <lección>, ... ] }`. Para el esquema de `body`/`quiz`/`resources`, delega en el subagente **redactor-lecciones** (uno por módulo, en paralelo).

5. **Rama en `.content/build.py`.** Añade un bloque como los existentes que cargue la carpeta nueva y la registre en `courses["<id>"]`:
   ```python
   nueva_dir = os.path.join(BASE, "<carpeta>")
   if os.path.isdir(nueva_dir):
       nueva = load_course(nueva_dir, "mod*.json")
       if nueva:
           courses["<id>"] = nueva
   ```

## Al terminar
- Ejecuta `python .content/build.py` para generar `content.js` (o guarda un `modN.json`: el hook lo hace solo).
- Si vas a repartir el HTML de un archivo, `python .content/bundle.py`.
- Actualiza `home.jsx`/tarjetas si hiciera falta y verifica en el navegador (ver skill `rebuild` y `Previsualizar.bat`).
- Comprueba que `COURSES.lessons`/`modules` cuadran con el temario real.
