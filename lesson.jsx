// Network Academy — Lesson View

// Reproductor de video de la lección. Si la lección trae `videoUrl`, renderiza
// un <video> real (con el avatar/resumen). Si no, muestra el placeholder.
const LessonVideo = ({ videoUrl, poster, lesson, videoTime }) => {
  const [playing, setPlaying] = React.useState(false);
  const ref = React.useRef(null);

  if (!videoUrl) {
    return (
      <div className="na-video">
        <div className="play"><Icon name="play" size={28} /></div>
        <div className="video-meta">
          <span className="live-dot"></span>
          <span>{lesson.done ? "Reanudar desde donde lo dejaste" : "Comenzar lección"}</span>
          <span className="time">{videoTime || lesson.duration}</span>
        </div>
      </div>
    );
  }

  const start = () => {
    setPlaying(true);
    // arrancar la reproducción tras montar
    setTimeout(() => { if (ref.current) ref.current.play(); }, 0);
  };

  return (
    <div className="na-video na-video-real">
      <video
        ref={ref}
        src={videoUrl}
        poster={poster || undefined}
        controls={playing}
        playsInline
        onClick={() => !playing && start()}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", background: "#000" }}
      />
      {!playing && (
        <button className="na-video-cover" onClick={start} aria-label="Reproducir resumen de la lección">
          <span className="play"><Icon name="play" size={28} /></span>
          <span className="na-video-cover-meta">
            <span className="live-dot"></span>
            <span>Resumen de la lección · con Tatiana</span>
            <span className="time">{videoTime || lesson.duration}</span>
          </span>
        </button>
      )}
    </div>
  );
};

const LessonBody = ({ blocks }) => {
  if (!blocks) return null;
  return (
    <>
      {blocks.map((b, i) => {
        if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
        if (b.type === "p")
          return b.html
            ? <p key={i} dangerouslySetInnerHTML={{ __html: b.html }} />
            : <p key={i}>{b.text}</p>;
        if (b.type === "blockquote")
          return (
            <blockquote key={i}>
              {b.text}
              {b.cite && <cite>{b.cite}</cite>}
            </blockquote>
          );
        if (b.type === "ul")
          return (
            <ul key={i}>
              {b.items.map((it, j) => <li key={j} dangerouslySetInnerHTML={{ __html: it }} />)}
            </ul>
          );
        if (b.type === "prompt")
          return (
            <div key={i} className="na-prompt">
              <div className="na-prompt-hd">
                <Icon name="spark" size={13} />
                <span>{b.label || "Prompt para Claude"}</span>
                <span className="na-prompt-copy">Copiar</span>
              </div>
              <pre>{b.text}</pre>
            </div>
          );
        if (b.type === "callout")
          return (
            <div key={i} className="na-callout">
              <span className="na-callout-ic"><Icon name="lightning" size={16} /></span>
              <div>
                {b.title && <strong>{b.title}</strong>}
                {b.html ? <span dangerouslySetInnerHTML={{ __html: b.html }} /> : <span>{b.text}</span>}
              </div>
            </div>
          );
        return null;
      })}
    </>
  );
};

// Resuelve la lección seleccionada (por id) dentro de los módulos,
// junto a su módulo y sus vecinas (prev/next) en el orden del curso.
const resolveLesson = (modules, defaultId, lessonId) => {
  const flat = [];
  modules.forEach(m => m.lessons.forEach(l => flat.push({ lesson: l, module: m })));
  const id = lessonId || defaultId;
  let idx = flat.findIndex(x => x.lesson.id === id);
  if (idx < 0) idx = 0;
  const { lesson, module } = flat[idx];
  return {
    lesson, module,
    prev: idx > 0 ? flat[idx - 1].lesson : null,
    next: idx < flat.length - 1 ? flat[idx + 1].lesson : null
  };
};

