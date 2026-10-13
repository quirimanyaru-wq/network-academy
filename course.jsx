// Network Academy — Course Detail

// Minutos -> "1 h 12 min" / "48 min"
const fmtMinutes = (min) => {
  if (!min) return "0 min";
  const h = Math.floor(min / 60);
  const m = min % 60;
  return h ? `${h} h ${m} min` : `${m} min`;
};

// Reproductor del tráiler en una capa modal. Antes "Ver tráiler" no hacía nada.
const VideoModal = ({ url, title, onClose }) => {
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("na-modal-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("na-modal-open");
    };
  }, [onClose]);

  return (
    <div className="na-modal" role="dialog" aria-modal="true" aria-label={`Tráiler: ${title}`} onClick={onClose}>
      <div className="na-modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="na-modal-hd">
          <div>
            <div className="eyebrow">Tráiler del curso</div>
            <strong>{title}</strong>
          </div>
          <button className="na-modal-close" onClick={onClose} aria-label="Cerrar tráiler">
            <Icon name="x" size={16} stroke={2.2} />
          </button>
        </div>
        <video src={url} controls autoPlay playsInline style={{ width: "100%", display: "block", background: "#000" }} />
        <div className="na-modal-note">
          Bienvenida del curso, presentada por <strong>Tatiana</strong>, un avatar generado con IA.
          El video se engancha declarando <code>introVideo</code> en el curso, dentro de <code>data.js</code>.
        </div>
      </div>
    </div>
  );
};

