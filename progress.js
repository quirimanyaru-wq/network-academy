// Network Academy — Progreso del alumno, persistido en localStorage.
// Vive fuera de data.js a propósito: data.js describe el CURSO (estático),
// esto describe lo que ha hecho el ALUMNO (mutable). Antes el progreso estaba
// hardcodeado en data.js (done/current) y por eso nunca cambiaba.
//
// Estructura guardada bajo "na.progress.v1":
//   lessons[cid][lid] = timestamp de completado
//   quizzes[cid][lid] = { chosen: [..], correct, total, passed, at }
//   seconds[cid]      = segundos acumulados de estudio
//   days              = ["YYYY-MM-DD", ...] días con actividad (para la racha)
(function () {
  const KEY = "na.progress.v1";
  const PASS_RATIO = 0.7;

  const listeners = new Set();

  const blank = () => ({ lessons: {}, quizzes: {}, seconds: {}, days: [] });

  function read() {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (!raw) return blank();
      const parsed = JSON.parse(raw);
      return Object.assign(blank(), parsed || {});
    } catch (e) {
      // Modo privado, cuota llena o JSON corrupto: seguimos en memoria.
      return blank();
    }
  }

  let state = read();

  function persist() {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      /* sin persistencia disponible; la sesión sigue funcionando en memoria */
    }
  }

  function notify() {
    persist();
    listeners.forEach((fn) => {
      try { fn(); } catch (e) { /* un suscriptor roto no debe tumbar el resto */ }
    });
  }

  const dayKey = (d) => {
    const x = d || new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${x.getFullYear()}-${p(x.getMonth() + 1)}-${p(x.getDate())}`;
  };

  function touchDay() {
    const k = dayKey();
    if (!state.days.includes(k)) {
      state.days.push(k);
      state.days.sort();
    }
  }

  const bucket = (map, cid) => (map[cid] = map[cid] || {});

  function modulesFor(cid) {
    const D = window.NA_DATA || {};
    return (D.COURSE_MODULES && D.COURSE_MODULES[cid]) || [];
  }

  function flatLessons(cid) {
    const out = [];
    modulesFor(cid).forEach((m) => m.lessons.forEach((l) => out.push({ lesson: l, module: m })));
    return out;
  }

  // Días consecutivos con actividad terminando hoy o ayer.
  function streak() {
    if (!state.days.length) return 0;
    const set = new Set(state.days);
    const cursor = new Date();
    if (!set.has(dayKey(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
      if (!set.has(dayKey(cursor))) return 0;
    }
    let n = 0;
    while (set.has(dayKey(cursor))) {
      n++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return n;
  }

  const API = {
    PASS_RATIO,
    passThreshold: (total) => Math.ceil(total * PASS_RATIO),

    /** Suscribe un callback a cualquier cambio de progreso. Devuelve el unsubscribe. */
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },

    isDone(cid, lid) {
      return !!(state.lessons[cid] && state.lessons[cid][lid]);
    },

    markDone(cid, lid, done) {
      const on = done === undefined ? true : !!done;
      const b = bucket(state.lessons, cid);
      if (on) {
        if (!b[lid]) { b[lid] = Date.now(); touchDay(); }
      } else if (b[lid]) {
        delete b[lid];
      }
      notify();
    },

    toggleDone(cid, lid) {
      API.markDone(cid, lid, !API.isDone(cid, lid));
    },

    quizResult(cid, lid) {
      return (state.quizzes[cid] && state.quizzes[cid][lid]) || null;
    },

    /** Guarda el resultado de un quiz. chosen = índices elegidos por pregunta. */
    setQuizResult(cid, lid, chosen, quiz) {
      const total = quiz.length;
      let correct = 0;
      quiz.forEach((q, i) => { if (chosen[i] === q.correct) correct++; });
      const passed = correct >= API.passThreshold(total);
      bucket(state.quizzes, cid)[lid] = { chosen: chosen.slice(), correct, total, passed, at: Date.now() };
      if (passed) {
        const b = bucket(state.lessons, cid);
        if (!b[lid]) b[lid] = Date.now();
      }
      touchDay();
      notify();
      return { correct, total, passed };
    },

    clearQuizResult(cid, lid) {
      if (state.quizzes[cid]) delete state.quizzes[cid][lid];
      notify();
    },

    /** Segundos de estudio acumulados (lo llama la vista de lección). */
    addSeconds(cid, s) {
      if (!s || s <= 0) return;
      state.seconds[cid] = (state.seconds[cid] || 0) + s;
      touchDay();
      notify();
    },

    courseStats(cid) {
      const flat = flatLessons(cid);
      const done = flat.filter((x) => API.isDone(cid, x.lesson.id)).length;
      const total = flat.length;
      const quizzes = state.quizzes[cid] || {};
      const quizzesPassed = Object.values(quizzes).filter((q) => q.passed).length;
      const seconds = state.seconds[cid] || 0;
      return {
        done,
        total,
        remaining: total - done,
        pct: total ? Math.round((done / total) * 100) : 0,
        quizzesPassed,
        quizzesTaken: Object.keys(quizzes).length,
        seconds,
        minutes: Math.round(seconds / 60),
        streak: streak(),
        started: done > 0
      };
    },

    /** Primera lección sin completar: el destino natural de "Continuar". */
    nextLessonId(cid) {
      const flat = flatLessons(cid);
      if (!flat.length) return null;
      const pending = flat.find((x) => !API.isDone(cid, x.lesson.id));
      return (pending || flat[flat.length - 1]).lesson.id;
    },

    isCourseFinished(cid) {
      const flat = flatLessons(cid);
      return flat.length > 0 && flat.every((x) => API.isDone(cid, x.lesson.id));
    },

    resetCourse(cid) {
      delete state.lessons[cid];
      delete state.quizzes[cid];
      delete state.seconds[cid];
      notify();
    },

    resetAll() {
      state = blank();
      notify();
    },

    /** Crudo, para depurar desde la consola. */
    snapshot() {
      return JSON.parse(JSON.stringify(state));
    }
  };

  window.NA_PROGRESS = API;

  /**
   * Hook de React: devuelve las estadísticas de un curso y re-renderiza
   * cuando cambia el progreso (desde cualquier componente).
   */
  window.useNAProgress = function useNAProgress(cid) {
    const [, bump] = React.useState(0);
    React.useEffect(() => API.subscribe(() => bump((n) => n + 1)), []);
    return API.courseStats(cid);
  };

  /** Hook de React: ¿está completada esta lección concreta? */
  window.useNADone = function useNADone(cid, lid) {
    const [, bump] = React.useState(0);
    React.useEffect(() => API.subscribe(() => bump((n) => n + 1)), []);
    return API.isDone(cid, lid);
  };
})();
