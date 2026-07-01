// Network Academy — Home / Landing
const HomePage = ({ navigate }) => {
  const { COURSES } = window.NA_DATA;
  const [filter, setFilter] = React.useState("Todos");

  const featured = COURSES[0];
  const cats = ["Todos", ...Array.from(new Set(COURSES.map(c => c.category)))];
  const visible = filter === "Todos" ? COURSES : COURSES.filter(c => c.category === filter);

  return (
    <div data-screen-label="01 Home">
      {/* HERO */}
      <section className="na-hero">
        <div className="na-hero-inner">
          <div>
            <span className="na-eyebrow"><span className="dot"></span>Network Academy · Cohorte 2026</span>
            <h1>
              El conocimiento de los <em>mejores libros</em>,
              <br />con un <span className="ul">copiloto de IA</span>.
            </h1>
            <p className="lead">Cursos construidos sobre obras de referencia — del trading al inglés — destilados en lecciones cortas, ejercicios y exámenes. Y cada curso termina enseñándote a practicar con Claude.</p>
            <div className="na-hero-actions">
              <button className="na-btn na-btn-lg na-btn-primary" onClick={() => navigate("course", featured.id)}>
                Ver el curso destacado
                <Icon name="arrow-right" size={16} />
              </button>
              <button className="na-btn na-btn-lg na-btn-ghost" onClick={() => navigate("lesson")}>Ver una lección</button>
            </div>
            <div className="na-hero-meta">
              <div className="na-hero-meta-item">
                <span className="num">{COURSES.length}</span>
                <span className="lbl">Cursos</span>
              </div>
              <div className="na-hero-meta-item">
                <span className="num">{COURSES.reduce((a, c) => a + c.lessons, 0)}</span>
                <span className="lbl">Lecciones</span>
              </div>
              <div className="na-hero-meta-item">
                <span className="num">IA</span>
                <span className="lbl">En cada curso</span>
              </div>
            </div>
          </div>

          <div className="na-hero-visual">
            <div className="na-hero-stack">
              <div className="floater" style={{ top: "6%", left: "12%", "--rot": "-7deg", zIndex: 2 }}>
                <BookCover book={COURSES[0].book} width={205} />
              </div>
              <div className="floater" style={{ bottom: "8%", right: "8%", "--rot": "7deg", zIndex: 1 }}>
                <BookCover book={COURSES[1].book} width={185} />
              </div>
            </div>
            <div className="na-floating-chip" style={{ top: "14%", right: "-2%" }}>
              <span className="ic blue"><Icon name="spark" size={16} /></span>
              <div>
                <div>Practica con Claude</div>
                <div style={{ fontSize: "11px", color: "var(--na-muted)", fontWeight: 500 }}>Un módulo de IA en cada curso</div>
              </div>
            </div>
            <div className="na-floating-chip" style={{ bottom: "10%", left: "-6%" }}>
              <span className="ic green"><Icon name="check" size={16} /></span>
              <div>
                <div>De grandes libros</div>
                <div style={{ fontSize: "11px", color: "var(--na-muted)", fontWeight: 500 }}>Destilados en lecciones cortas</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos / trust strip */}
      <section style={{ background: "white", borderTop: "1px solid var(--na-line)", borderBottom: "1px solid var(--na-line)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "26px 32px", display: "flex", alignItems: "center", gap: "40px" }}>
          <span style={{ fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--na-muted)", fontWeight: 600, whiteSpace: "nowrap" }}>Equipos que aprenden con nosotros</span>
          <div style={{ display: "flex", gap: "44px", flex: 1, justifyContent: "space-around", alignItems: "center", flexWrap: "wrap" }}>
            {["BANCOLOMBIA", "RAPPI", "GRUPO ARGOS", "ECOPETROL", "NEQUI", "BAVARIA"].map(n => (
              <span key={n} style={{ fontWeight: 800, letterSpacing: "0.06em", color: "var(--na-muted)", fontSize: 15, opacity: 0.75 }}>{n}</span>
            ))}
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section className="na-section">
        <div className="na-section-head">
          <div>
            <span className="na-eyebrow"><span className="dot"></span>Catálogo</span>
            <h2>Cursos construidos sobre libros que importan.</h2>
          </div>
          <div className="right">
            <button className="na-btn na-btn-sm na-btn-ghost" onClick={() => navigate("course", featured.id)}>Ver el destacado <Icon name="arrow-right" size={14} /></button>
          </div>
        </div>

        <div className="na-filters">
          {cats.map(c => (
            <button key={c} className={"na-filter" + (filter === c ? " active" : "")} onClick={() => setFilter(c)}>
              {c}
              {c !== "Todos" && <span className="count">· {COURSES.filter(x => x.category === c).length}</span>}
              {c === "Todos" && <span className="count">· {COURSES.length}</span>}
            </button>
          ))}
        </div>

        <div className="na-grid-courses">
          {visible.map(course => (
            <CourseCard key={course.id} course={course} onClick={() => navigate("course", course.id)} />
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="na-howit">
        <div className="na-howit-inner">
          <span className="eyebrow-dark"><span className="dot"></span>Cómo funciona</span>
          <h2>De un libro a una <em>habilidad concreta</em><br />en tres pasos.</h2>
          <p className="lead">No vas a leer 300 páginas. Vas a aprender, practicar y comprobar lo aprendido — con la fuente original siempre a la mano.</p>
          <div className="na-steps">
            <div className="na-step">
              <div className="num">01</div>
              <div className="icon"><Icon name="book" size={18} /></div>
              <h3>Elige un curso</h3>
              <p>Cada curso parte de un libro de referencia: clásico, contemporáneo o reciente. Mira el temario, el instructor y los recursos antes de inscribirte.</p>
            </div>
            <div className="na-step">
              <div className="num">02</div>
              <div className="icon"><Icon name="modules" size={18} /></div>
              <h3>Aprende por módulos</h3>
              <p>Lecciones cortas en video y texto, fragmentos del libro original, ejercicios contextualizados y quizzes para fijar las ideas que importan.</p>
            </div>
            <div className="na-step">
              <div className="num">03</div>
              <div className="icon"><Icon name="certificate" size={18} /></div>
              <h3>Obtén tu certificado</h3>
              <p>Al terminar, recibes un certificado verificable de Network Academy. Compártelo en LinkedIn o súbelo al sistema de talento de tu empresa.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED AUTHORS */}
      <section className="na-feat-strip">
        <div className="na-feat-strip-inner">
          <div>
            <span className="na-eyebrow"><span className="dot"></span>Biblioteca curada</span>
            <h2>Cada curso está hecho<br />sobre libros que importan.</h2>
            <p>Una guía estructurada para entender y aplicar las ideas de cada obra, con la fuente incluida y un módulo final para practicar con Claude.</p>
            <div className="na-author-list">
              {COURSES.flatMap(c => c.books).map((b, i) => (
                <div key={i} className="na-author-row">
                  <div className="av"><Icon name="book" size={18} /></div>
                  <div>
                    <div className="nm">{b.title}</div>
                    <div className="bk">{b.author} · {b.year}</div>
                  </div>
                </div>
              ))}
              <div className="na-author-row">
                <div className="av"><Icon name="spark" size={18} /></div>
                <div>
                  <div className="nm">Practica con Claude</div>
                  <div className="bk">Módulo exclusivo en cada curso</div>
                </div>
              </div>
            </div>
          </div>
          <div className="na-strip-books">
            {COURSES.map((c, i) => <BookCover key={i} book={c.book} width={160} />)}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const CourseCard = ({ course, onClick }) => {
  const lvl = course.level.toLowerCase().split(" ")[0];
  const c = course.book.cover;
  return (
    <button className="na-course-card" onClick={onClick}>
      <div className="cover" style={{ background: c.bg }}>
        <span className="badge-cat">{course.category}</span>
        {/* decorative pattern */}
        <div className="bg-pattern">
          <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 200 200">
            <circle cx="180" cy="180" r="80" fill={c.accent} opacity="0.18" />
            <circle cx="30" cy="30" r="40" fill={c.accent} opacity="0.12" />
          </svg>
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <BookCover book={course.book} width={110} />
        </div>
      </div>
      <div className="body">
        <div className="src">
          <span className="book-ic"><Icon name="book" size={14} /></span>
          <span>basado en <strong style={{ color: "var(--na-ink)", fontWeight: 600 }}>{course.books && course.books.length > 1 ? `los ${course.books.length} libros de ${course.book.author}` : course.book.title}</strong></span>
        </div>
        <h3>{course.title}</h3>
        <div className="meta">
          <span className={"level " + lvl}>
            <span className="dot"></span>
            {course.level}
          </span>
          <span className="sep">·</span>
          <span><Icon name="clock" size={12} stroke={2} /> {course.duration}</span>
          <span className="sep">·</span>
          <span>{course.modules} módulos</span>
        </div>
      </div>
    </button>
  );
};

window.HomePage = HomePage;
