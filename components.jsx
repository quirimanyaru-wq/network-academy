// Network Academy — Shared components
// Icons, Logo, Header, Footer, BookCover, ProgressBar

// ---------------- Icons ----------------
const Icon = ({ name, size = 18, stroke = 1.6 }) => {
  const s = size;
  const sw = stroke;
  const props = { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: sw, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "search":
      return (<svg {...props}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>);
    case "book":
      return (<svg {...props}><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22.5z" /><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /></svg>);
    case "clock":
      return (<svg {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>);
    case "play":
      return (<svg viewBox="0 0 24 24" width={s} height={s} fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.55.83L19.5 12.83a1 1 0 0 0 0-1.66L9.55 4.67A1 1 0 0 0 8 5.5z" /></svg>);
    case "check":
      return (<svg {...props}><path d="m5 12 5 5 9-11" /></svg>);
    case "chevron-down":
      return (<svg {...props}><path d="m6 9 6 6 6-6" /></svg>);
    case "chevron-right":
      return (<svg {...props}><path d="m9 6 6 6-6 6" /></svg>);
    case "arrow-left":
      return (<svg {...props}><path d="M19 12H5M11 5l-7 7 7 7" /></svg>);
    case "arrow-right":
      return (<svg {...props}><path d="M5 12h14M13 5l7 7-7 7" /></svg>);
    case "download":
      return (<svg {...props}><path d="M12 3v13M7 11l5 5 5-5M5 21h14" /></svg>);
    case "users":
      return (<svg {...props}><path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M21 21v-2a4 4 0 0 0-3-3.87" /><path d="M16.5 3.13a4 4 0 0 1 0 7.75" /></svg>);
    case "certificate":
      return (<svg {...props}><circle cx="12" cy="9" r="6" /><path d="m9 14-2 7 5-3 5 3-2-7" /></svg>);
    case "modules":
      return (<svg {...props}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>);
    case "list":
      return (<svg {...props}><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></svg>);
    case "file-text":
    case "doc":
      return (<svg {...props}><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6M8 13h8M8 17h5" /></svg>);
    case "audio":
      return (<svg {...props}><path d="M9 18V6l11-2v12" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></svg>);
    case "link":
      return (<svg {...props}><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 1 0-7-7l-1.5 1.5" /><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5" /></svg>);
    case "spark":
      return (<svg {...props}><path d="M12 3v6M12 15v6M3 12h6M15 12h6M5.6 5.6l4.2 4.2M14.2 14.2l4.2 4.2M5.6 18.4l4.2-4.2M14.2 9.8l4.2-4.2" /></svg>);
    case "lightning":
      return (<svg {...props}><path d="M13 3 4 14h7l-1 7 9-11h-7z" /></svg>);
    case "trophy":
      return (<svg {...props}><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z" /><path d="M17 4h3v2a3 3 0 0 1-3 3M7 4H4v2a3 3 0 0 0 3 3" /></svg>);
    case "globe":
      return (<svg {...props}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>);
    case "shield":
      return (<svg {...props}><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /></svg>);
    // Iconos usados por los recursos de las lecciones. Faltaban todos: 'Icon'
    // devuelve null cuando no reconoce el nombre, así que los recursos del curso
    // de inglés salían con el hueco del icono vacío.
    case "table":
      return (<svg {...props}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M3 15h18M9 3v18M15 3v18" /></svg>);
    case "zap":
    case "bolt":
      return (<svg {...props}><path d="M13 3 4 14h7l-1 7 9-11h-7z" /></svg>);
    case "headphones":
      return (<svg {...props}><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="2" y="13" width="5" height="8" rx="1.5" /><rect x="17" y="13" width="5" height="8" rx="1.5" /></svg>);
    case "mic":
      return (<svg {...props}><rect x="9" y="2" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8" /></svg>);
    case "cloud":
      return (<svg {...props}><path d="M17.5 19a4.5 4.5 0 0 0 .5-9 6 6 0 0 0-11.6 1.6A4 4 0 0 0 6.5 19z" /></svg>);
    case "pencil":
    case "edit":
      return (<svg {...props}><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z" /></svg>);
    case "image":
      return (<svg {...props}><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-4.5-4.5L7 20" /></svg>);
    case "calendar":
      return (<svg {...props}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 11h18" /></svg>);
    case "layers":
      return (<svg {...props}><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 13 9 5 9-5" /></svg>);
    case "sun":
      return (<svg {...props}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>);
    case "scale":
      return (<svg {...props}><path d="M12 3v18M7 21h10M4 7h16" /><path d="m4 7-2.5 6h5zM20 7l-2.5 6h5z" /></svg>);
    case "ban":
      return (<svg {...props}><circle cx="12" cy="12" r="9" /><path d="m5.6 5.6 12.8 12.8" /></svg>);
    case "copy":
      return (<svg {...props}><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" /></svg>);
    case "x":
      return (<svg {...props}><path d="M18 6 6 18M6 6l12 12" /></svg>);
    case "logo-n":
      return (<svg viewBox="0 0 24 24" width={s} height={s} fill="none"><path d="M6 5v14M6 5l12 14M18 5v14" stroke="white" strokeWidth="2.5" strokeLinecap="round" /></svg>);
    default:
      return null;
  }
};

// ---------------- Logo ----------------
const Logo = ({ onClick }) => (
  <div className="na-logo" onClick={onClick}>
    <div className="na-logo-mark">
      <Icon name="logo-n" size={20} />
    </div>
    <div className="na-logo-text">
      <strong>Network Academy</strong>
      <span>by Network Solutions</span>
    </div>
  </div>
);

// ---------------- Avisos ("próximamente") ----------------
// Varias piezas de la interfaz prometían funciones que no existen (login, rutas,
// certificados…). En vez de un enlace mudo, avisamos de forma explícita.
const naNotify = (msg) => window.dispatchEvent(new CustomEvent("na:notify", { detail: msg }));
window.naNotify = naNotify;

const Toast = () => {
  const [msg, setMsg] = React.useState(null);
  React.useEffect(() => {
    let timer = null;
    const onNotify = (e) => {
      setMsg(e.detail);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setMsg(null), 2800);
    };
    window.addEventListener("na:notify", onNotify);
    return () => { window.removeEventListener("na:notify", onNotify); if (timer) clearTimeout(timer); };
  }, []);
  if (!msg) return null;
  return (
    <div className="na-toast" role="status" aria-live="polite">
      <span className="ic"><Icon name="spark" size={15} /></span>
      <span>{msg}</span>
    </div>
  );
};

// ---------------- Búsqueda ----------------
// Índice plano de cursos y lecciones, construido una sola vez y bajo demanda.
// Incluye el texto de las lecciones: buscar "MACD" o "Elliott" encuentra las
// lecciones que hablan del tema, no solo las que lo llevan en el título.
let _searchIndex = null;

const norm = (s) => (s == null ? "" : String(s)).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const stripTags = (s) => (s == null ? "" : String(s)).replace(/<[^>]*>/g, " ");

function searchIndex() {
  if (_searchIndex) return _searchIndex;
  const D = window.NA_DATA || {};
  const CONTENT = window.NA_CONTENT || {};
  const items = [];

  (D.COURSES || []).forEach((c) => items.push({
    kind: "Curso", courseId: c.id, title: c.title,
    sub: `${c.category} · ${c.modules} módulos · ${c.lessons} lecciones`,
    title_n: norm(c.title), sub_n: norm(`${c.subtitle} ${c.category}`), body_n: ""
  }));

  Object.keys(D.COURSE_MODULES || {}).forEach((cid) => {
    const course = (D.COURSES || []).find((c) => c.id === cid);
    (D.COURSE_MODULES[cid] || []).forEach((m) => m.lessons.forEach((l) => {
      const c = (CONTENT[cid] || {})[l.id] || {};
      const bodyText = (c.body || [])
        .map((b) => [b.text, b.html, (b.items || []).join(" ")].filter(Boolean).join(" "))
        .join(" ");
      items.push({
        kind: "Lección", courseId: cid, lessonId: l.id, title: l.title,
        sub: `${course ? course.title : cid} · Módulo ${m.n} · ${l.duration}`,
        title_n: norm(l.title), sub_n: norm(l.desc), body_n: norm(stripTags(bodyText))
      });
    }));
  });

  _searchIndex = items;
  return items;
}

function searchContent(query) {
  const q = norm(query).trim();
  if (q.length < 2) return [];
  const words = q.split(/\s+/).filter(Boolean);
  const scored = [];
  searchIndex().forEach((it) => {
    let score = 0;
    for (const w of words) {
      let s = 0;
      if (it.title_n.includes(w)) s += 6 + (it.title_n.startsWith(w) ? 4 : 0);
      if (it.sub_n.includes(w)) s += 3;
      if (it.body_n && it.body_n.includes(w)) s += 1;
      if (!s) return; // todas las palabras deben aparecer en algún campo
      score += s;
    }
    scored.push({ it, score });
  });
  scored.sort((a, b) => b.score - a.score || a.it.title.localeCompare(b.it.title));
  return scored.slice(0, 8).map((x) => x.it);
}

const SearchBox = ({ navigate }) => {
  const [q, setQ] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [cursor, setCursor] = React.useState(0);
  const wrap = React.useRef(null);

  const results = React.useMemo(() => searchContent(q), [q]);

  React.useEffect(() => {
    const onDown = (e) => { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const go = (r) => {
    if (!r) return;
    if (r.kind === "Curso") navigate("course", r.courseId);
    else navigate("lesson", r.courseId, r.lessonId);
    setQ(""); setOpen(false); setCursor(0);
  };

  const onKey = (e) => {
    if (e.key === "Escape") { setQ(""); setOpen(false); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setCursor((c) => Math.min(c + 1, results.length - 1)); return; }
    if (e.key === "ArrowUp") { e.preventDefault(); setCursor((c) => Math.max(c - 1, 0)); return; }
    if (e.key === "Enter") { e.preventDefault(); go(results[cursor]); }
  };

  return (
    <div className="na-search" ref={wrap}>
      <Icon name="search" size={16} />
      <input
        placeholder="Busca un tema, un módulo o una lección…"
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); setCursor(0); }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKey}
        aria-label="Buscar en el catálogo"
        role="combobox"
        aria-expanded={open && results.length > 0}
        aria-controls="na-search-results"
      />
      {q.length > 0 && (
        <button className="na-search-clear" onClick={() => { setQ(""); setOpen(false); }} aria-label="Limpiar búsqueda">
          <Icon name="x" size={13} stroke={2.2} />
        </button>
      )}
      {open && q.trim().length >= 2 && (
        <div className="na-search-results" id="na-search-results" role="listbox">
          {results.length === 0 ? (
            <div className="na-search-empty">Sin resultados para «{q}»</div>
          ) : results.map((r, i) => (
            <button
              key={r.kind + (r.lessonId || r.courseId)}
              role="option"
              aria-selected={i === cursor}
              className={"na-search-item" + (i === cursor ? " active" : "")}
              onMouseEnter={() => setCursor(i)}
              onClick={() => go(r)}
            >
              <span className="ic"><Icon name={r.kind === "Curso" ? "book" : "doc"} size={15} /></span>
              <span className="txt">
                <span className="ttl">{r.title}</span>
                <span className="sub">{r.sub}</span>
              </span>
              <span className="tag">{r.kind}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// ---------------- Header ----------------
// "Cursos" navega de verdad. Rutas, Empresas, Para ti, Ingresar y "Probar gratis"
// no existen todavía: antes eran enlaces mudos; ahora lo dicen.
const SOON = [
  { label: "Rutas", what: "Las rutas de aprendizaje" },
  { label: "Empresas", what: "El plan para empresas" },
  { label: "Para ti", what: "Las recomendaciones personalizadas" }
];

const Header = ({ navigate, current }) => (
  <>
    {/* Aviso permanente de que esto es un prototipo: marca como marcadores de
        posición los datos que no son reales (instructor, NIT, certificados,
        comunidad, precios) para que nadie los tome por buenos. */}
    <div className="na-demo-bar">
      <span className="tag">Demo</span>
      <span>
        Prototipo interno. El nombre del instructor, el NIT, los certificados, la comunidad y los precios
        son <strong>marcadores de posición</strong>: no hay cuentas ni cobros reales.
      </span>
    </div>
    <header className="na-header">
      <div className="na-header-inner">
        <Logo onClick={() => navigate("home")} />
        <nav className="na-nav">
          <a onClick={() => navigate("home")} style={{ color: current === "home" ? "var(--na-primary)" : undefined, fontWeight: current === "home" ? 700 : 500 }}>Cursos</a>
          {SOON.map((s) => (
            <a key={s.label} className="na-soon" role="button" tabIndex={0} title="Próximamente"
              onClick={() => naNotify(`${s.what} todavía no está disponible en esta demo.`)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); naNotify(`${s.what} todavía no está disponible en esta demo.`); } }}>
              {s.label}
            </a>
          ))}
          <SearchBox navigate={navigate} />
          <button className="na-btn na-btn-sm na-btn-ghost" title="Próximamente"
            onClick={() => naNotify("El acceso con cuenta todavía no está disponible en esta demo.")}>Ingresar</button>
          <button className="na-btn na-btn-sm na-btn-primary" title="Próximamente"
            onClick={() => naNotify("El registro todavía no está disponible en esta demo.")}>Probar gratis</button>
        </nav>
      </div>
    </header>
  </>
);

// ---------------- Footer ----------------
const Footer = () => (
  <footer className="na-footer">
    <div className="na-footer-inner">
      <div>
        <Logo />
        <p className="desc">Plataforma de aprendizaje construida sobre los libros que definen cada disciplina. Una submarca de Network Solutions para equipos profesionales.</p>
        <div style={{ display: "flex", gap: "8px", marginTop: "20px" }}>
          <a className="na-btn na-btn-sm na-btn-ghost" style={{ padding: "8px 14px" }}>ES</a>
          <a className="na-btn na-btn-sm na-btn-ghost" style={{ padding: "8px 14px" }}>EN</a>
        </div>
      </div>
      <div>
        <h4>Plataforma</h4>
        <ul>
          <li><a>Catálogo</a></li>
          <li><a>Rutas de aprendizaje</a></li>
          <li><a>Para empresas</a></li>
          <li><a>Certificados</a></li>
          <li><a>Precios</a></li>
        </ul>
      </div>
      <div>
        <h4>Recursos</h4>
        <ul>
          <li><a>Biblioteca</a></li>
          <li><a>Blog</a></li>
          <li><a>Casos de éxito</a></li>
          <li><a>Centro de ayuda</a></li>
        </ul>
      </div>
      <div>
        <h4>Compañía</h4>
        <ul>
          <li><a>Network Solutions</a></li>
          <li><a>Sobre nosotros</a></li>
          <li><a>Carreras</a></li>
          <li><a>Contacto</a></li>
        </ul>
      </div>
    </div>
    <div className="na-footer-bottom">
      <div className="left">
        <span>© 2026 Network Solutions S.A.S. · NIT 900.xxx.xxx-x</span>
        <span>·</span>
        <a>Términos</a>
        <a>Privacidad</a>
      </div>
      <div className="pwr">
        <span className="dt"></span>
        Hecho en Colombia 🇨🇴
      </div>
    </div>
  </footer>
);

// ---------------- Book Cover ----------------
const BookCover = ({ book, width = 140 }) => {
  const c = book.cover;
  return (
    <div className="na-book" style={{ "--bw": `${width}px`, background: c.bg, color: c.inkLight ? "#0A1437" : "white" }}>
      <div className="b-top">{c.top}</div>
      <div className="b-deco">
        <svg width="100%" height="100%" viewBox="0 0 100 150" preserveAspectRatio="none" style={{ opacity: 0.18 }}>
          <line x1="14" y1="60" x2="86" y2="60" stroke={c.accent} strokeWidth="0.5" />
          <line x1="14" y1="64" x2="86" y2="64" stroke={c.accent} strokeWidth="0.5" />
        </svg>
      </div>
      <div>
        <div className="b-title">{book.title}</div>
      </div>
      <div className="b-author">{book.author}</div>
    </div>
  );
};

// ---------------- Progress bar ----------------
const Progress = ({ value, accent = false }) => (
  <div className="na-progress">
    <div className={"fill" + (accent ? " accent" : "")} style={{ width: `${value}%` }} />
  </div>
);

// ---------------- Page tag (debug nav) ----------------
const PageTag = ({ current, navigate }) => (
  <div className="na-page-tag">
    <button className={current === "home" ? "active" : ""} onClick={() => navigate("home")}>1 · Home</button>
    <button className={current === "course" ? "active" : ""} onClick={() => navigate("course")}>2 · Curso</button>
    <button className={current === "lesson" ? "active" : ""} onClick={() => navigate("lesson")}>3 · Lección</button>
  </div>
);

Object.assign(window, { Icon, Logo, Header, Footer, BookCover, Progress, PageTag, Toast, SearchBox });
