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

const App = () => {
  const [page, setPage] = React.useState("home");
  const [courseId, setCourseId] = React.useState("especulacion-cava");
  const [lessonId, setLessonId] = React.useState(null);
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

  const navigate = (p, id) => {
    if (p === "course" && id) { setCourseId(id); setLessonId(null); }
    if (p === "lesson" && id) setLessonId(id);
    setPage(p);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  // Sync to hash for direct linking
  React.useEffect(() => {
    const h = window.location.hash.replace("#", "");
    if (["home", "course", "lesson"].includes(h)) setPage(h);
  }, []);
  React.useEffect(() => {
    window.location.hash = page;
  }, [page]);

  const hideHeaderShadow = page === "course" || page === "lesson";

  return (
    <div className="na-app">
      <Header navigate={navigate} current={page} />
      {page === "course" ? <CoursePage navigate={navigate} courseId={courseId} />
        : page === "lesson" ? <LessonPage navigate={navigate} courseId={courseId} lessonId={lessonId} />
        : <HomePage navigate={navigate} />}
      {t.showPageTag && <PageTag current={page} navigate={navigate} />}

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
