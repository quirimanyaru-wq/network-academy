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

// ---------------- Header ----------------
const Header = ({ navigate, current }) => (
  <header className="na-header">
    <div className="na-header-inner">
      <Logo onClick={() => navigate("home")} />
      <nav className="na-nav">
        <a onClick={() => navigate("home")} style={{ color: current === "home" ? "var(--na-primary)" : undefined, fontWeight: current === "home" ? 700 : 500 }}>Cursos</a>
        <a>Rutas</a>
        <a>Empresas</a>
        <a>Para ti</a>
        <div className="na-search">
          <Icon name="search" size={16} />
          <input placeholder="Busca un libro, autor o tema…" />
        </div>
        <button className="na-btn na-btn-sm na-btn-ghost">Ingresar</button>
        <button className="na-btn na-btn-sm na-btn-primary">Probar gratis</button>
      </nav>
    </div>
  </header>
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

Object.assign(window, { Icon, Logo, Header, Footer, BookCover, Progress, PageTag });
