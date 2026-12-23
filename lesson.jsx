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
          <span>Resumen en video · próximamente</span>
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
        preload="metadata"
        onClick={() => !playing && start()}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", background: "#000" }}
      />
      {/* Aviso de transparencia: la narración es voz sintética (edge-tts). Este
          video son diapositivas, no un avatar; el texto tiene que ser exacto. */}
      <span className="na-ai-badge" title="La narración de este video se generó con inteligencia artificial (voz sintética).">
        <Icon name="spark" size={11} /> Voz IA
      </span>
      {!playing && (
        <button className="na-video-cover" onClick={start} aria-label="Reproducir el video de la lección">
          <span className="play"><Icon name="play" size={28} /></span>
          <span className="na-video-cover-meta">
            <span className="live-dot"></span>
            <span>Video de la lección</span>
            <span className="time">{videoTime || lesson.duration}</span>
          </span>
        </button>
      )}
    </div>
  );
};

// Bloque de prompt con botón "Copiar" que de verdad copia.
// Antes era un <span> sin handler: no hacía absolutamente nada.
const PromptBlock = ({ label, text, html }) => {
  const [copied, setCopied] = React.useState(false);
  const plain = text || stripTags(html || "");

  const copy = () => {
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    };
    const legacy = () => {
      // Fallback para orígenes sin permiso de portapapeles (p. ej. file://).
      try {
        const ta = document.createElement("textarea");
        ta.value = plain;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        if (ok) done();
        else naNotify("Copia el prompt a mano: el navegador bloqueó el portapapeles.");
      } catch (e) {
        naNotify("Copia el prompt a mano: el navegador bloqueó el portapapeles.");
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(plain).then(done).catch(legacy);
    } else {
      legacy();
    }
  };

  return (
    <div className="na-prompt">
      <div className="na-prompt-hd">
        <Icon name="spark" size={13} />
        <span>{label || "Prompt para Claude"}</span>
        <button className={"na-prompt-copy" + (copied ? " copied" : "")} onClick={copy}
          aria-label="Copiar el prompt al portapapeles">
          {copied ? "¡Copiado!" : "Copiar"}
        </button>
      </div>
      {text
        ? <pre>{text}</pre>
        : <pre dangerouslySetInnerHTML={{ __html: html || "" }} />}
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
        // Las citas y los prompts traen el contenido en `text` en unos módulos y
        // en `html` en otros. Leer solo `text` dejaba 31 citas y 2 prompts en
        // blanco (curso de inglés). Ahora aceptamos las dos formas.
        if (b.type === "blockquote")
          return (
            <blockquote key={i}>
              {b.html
                ? <span dangerouslySetInnerHTML={{ __html: b.html }} />
                : b.text}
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
          return <PromptBlock key={i} label={b.label} text={b.text} html={b.html} />;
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

// ---------------- Descarga de la lección ----------------
// Los recursos de las lecciones son marcadores de posición (no existen los PDF),
// así que en vez de un ZIP vacío generamos de verdad un Markdown con todo el
// contenido: texto, recursos listados y el quiz con su respuesta correcta.
const toMarkdown = (course, mod, lesson, c) => {
  const L = [];
  L.push(`# ${lesson.title}`);
  L.push("");
  L.push(`**${course.title}** · Módulo ${mod.n} — ${mod.title} · Lección ${lesson.id} · ${lesson.duration}`);
  L.push("");

  (c.body || []).forEach((b) => {
    if (b.type === "h2") { L.push("", `## ${b.text}`); }
    else if (b.type === "p") { L.push("", stripTags(b.html || b.text || "").replace(/\s+/g, " ").trim()); }
    else if (b.type === "blockquote") {
      L.push("", `> ${stripTags(b.html || b.text || "").replace(/\s+/g, " ").trim()}`);
      if (b.cite) L.push(`> — ${b.cite}`);
    }
    else if (b.type === "ul") { L.push(""); (b.items || []).forEach((it) => L.push(`- ${stripTags(it).trim()}`)); }
    else if (b.type === "callout") {
      L.push("", `> **${b.title || "Nota"}**`, `> ${stripTags(b.html || b.text || "").replace(/\s+/g, " ").trim()}`);
    }
    else if (b.type === "prompt") {
      L.push("", `### ${b.label || "Prompt para Claude"}`, "", "```", (b.text || stripTags(b.html || "")).trim(), "```");
    }
  });

  if ((c.resources || []).length) {
    L.push("", "## Recursos de la lección");
    c.resources.forEach((r) => L.push(`- **${r.title}** — ${r.desc}`));
  }

  if ((c.quiz || []).length) {
    L.push("", "## Comprueba lo que aprendiste");
    c.quiz.forEach((q, i) => {
      L.push("", `${i + 1}. ${q.q}`);
      q.options.forEach((o, j) => L.push(`   ${String.fromCharCode(65 + j)}) ${o}`));
      L.push(`   _Respuesta correcta: ${String.fromCharCode(65 + q.correct)}_`);
    });
  }

  L.push("", "---", `Descargado de Network Academy · ${new Date().toLocaleDateString("es-CO")}`);
  return L.join("\n");
};

const downloadLesson = (course, mod, lesson, c) => {
  try {
    const md = toMarkdown(course, mod, lesson, c);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `NA ${lesson.id} - ${lesson.title}.md`.replace(/[\\/:*?"<>|]/g, "-");
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    naNotify("Lección descargada en Markdown (texto, recursos y quiz).");
  } catch (e) {
    naNotify("No pude generar la descarga en este navegador.");
  }
};

// ---------------- Fila de recurso ----------------
// Un recurso con `url` es un enlace real y se abre en otra pestaña. Los que no la
// tienen son marcadores de posición de la demo (no existe el PDF ni la plantilla),
// así que lo dicen con una etiqueta en vez de fingir que se pueden descargar.
const ResourceRow = ({ r }) => {
  const contenido = (
    <React.Fragment>
      <span className={"ic " + (r.kind === "pdf" || r.kind === "doc" ? "" : "blue")}>
        <Icon name={r.icon} size={20} />
      </span>
      <div>
        <div className="nm">{r.title}</div>
        <div className="ds">{r.desc}</div>
      </div>
    </React.Fragment>
  );

  if (r.url) {
    return (
      <a className="na-resource" href={r.url} target="_blank" rel="noopener noreferrer"
        title={`Abrir en una pestaña nueva: ${r.url}`}>
        {contenido}
        <span className="dl"><Icon name="arrow-right" size={14} /></span>
      </a>
    );
  }

  return (
    <button className="na-resource"
      onClick={() => naNotify("Este recurso es un marcador de posición de la demo: todavía no existe el archivo. Usa «Descargar la lección en Markdown» para llevarte el contenido.")}>
      {contenido}
      <span className="na-soon-tag">próximamente</span>
    </button>
  );
};

const LessonPage = ({ navigate, courseId, lessonId }) => {
  const { COURSES, COURSE_MODULES, DEFAULT_LESSON } = window.NA_DATA;
  const cid = courseId || "especulacion-cava";
  const course = COURSES.find(c => c.id === cid) || COURSES[0];
  const modules = COURSE_MODULES[cid] || [];
  const { lesson, module, prev, next } = resolveLesson(modules, DEFAULT_LESSON[cid], lessonId);
  // El contenido viene del mapa NA_CONTENT[curso][id] que genera .content/build.py
  const courseContent = (window.NA_CONTENT && window.NA_CONTENT[cid]) || {};
  const c = courseContent[lesson.id] || lesson.content || {};
  const isLastModule = module.n === (modules[modules.length - 1] && modules[modules.length - 1].n);
  const hasContent = !!c.body;
  const resources = c.resources || [];
  const quiz = c.quiz || [];

  const done = window.useNADone(cid, lesson.id);
  const finished = window.NA_PROGRESS.isCourseFinished(cid);

  // Tiempo de estudio: cuenta solo mientras la pestaña está visible.
  React.useEffect(() => {
    const iv = setInterval(() => {
      if (!document.hidden) window.NA_PROGRESS.addSeconds(cid, 15);
    }, 15000);
    return () => clearInterval(iv);
  }, [cid, lesson.id]);

  return (
    <div data-screen-label="03 Lesson">
      <div className="na-lesson">
        <LessonSidebar navigate={navigate} course={course} modules={modules} currentId={lesson.id} courseId={cid} />
        <main className="na-lesson-main">
          <div className="na-lesson-crumb">
            <a onClick={() => navigate("course", cid)} style={{ cursor: "pointer" }}>{course.title}</a>
            <Icon name="chevron-right" size={12} />
            <span>Módulo {module.n} · {module.title}</span>
            <Icon name="chevron-right" size={12} />
            <span style={{ color: "var(--na-ink)" }}>Lección {lesson.id}</span>
          </div>

          <h1>{lesson.title}</h1>
          <div className="na-lesson-meta">
            <span className="item"><Icon name="clock" size={14} /> {lesson.duration}</span>
            <span className="item"><Icon name="play" size={12} /> Video + lectura</span>
            {done && <span className="item done"><Icon name="check" size={14} stroke={3} /> Completada</span>}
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
                  <strong>Esta lección todavía no tiene contenido</strong>
                  <span>El temario la declara, pero falta su texto en <code>.content/</code>. El validador del build (<code>python .content/build.py --strict</code>) lo reporta como error.</span>
                </div>
              </div>
            </article>
          )}

          {/* Resources */}
          {resources.length > 0 && (
            <div style={{ marginTop: 40 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18, gap: 16, flexWrap: "wrap" }}>
                <div>
                  <span style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--na-muted)", fontWeight: 600 }}>Recursos de la lección</span>
                  <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: 30, margin: "6px 0 0" }}>Llévalos contigo</h2>
                </div>
                <button className="na-btn na-btn-sm na-btn-ghost" onClick={() => downloadLesson(course, module, lesson, c)}>
                  Descargar la lección en Markdown <Icon name="download" size={14} />
                </button>
              </div>
              <div className="na-resources">
                {resources.map((r, i) => <ResourceRow key={i} r={r} />)}
              </div>
            </div>
          )}

          {/* QUIZ + navegación */}
          <Quiz quiz={quiz} prev={prev} next={next} navigate={navigate} courseId={cid} lessonId={lesson.id}
            finished={finished} />
        </main>
      </div>
    </div>
  );
};