const LessonPage = ({ navigate, courseId, lessonId }) => {
  const { COURSES, COURSE_MODULES, DEFAULT_LESSON } = window.NA_DATA;
  const cid = courseId || "especulacion-cava";
  const course = COURSES.find(c => c.id === cid) || COURSES[0];
  const modules = COURSE_MODULES[cid] || [];
  const { lesson, module, prev, next } = resolveLesson(modules, DEFAULT_LESSON[cid], lessonId);
  // El contenido puede venir inline en la lección o desde el mapa NA_CONTENT[curso][id] (content.js)
  const courseContent = (window.NA_CONTENT && window.NA_CONTENT[cid]) || {};
  const c = lesson.content || courseContent[lesson.id] || {};
  const isLastModule = module.n === (modules[modules.length - 1] && modules[modules.length - 1].n);
  const hasContent = !!c.body;
  const resources = c.resources || [];
  const quiz = c.quiz || [];

  return (
    <div data-screen-label="03 Lesson">
      <div className="na-lesson">
        <LessonSidebar navigate={navigate} course={course} modules={modules} currentId={lesson.id} />
        <main className="na-lesson-main">
          <div className="na-lesson-crumb">
            <a onClick={() => navigate("course")} style={{ cursor: "pointer" }}>{course.title}</a>
            <Icon name="chevron-right" size={12} />
            <span>Módulo {module.n} · {module.title}</span>
            <Icon name="chevron-right" size={12} />
            <span style={{ color: "var(--na-ink)" }}>Lección {lesson.id}</span>
          </div>

          <h1>{lesson.title}</h1>
          <div className="na-lesson-meta">
            <span className="item"><Icon name="clock" size={14} /> {lesson.duration}</span>
            <span className="item"><Icon name="play" size={12} /> Video + lectura</span>
            {isLastModule && <span className="item" style={{ color: "var(--na-accent)", fontWeight: 600 }}><Icon name="spark" size={14} /> Con Claude</span>}
          </div>

          {/* Video */}
          <LessonVideo videoUrl={c.videoUrl} poster={c.videoPoster} lesson={lesson} videoTime={c.videoTime} />

          {/* Prose */}
          {hasContent ? (
            <article className="na-lesson-prose">
              <LessonBody blocks={c.body} />
            </article>
          ) : (
            <article className="na-lesson-prose">
              <p>{lesson.desc}</p>
              <div className="na-callout">
                <span className="na-callout-ic"><Icon name="lightning" size={16} /></span>
                <div>
                  <strong>Lección en preparación</strong>
                  <span>El contenido a fondo de esta lección se publicará próximamente. El módulo 1 y el módulo 12 (Tradear con Claude) ya están desarrollados — empieza por ahí.</span>
                </div>
              </div>
            </article>
          )}

          {/* Resources */}
          {resources.length > 0 && (
            <div style={{ marginTop: 40 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
                <div>
                  <span style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--na-muted)", fontWeight: 600 }}>Recursos de la lección</span>
                  <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: 30, margin: "6px 0 0" }}>Llévalos contigo</h2>
                </div>
                <a style={{ fontSize: 13, color: "var(--na-primary)", fontWeight: 600, cursor: "pointer" }}>Descargar todo (ZIP) ↓</a>
              </div>
              <div className="na-resources">
                {resources.map((r, i) => (
                  <div key={i} className="na-resource">
                    <span className={"ic " + (r.kind === "pdf" || r.kind === "doc" ? "" : "blue")}><Icon name={r.icon} size={20} /></span>
                    <div>
                      <div className="nm">{r.title}</div>
                      <div className="ds">{r.desc}</div>
                    </div>
                    <span className="dl"><Icon name="download" size={14} /></span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* QUIZ + navegación */}
          <Quiz quiz={quiz} prev={prev} next={next} navigate={navigate} />
        </main>
      </div>
    </div>
  );
};

// ---------------- Sidebar ----------------
const LessonSidebar = ({ navigate, course, modules, currentId }) => {
  const done = modules.reduce((a, m) => a + m.lessons.filter(l => l.done).length, 0);
  const total = modules.reduce((a, m) => a + m.lessons.length, 0);
  const pct = Math.round((done / total) * 100);
  const remaining = total - done;
  return (
    <aside className="na-lesson-sidebar">
      <div className="crs-hd">
        <span className="back" onClick={() => navigate("course")}><Icon name="arrow-left" size={12} stroke={2.5} /> Volver al curso</span>
        <div className="ttl">{course.title}</div>
        <div className="meta-row"><strong>{pct}%</strong>&nbsp;completado · {remaining} lecciones restantes</div>
        <Progress value={pct} accent={true} />
      </div>
      <div className="modlist">
        {modules.map(m => {
          const moduleHasCurrent = m.lessons.some(l => l.id === currentId);
          return (
            <div key={m.n} className="mod-block">
              <div className="mh">
                <span className="num">{m.n}</span>
                <span>Módulo {m.n}</span>
                {moduleHasCurrent && <span style={{ color: "var(--na-accent)", marginLeft: "auto" }}>● EN CURSO</span>}
              </div>
              <div className="mt">{m.title}</div>
              <ul>
                {m.lessons.map(l => (
                  <li key={l.id} className={l.id === currentId ? "current" : (l.done ? "done" : "")}
                    onClick={() => navigate("lesson", l.id)} style={{ cursor: "pointer" }}>
                    <span className="ic">
                      {l.done ? <Icon name="check" size={11} stroke={3} /> :
                       (l.id === currentId ? <Icon name="play" size={9} /> : null)}
                    </span>
                    <span className="lt">{l.title}</span>
                    <span style={{ fontSize: 11, color: "var(--na-muted)", flex: "none" }}>{l.duration}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </aside>
  );
};

// ---------------- Quiz ----------------
const Quiz = ({ quiz, prev, next, navigate }) => {
  const [answers, setAnswers] = React.useState({}); // index -> chosen
  const total = quiz.length;
  const answered = Object.keys(answers).length;
  const correct = Object.entries(answers).filter(([i, c]) => quiz[+i].correct === c).length;
  const allAnswered = total > 0 && answered === total;

  const pick = (qi, oi) => {
    if (answers[qi] !== undefined) return; // locked
    setAnswers({ ...answers, [qi]: oi });
  };

  if (total === 0) {
    return (
      <div className="na-next-bar" style={{ marginTop: 40 }}>
        <div className="prev" onClick={() => prev && navigate("lesson", prev.id)} style={{ visibility: prev ? "visible" : "hidden" }}>
          <div className="lbl">Anterior</div>
          <div className="ttl">{prev ? prev.title : ""}</div>
        </div>
        <button className="na-btn na-btn-lg na-btn-accent" disabled={!next} style={{ opacity: next ? 1 : 0.55 }}
          onClick={() => next && navigate("lesson", next.id)}>
          Siguiente lección <Icon name="arrow-right" size={14} />
        </button>
        <div className="next" onClick={() => next && navigate("lesson", next.id)} style={{ visibility: next ? "visible" : "hidden" }}>
          <div className="lbl">Siguiente · {next ? next.id : ""}</div>
          <div className="ttl">{next ? next.title : ""}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="na-quiz">
      <div className="hd">
        <span className="ic"><Icon name="lightning" size={20} /></span>
        <div>
          <div className="eyebrow">Quiz · {total} preguntas</div>
          <h2>Comprueba lo que aprendiste</h2>
        </div>
      </div>
      <p className="sub">Responde en orden. Necesitas {Math.ceil(total * 0.7)} de {total} para marcar la lección como completada.</p>

      {quiz.map((q, qi) => {
        const chosen = answers[qi];
        const answered = chosen !== undefined;
        return (
          <div key={qi} className="na-question">
            <div className="qn">Pregunta {qi + 1} de {total}</div>
            <div className="qt">{q.q}</div>
            <div className="na-options">
              {q.options.map((opt, oi) => {
                let cls = "na-option";
                if (answered) {
                  cls += " locked";
                  if (oi === q.correct) cls += " correct";
                  else if (oi === chosen) cls += " wrong";
                } else if (chosen === oi) cls += " selected";
                return (
                  <button key={oi} className={cls} onClick={() => pick(qi, oi)}>
                    <span className="marker">{String.fromCharCode(65 + oi)}</span>
                    <span className="ot">{opt}</span>
                    {answered && oi === q.correct && <span className="badge-right">Correcta</span>}
                    {answered && oi === chosen && oi !== q.correct && <span className="badge-right">Tu respuesta</span>}
                  </button>
                );
              })}
            </div>
            {answered && (
              <div className={"na-feedback " + (chosen === q.correct ? "good" : "bad")}>
                {chosen === q.correct ? q.feedback.good : q.feedback.bad}
              </div>
            )}
          </div>
        );
      })}

      <div className="na-quiz-footer">
        <div className="score">
          {allAnswered ? (
            <span><em>{correct}/{total}</em> respuestas correctas · {correct >= Math.ceil(total * 0.7) ? "¡Aprobaste!" : "Casi · revisa los recursos"}</span>
          ) : (
            <span style={{ color: "var(--na-muted)", fontWeight: 500 }}>{answered}/{total} preguntas respondidas</span>
          )}
        </div>
        {allAnswered && (
          <button className="na-btn na-btn-primary" onClick={() => setAnswers({})}>
            Reiniciar quiz
          </button>
        )}
      </div>

      {/* Next bar */}
      <div className="na-next-bar">
        <div className="prev" onClick={() => prev ? navigate("lesson", prev.id) : navigate("course")}>
          <div className="lbl">Anterior</div>
          <div className="ttl">{prev ? prev.title : "Volver al curso"}</div>
        </div>
        <button className="na-btn na-btn-lg na-btn-accent" disabled={!allAnswered || !next} style={{ opacity: allAnswered && next ? 1 : 0.55 }}
          onClick={() => allAnswered && next && navigate("lesson", next.id)}>
          Siguiente lección <Icon name="arrow-right" size={14} />
        </button>
        <div className="next" onClick={() => next && navigate("lesson", next.id)} style={{ visibility: next ? "visible" : "hidden" }}>
          <div className="lbl">Siguiente · {next ? next.id : ""}</div>
          <div className="ttl">{next ? next.title : ""}</div>
        </div>
      </div>
    </div>
  );
};

window.LessonPage = LessonPage;