const CoursePage = ({ navigate, courseId }) => {
  const { COURSES, COURSE_MODULES } = window.NA_DATA;
  const course = COURSES.find(c => c.id === courseId) || COURSES[0];
  const cid = course.id;
  const modules = COURSE_MODULES[cid] || [];
  const isClaudeModule = (m) => m.n === course.modules; // el último módulo es el de Claude
  const [open, setOpen] = React.useState({ 1: true });
  const [tab, setTab] = React.useState("temario");
  const [trailer, setTrailer] = React.useState(null);

  const stats = window.useNAProgress(cid);

  // Lección "en curso" real: la primera sin completar (antes era un `current: true`
  // fijo en data.js, así que el botón siempre apuntaba al mismo sitio).
  const continueId = window.NA_PROGRESS.nextLessonId(cid);
  let curMod = modules[0];
  let curLesson = modules[0] && modules[0].lessons[0];
  modules.forEach(m => m.lessons.forEach(l => {
    if (l.id === continueId) { curMod = m; curLesson = l; }
  }));

  const courseContent = (window.NA_CONTENT && window.NA_CONTENT[cid]) || {};
  const totalQuizzes = Object.values(courseContent).filter(c => (c.quiz || []).length > 0).length;
  // El tráiler es la BIENVENIDA DEL CURSO, declarada con `introVideo` en data.js.
  // Antes caía al primer video de lección que hubiera, y eso hacía pasar un video
  // de lección por tráiler del curso. Si no existe, el botón lo dice.
  const trailerUrl = course.introVideo || null;

  const completed = stats.done;
  const total = stats.total;
  const pct = stats.pct;

  return (
    <div data-screen-label="02 Course detail">
      <section className="na-cd-hero">
        <div className="na-cd-hero-inner">
          <div className="na-breadcrumb">
            <a onClick={() => navigate("home")}>Cursos</a>
            <span className="sep">/</span>
            <a onClick={() => navigate("home")}>{course.category}</a>
            <span className="sep">/</span>
            <span className="current">{course.title}</span>
          </div>
          <div className="na-cd-grid">
            <div className="left">
              <span className="eyebrow-dark"><span className="dot"></span>Curso · {course.category} · {course.level}</span>
              <h1>{course.title}</h1>
              <p className="lead">{course.subtitle}</p>

              <div className="na-cd-meta">
                <div className="item">
                  <span className="lbl">Instructor</span>
                  <span className="val">{course.instructor.name}</span>
                </div>
                <div className="item">
                  <span className="lbl">Nivel</span>
                  <span className="val row"><span className="dot"></span>{course.level}</span>
                </div>
                <div className="item">
                  <span className="lbl">Duración</span>
                  <span className="val">{course.duration}</span>
                </div>
                <div className="item">
                  <span className="lbl">Módulos</span>
                  <span className="val">{course.modules} · {course.lessons} lecciones</span>
                </div>
                <div className="item">
                  <span className="lbl">Idioma</span>
                  <span className="val">Español · subs EN</span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <button className="na-btn na-btn-lg na-btn-accent" onClick={() => navigate("lesson", cid, curLesson.id)}>
                  {stats.done === 0 ? "Empezar el curso"
                    : (stats.done >= total ? "Repasar el curso" : `Continuar · módulo ${curMod.n}`)}
                  <Icon name="arrow-right" size={16} />
                </button>
                <button className="na-btn na-btn-lg na-btn-ghost" style={{ background: "rgba(255,255,255,0.08)", color: "white", borderColor: "rgba(255,255,255,0.2)" }}
                  onClick={() => trailerUrl
                    ? setTrailer(trailerUrl)
                    : naNotify("La bienvenida de este curso todavía no está producida. Hay 39 videos planificados y 38 por grabar: mira `.content/guiones-video/`.")}>
                  <Icon name="play" size={14} /> Ver tráiler
                </button>
              </div>
            </div>

            <div className="cover-side">
              <div style={{ display: "flex", gap: 14, justifyContent: "center" }}>
                {course.books.map((b, i) => (
                  <BookCover key={i} book={b} width={course.books.length > 1 ? (i === 0 ? 200 : 160) : 250} />
                ))}
              </div>
              <div className="source-tag">
                <span className="ic"><Icon name="book" size={16} /></span>
                <div>
                  <div className="lbl">{course.books.length > 1 ? `Libros base · ${course.books.length} obras` : "Libro base"}</div>
                  <div className="ttl">{course.books.map(b => b.title).join(" + ")}</div>
                  <div style={{ fontSize: 12, color: "var(--na-muted)" }}>{course.book.author}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="na-cd-body">
        <div>
          {/* Tabs */}
          <div style={{ display: "flex", gap: "4px", borderBottom: "1px solid var(--na-line)", marginBottom: 32 }}>
            {[
              { id: "temario", label: "Temario" },
              { id: "sobre", label: "Sobre el curso" },
              { id: "instructor", label: "Instructor" },
              { id: "reviews", label: "Reseñas" }
            ].map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                style={{
                  padding: "12px 18px",
                  fontWeight: tab === t.id ? 700 : 500,
                  color: tab === t.id ? "var(--na-primary)" : "var(--na-muted)",
                  borderBottom: tab === t.id ? "2px solid var(--na-primary)" : "2px solid transparent",
                  marginBottom: -1,
                  fontSize: 14
                }}>{t.label}</button>
            ))}
          </div>

          {tab === "temario" && (
            <>
              <h2>Temario · {course.modules} módulos, {course.lessons} lecciones</h2>
              <p className="sub">Avanza módulo a módulo, con práctica y un examen en cada paso. El módulo {course.modules} — {modules[modules.length - 1] ? modules[modules.length - 1].title.toLowerCase() : "con Claude"} — es exclusivo de este curso.</p>

              <div className="na-accordion">
                {modules.map(m => {
                  const isOpen = open[m.n];
                  const done = m.lessons.filter(l => window.NA_PROGRESS.isDone(cid, l.id)).length;
                  const isClaude = isClaudeModule(m);
                  return (
                    <div key={m.n} className={"na-mod" + (isOpen ? " open" : "") + (isClaude ? " na-mod-claude" : "")}>
                      <button className="na-mod-head" onClick={() => setOpen({ ...open, [m.n]: !isOpen })}>
                        <div className="na-mod-num">{m.n < 10 ? "0" + m.n : m.n}</div>
                        <div className="na-mod-info">
                          <div className="ttl">{m.title}{isClaude && <span className="na-mod-tag"><Icon name="spark" size={11} /> Con IA</span>}</div>
                          <div className="lns">{m.lessons.length} lecciones{done > 0 ? ` · ${done} de ${m.lessons.length} completadas` : ""}</div>
                        </div>
                        <div className="na-mod-time">{m.duration}</div>
                        <div className="na-mod-chev"><Icon name="chevron-down" size={16} /></div>
                      </button>
                      <div className="na-mod-body">
                        <div>
                          <ul>
                            {m.lessons.map(l => {
                              const isDone = window.NA_PROGRESS.isDone(cid, l.id);
                              const isCurrent = l.id === continueId && stats.done < total;
                              return (
                                <li key={l.id} className={isDone ? "done" : (isCurrent ? "current" : "")}
                                  onClick={() => navigate("lesson", cid, l.id)} style={{ cursor: "pointer" }}>
                                  <span className="ln-ic">
                                    {isDone ? <Icon name="check" size={12} stroke={2.5} /> : (isCurrent ? <Icon name="play" size={10} /> : <span style={{ fontSize: 11, fontWeight: 600 }}>{l.id}</span>)}
                                  </span>
                                  <span className="ln-main">
                                    <span className="ln-title">{l.title}</span>
                                    {l.desc && <span className="ln-desc">{l.desc}</span>}
                                  </span>
                                  <span className="ln-meta">
                                    {l.duration}
                                    {isCurrent && <span className="badge"> · EN CURSO</span>}
                                  </span>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {tab === "sobre" && (
            <>
              <h2>Sobre este curso</h2>
              <p className="sub">{course.about.why}</p>
              <div style={{ fontSize: 16, lineHeight: 1.75, color: "var(--na-ink-soft)" }}>
                {course.about.intro.map((p, i) => <p key={i}>{p}</p>)}
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: 26, marginTop: 32 }}>{course.about.learnTitle}</h3>
                <ul style={{ paddingLeft: 18 }}>
                  {course.about.learn.map((it, i) => <li key={i}>{it}</li>)}
                </ul>

                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: 26, marginTop: 32 }}>Fuentes del curso</h3>
                <div className="na-resources" style={{ marginTop: 14 }}>
                  {course.sources.map((s, i) => {
                    const contenido = (
                      <React.Fragment>
                        <span className={"ic " + (s.kind === "book" ? "" : "blue")}>
                          <Icon name={s.kind === "book" ? "book" : (s.kind === "spark" ? "spark" : "link")} size={20} />
                        </span>
                        <div>
                          <div className="nm">{s.title}</div>
                          <div className="ds">{s.desc}</div>
                        </div>
                      </React.Fragment>
                    );
                    // Las fuentes con url verificada se abren en otra pestaña; el
                    // resto son libros de referencia (no hay enlace que dar).
                    return s.url ? (
                      <a key={i} className="na-resource static" href={s.url} target="_blank" rel="noopener noreferrer">
                        {contenido}
                        <span className="dl"><Icon name="arrow-right" size={14} /></span>
                      </a>
                    ) : (
                      <div key={i} className="na-resource static">{contenido}</div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {tab === "instructor" && (
            <>
              <h2>Quién guía el curso</h2>
              <p className="sub">El método y la fuente detrás de cada lección.</p>
              <div style={{ display: "flex", gap: 24, alignItems: "flex-start", padding: 24, border: "1px solid var(--na-line)", borderRadius: 16, background: "white" }}>
                <div style={{ width: 96, height: 96, borderRadius: 18, background: "var(--na-primary)", color: "white", display: "grid", placeItems: "center", fontSize: 32, fontWeight: 700, flex: "none" }}>{course.instructor.initials}</div>
                <div>
                  <h3 style={{ margin: 0, fontSize: 22, letterSpacing: "-0.01em" }}>{course.instructor.name}</h3>
                  <div style={{ color: "var(--na-muted)", marginTop: 4 }}>{course.instructor.role}</div>
                  <p style={{ marginTop: 14, lineHeight: 1.7, color: "var(--na-ink-soft)" }}>{course.instructor.bio}</p>
                </div>
              </div>
            </>
          )}

          {tab === "reviews" && (
            <>
              <h2>Reseñas</h2>
              {/* Antes esta pestaña mostraba "4.9 / 5" y tres testimonios inventados
                  con nombres y ciudades ficticios. Se retiraron por ser publicidad
                  engañosa; aquí queda el estado vacío hasta tener reseñas reales. */}
              <div className="na-empty">
                <span className="ic"><Icon name="users" size={22} /></span>
                <div>
                  <strong>Todavía no hay reseñas verificadas</strong>
                  <span>Este curso aún no tiene estudiantes que hayan terminado y dejado su opinión. Las reseñas se publicarán solo de cuentas reales, sin editar y con la nota media calculada a partir de ellas — no con una cifra fija.</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* RIGHT RAIL */}
        <div>
          <div className="na-rail-card">
            <span style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--na-accent)", fontWeight: 700 }}>
              {stats.done === 0 ? "Sin empezar" : (stats.done >= total ? "Curso terminado" : "En curso")}
            </span>
            <h3 style={{ marginTop: 6 }}>Tu progreso</h3>
            <div className="pgrow">
              <span>{completed} de {total} lecciones</span>
              <strong style={{ color: "var(--na-ink)" }}>{pct}%</strong>
            </div>
            <Progress value={pct} accent={true} />

            <div className="breakdown">
              <div className="row"><span className="ic"><Icon name="clock" size={16} /></span>Tiempo dedicado <span className="val">{fmtMinutes(stats.minutes)}</span></div>
              <div className="row"><span className="ic"><Icon name="trophy" size={16} /></span>Quizzes aprobados <span className="val">{stats.quizzesPassed} / {totalQuizzes}</span></div>
              <div className="row"><span className="ic"><Icon name="spark" size={16} /></span>Racha actual <span className="val">{stats.streak === 1 ? "1 día" : `${stats.streak} días`}</span></div>
            </div>

            <button className="na-btn na-btn-primary" style={{ width: "100%" }} onClick={() => navigate("lesson", cid, curLesson.id)}>
              {stats.done === 0 ? "Empezar" : (stats.done >= total ? "Repasar" : "Continuar")} — Módulo {curMod.n} · Lección {curLesson.id}
              <Icon name="arrow-right" size={14} />
            </button>

            {(stats.done > 0 || stats.seconds > 0) && (
              <button className="na-btn na-btn-sm na-btn-ghost na-reset"
                onClick={() => {
                  window.NA_PROGRESS.resetCourse(cid);
                  naNotify("Progreso de este curso borrado. Empiezas de cero.");
                }}>
                Reiniciar mi progreso
              </button>
            )}

            <div className="includes" style={{ marginTop: 24 }}>
              <h4>Este curso incluye</h4>
              <div className="breakdown">
                {course.includes.map((it, i) => (
                  <div key={i} className="row">
                    <span className="ic"><Icon name={it.icon} size={14} /></span>
                    {it.text}
                    {it.soon && <span className="na-soon-tag" title="Todavía no existe">próximamente</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {trailer && <VideoModal url={trailer} title={course.title} onClose={() => setTrailer(null)} />}
      <Footer />
    </div>
  );
};

window.CoursePage = CoursePage;