// ---------------- Sidebar ----------------
const LessonSidebar = ({ navigate, course, modules, currentId, courseId }) => {
  const stats = window.useNAProgress(courseId);
  return (
    <aside className="na-lesson-sidebar">
      <div className="crs-hd">
        <span className="back" onClick={() => navigate("course", courseId)}><Icon name="arrow-left" size={12} stroke={2.5} /> Volver al curso</span>
        <div className="ttl">{course.title}</div>
        <div className="meta-row"><strong>{stats.pct}%</strong>&nbsp;completado · {stats.remaining} lecciones restantes</div>
        <Progress value={stats.pct} accent={true} />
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
                {m.lessons.map(l => {
                  const isDone = window.NA_PROGRESS.isDone(courseId, l.id);
                  return (
                    <li key={l.id} className={l.id === currentId ? "current" : (isDone ? "done" : "")}
                      onClick={() => navigate("lesson", courseId, l.id)} style={{ cursor: "pointer" }}>
                      <span className="ic">
                        {isDone ? <Icon name="check" size={11} stroke={3} /> :
                         (l.id === currentId ? <Icon name="play" size={9} /> : null)}
                      </span>
                      <span className="lt">{l.title}</span>
                      <span style={{ fontSize: 11, color: "var(--na-muted)", flex: "none" }}>{l.duration}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </aside>
  );
};

// ---------------- Barra de navegación entre lecciones ----------------
const NextBar = ({ prev, next, navigate, courseId, gate, gateMsg }) => (
  <div className="na-next-bar">
    <div className="prev" onClick={() => prev ? navigate("lesson", courseId, prev.id) : navigate("course", courseId)}>
      <div className="lbl">Anterior</div>
      <div className="ttl">{prev ? prev.title : "Volver al curso"}</div>
    </div>
    <button className="na-btn na-btn-lg na-btn-accent" disabled={!next || gate} style={{ opacity: (!next || gate) ? 0.55 : 1 }}
      title={gate ? gateMsg : undefined}
      onClick={() => !gate && next && navigate("lesson", courseId, next.id)}>
      {next ? "Siguiente lección" : "Última lección del curso"} <Icon name="arrow-right" size={14} />
    </button>
    <div className="next" onClick={() => next && navigate("lesson", courseId, next.id)} style={{ visibility: next ? "visible" : "hidden" }}>
      <div className="lbl">Siguiente · {next ? next.id : ""}</div>
      <div className="ttl">{next ? next.title : ""}</div>
    </div>
  </div>
);

// ---------------- Quiz ----------------
const Quiz = ({ quiz, prev, next, navigate, courseId, lessonId, finished }) => {
  const total = quiz.length;
  const stored = window.NA_PROGRESS.quizResult(courseId, lessonId);

  // Si ya contestó el quiz, se recupera tal cual: antes se perdía al recargar.
  const [answers, setAnswers] = React.useState(() => {
    if (!stored || !stored.chosen) return {};
    const o = {};
    stored.chosen.forEach((v, i) => { if (v !== null && v !== undefined) o[i] = v; });
    return o;
  });

  const answered = Object.keys(answers).length;
  const correct = Object.entries(answers).filter(([i, c]) => quiz[+i] && quiz[+i].correct === c).length;
  const allAnswered = total > 0 && answered === total;
  const passed = allAnswered && correct >= window.NA_PROGRESS.passThreshold(total);
  const done = window.useNADone(courseId, lessonId);

  const pick = (qi, oi) => {
    if (answers[qi] !== undefined) return; // bloqueado una vez respondida
    const nextAnswers = { ...answers, [qi]: oi };
    setAnswers(nextAnswers);
    if (Object.keys(nextAnswers).length === total) {
      const chosen = quiz.map((_, i) => (nextAnswers[i] === undefined ? null : nextAnswers[i]));
      const res = window.NA_PROGRESS.setQuizResult(courseId, lessonId, chosen, quiz);
      if (res.passed) naNotify(`¡Aprobaste! ${res.correct}/${res.total} correctas. Lección ${lessonId} marcada como completada.`);
    }
  };

  const reset = () => {
    setAnswers({});
    window.NA_PROGRESS.clearQuizResult(courseId, lessonId);
    window.NA_PROGRESS.markDone(courseId, lessonId, false);
  };

  if (total === 0) {
    return (
      <div style={{ marginTop: 40 }}>
        <div className="na-lesson-complete">
          <div>
            <strong>{done ? "Lección completada" : "¿Terminaste esta lección?"}</strong>
            <span>Esta lección no tiene quiz. Marca el avance a mano para que quede en tu progreso.</span>
          </div>
          <button className={"na-btn na-btn-sm " + (done ? "na-btn-ghost" : "na-btn-primary")}
            onClick={() => window.NA_PROGRESS.toggleDone(courseId, lessonId)}>
            {done ? "Marcar como pendiente" : "Marcar como completada"}
            {!done && <Icon name="check" size={14} stroke={2.5} />}
          </button>
        </div>
        <NextBar prev={prev} next={next} navigate={navigate} courseId={courseId} />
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
      <p className="sub">Responde en orden. Necesitas {window.NA_PROGRESS.passThreshold(total)} de {total} para marcar la lección como completada.</p>

      {quiz.map((q, qi) => {
        const chosen = answers[qi];
        const isAnswered = chosen !== undefined;
        return (
          <div key={qi} className="na-question">
            <div className="qn">Pregunta {qi + 1} de {total}</div>
            <div className="qt">{q.q}</div>
            <div className="na-options">
              {q.options.map((opt, oi) => {
                let cls = "na-option";
                if (isAnswered) {
                  cls += " locked";
                  if (oi === q.correct) cls += " correct";
                  else if (oi === chosen) cls += " wrong";
                }
                return (
                  <button key={oi} className={cls} onClick={() => pick(qi, oi)} disabled={isAnswered}>
                    <span className="marker">{String.fromCharCode(65 + oi)}</span>
                    <span className="ot">{opt}</span>
                    {isAnswered && oi === q.correct && <span className="badge-right">Correcta</span>}
                    {isAnswered && oi === chosen && oi !== q.correct && <span className="badge-right">Tu respuesta</span>}
                  </button>
                );
              })}
            </div>
            {isAnswered && q.feedback && (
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
            <span><em>{correct}/{total}</em> respuestas correctas · {passed ? "¡Aprobaste!" : "Casi · revisa los recursos"}</span>
          ) : (
            <span style={{ color: "var(--na-muted)", fontWeight: 500 }}>{answered}/{total} preguntas respondidas</span>
          )}
        </div>
        {answered > 0 && (
          <button className="na-btn na-btn-ghost na-btn-sm" onClick={reset}>Reiniciar quiz</button>
        )}
      </div>

      {passed && finished && (
        <div className="na-callout" style={{ marginTop: 22 }}>
          <span className="na-callout-ic"><Icon name="trophy" size={16} /></span>
          <div>
            <strong>Terminaste el curso completo</strong>
            <span>Los 12 módulos quedaron en tu progreso. El certificado verificable todavía no existe en esta demo.</span>
          </div>
        </div>
      )}

      <NextBar prev={prev} next={next} navigate={navigate} courseId={courseId}
        gate={!allAnswered} gateMsg="Responde el quiz para desbloquear la siguiente lección" />
    </div>
  );
};

window.LessonPage = LessonPage;
