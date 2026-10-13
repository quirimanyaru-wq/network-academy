// Network Academy — Root app + routing + tweaks
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#FF6B35",
  "primary": "#0A2463",
  "displayFont": "Instrument Serif",
  "density": "comfy",
  "showPageTag": true
}/*EDITMODE-END*/;

const FONT_CHOICES = {
  "Instrument Serif": { family: "'Instrument Serif', serif" },
  "DM Serif Display": { family: "'DM Serif Display', serif" },
  "Manrope (sans, bold)": { family: "'Manrope', sans-serif", weight: 700 }
};

// ---------------- Rutas ----------------
// Antes el hash guardaba solo la página (#home / #course / #lesson), así que no
// se podía compartir un enlace a una lección concreta y el botón "atrás" del
// navegador no hacía nada. Ahora la URL lleva curso y lección:
//   #/                                      -> home
//   #/curso/<courseId>                      -> curso
//   #/curso/<courseId>/leccion/<lessonId>   -> lección
const routeToHash = (page, courseId, lessonId) => {
  if (page === "course") return `#/curso/${encodeURIComponent(courseId)}`;
  if (page === "lesson") return `#/curso/${encodeURIComponent(courseId)}/leccion/${encodeURIComponent(lessonId)}`;
  return "#/";
};

const parseHash = (raw, fallbackCourseId) => {
  const h = decodeURIComponent((raw || "").replace(/^#/, "")).trim();
  // Enlaces antiguos: se siguen aceptando para no romper nada guardado.
  if (h === "" || h === "/" || h === "home") return { page: "home", courseId: null, lessonId: null };
  if (h === "course") return { page: "course", courseId: fallbackCourseId, lessonId: null };
  if (h === "lesson") return { page: "lesson", courseId: fallbackCourseId, lessonId: null };

  const partes = h.split("/").filter(Boolean);
  if (partes[0] === "curso" && partes[1]) {
    if (partes[2] === "leccion" && partes[3]) {
      return { page: "lesson", courseId: partes[1], lessonId: partes[3] };
    }
    return { page: "course", courseId: partes[1], lessonId: null };
  }
  return { page: "home", courseId: null, lessonId: null };
};

const App = () => {
  const { COURSES, DEFAULT_LESSON } = window.NA_DATA;
  const isCourse = (id) => !!id && COURSES.some(c => c.id === id);

  // Estado inicial derivado de la URL, para que un enlace directo funcione.
  const initial = React.useMemo(() => {
    const r = parseHash(window.location.hash, COURSES[0].id);
    return {
      page: r.page,
      courseId: isCourse(r.courseId) ? r.courseId : COURSES[0].id,
      lessonId: r.lessonId
    };
  }, []);

  const [page, setPage] = React.useState(initial.page);
  const [courseId, setCourseId] = React.useState(initial.courseId);
  const [lessonId, setLessonId] = React.useState(initial.lessonId);
  const [t, setTweak] = window.useTweaks ? window.useTweaks(TWEAK_DEFAULTS) : [TWEAK_DEFAULTS, () => {}];

  // Apply tweaks live
  React.useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty("--na-accent", t.accent);
    r.style.setProperty("--na-primary", t.primary);
    // primary 50 — light tint
    r.style.setProperty("--na-primary-50", tint(t.primary, 0.92));
    r.style.setProperty("--na-accent-soft", tint(t.accent, 0.84));
    const fc = FONT_CHOICES[t.displayFont] || FONT_CHOICES["Instrument Serif"];
    r.style.setProperty("--font-display", fc.family);

    if (t.density === "dense") document.body.classList.add("dense");
    else document.body.classList.remove("dense");
  }, [t]);

  const navigate = (p, id, sub) => {
    let cid = courseId;
    let lid = lessonId;
    if (p === "course" && id) { cid = isCourse(id) ? id : cid; lid = null; }
    if (p === "lesson") {
      if (sub !== undefined) { cid = isCourse(id) ? id : cid; lid = sub; }
      else if (id) lid = id;
    }
    setCourseId(cid);
    setLessonId(lid);
    setPage(p);
    // pushState (no location.hash) para que "atrás" vuelva a la vista anterior
    // sin disparar un hashchange que reescriba el estado a mitad de camino.
    const target = routeToHash(p, cid, p === "lesson" ? (lid || DEFAULT_LESSON[cid]) : null);
    if (window.location.hash !== target) window.history.pushState(null, "", target);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  // Botón atrás/adelante y edición manual de la URL.
  React.useEffect(() => {
    const onPop = () => {
      const r = parseHash(window.location.hash, courseId);
      setPage(r.page);
      if (isCourse(r.courseId)) setCourseId(r.courseId);
      setLessonId(r.lessonId);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("hashchange", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("hashchange", onPop);
    };
  }, [courseId]);

  const hideHeaderShadow = page === "course" || page === "lesson";

  return (
    <div className="na-app">
      <Header navigate={navigate} current={page} />
      {page === "course" ? <CoursePage navigate={navigate} courseId={courseId} />
        : page === "lesson" ? <LessonPage navigate={navigate} courseId={courseId} lessonId={lessonId} />
        : <HomePage navigate={navigate} />}
      {t.showPageTag && <PageTag current={page} navigate={navigate} />}
      <Toast />

      {/* Tweaks Panel */}
      {window.TweaksPanel && (
        <window.TweaksPanel title="Tweaks">
          <window.TweakSection label="Brand">
            <window.TweakColor label="Navy primario" value={t.primary}
              options={["#0A2463", "#142C5C", "#1B3A8B", "#0F2A4D"]}
              onChange={v => setTweak("primary", v)} />
            <window.TweakColor label="Acento" value={t.accent}
              options={["#FF6B35", "#B8E62D", "#F5C518", "#00C2A8", "#E11D48"]}
              onChange={v => setTweak("accent", v)} />
          </window.TweakSection>
          <window.TweakSection label="Tipografía">
            <window.TweakSelect label="Fuente display" value={t.displayFont}
              options={["Instrument Serif", "DM Serif Display", "Manrope (sans, bold)"]}
              onChange={v => setTweak("displayFont", v)} />
          </window.TweakSection>
          <window.TweakSection label="Layout">
            <window.TweakRadio label="Densidad" value={t.density}
              options={["comfy", "dense"]}
              onChange={v => setTweak("density", v)} />
            <window.TweakToggle label="Mostrar selector de página"
              value={t.showPageTag} onChange={v => setTweak("showPageTag", v)} />
          </window.TweakSection>
        </window.TweaksPanel>
      )}
    </div>
  );
};

// Mix a hex color toward white by t (0..1)
function tint(hex, t) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const mix = (c) => Math.round(c + (255 - c) * t);
  const to = (c) => mix(c).toString(16).padStart(2, "0");
  return "#" + to(r) + to(g) + to(b);
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
