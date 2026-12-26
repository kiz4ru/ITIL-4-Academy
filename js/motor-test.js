'use strict';
// Selección de preguntas, tiempo y registro de respuestas.

// Elige n preguntas evitando repetir concepto («family»). En práctica prioriza las no vistas.
function uniquePick(pool, n, exam = false) {
  const seen = q => Number(!!data.attempts[q.id]);
  const ordered = exam ? shuffle(pool) : shuffle(pool).sort((a, b) => seen(a) - seen(b));
  const picked = new Set();
  const families = new Set();
  for (const q of ordered) {
    if (picked.size >= n) break;
    if (families.has(q.family)) continue;
    picked.add(q);
    families.add(q.family);
  }
  for (const q of ordered) {
    if (picked.size >= n) break;
    picked.add(q);
  }
  return [...picked];
}

// Simulacro aleatorio con el reparto oficial y, como mucho, una pregunta negativa.
function selectExam() {
  const selected = quotas.flatMap((quota, i) => uniquePick(POOL.filter(q => q.topic === i), quota, true));
  selected.filter(q => q.style === 'Negativa').slice(1).forEach(q => {
    const options = POOL.filter(x => x.topic === q.topic && x.style !== 'Negativa' &&
      !selected.some(s => s.id === x.id || s.family === x.family));
    if (options.length) selected[selected.indexOf(q)] = shuffle(options)[0];
  });
  return shuffle(selected);
}

// Test rápido: una pregunta por bloque y tres más de conceptos distintos.
function selectQuick() {
  const base = topics.map((_, i) => shuffle(POOL.filter(q => q.topic === i))[0]);
  const rest = POOL.filter(q => !base.some(x => x.family === q.family));
  return shuffle([...base, ...uniquePick(rest, 3)]);
}

function start(mode, questions, label, exam = null) {
  if (!questions.length) {
    notify('No hay preguntas pendientes.');
    return;
  }
  const begin = () => {
    const now = Date.now();
    data.session = {
      id: String(now),
      mode,
      label,
      exam,
      // En las de lista («1 y 2», «2 y 3»…) se respeta el orden, como en el examen.
      items: questions.map(q => ({ id: q.id, order: q.style === 'Lista' ? [0, 1, 2, 3] : shuffle([0, 1, 2, 3]) })),
      index: 0,
      answers: {},
      checked: {},
      flags: {},
      started: now,
      deadline: mode === 'exam' ? now + EXAM_MINUTES * 60000 : null
    };
    save();
    navigate('quiz');
  };
  if (data.session) {
    ask('¿Iniciar una nueva sesión?', 'Hay una sesión activa. Se perderán las respuestas del intento anterior que aún no se hayan registrado.', begin, 'Nueva sesión');
  } else {
    begin();
  }
}

function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
}

const secondsLeft = session => Math.max(0, Math.ceil((session.deadline - Date.now()) / 1000));

function record(q, answer) {
  if (answer == null) return;
  const correct = answer === q.correct;
  const stat = data.attempts[q.id] || { n: 0, right: 0 };
  stat.n++;
  if (correct) stat.right++;
  data.attempts[q.id] = stat;
  if (correct) data.errors = data.errors.filter(id => id !== q.id);
  else addError(q.id);
}

function addError(id) {
  if (!data.errors.includes(id)) data.errors.push(id);
}

function finish(auto = false) {
  const session = data.session;
  if (!session) return;
  const close = () => {
    if (data.session?.id !== session.id) return;
    let correct = 0;
    for (const { id } of session.items) {
      const answer = session.answers[id];
      if (answer === byId[id].correct) correct++;
      if (!session.checked[id]) record(byId[id], answer);
      if (answer == null) addError(id);
    }
    const elapsed = Math.floor((Date.now() - session.started) / 1000);
    result = {
      id: session.id,
      mode: session.mode,
      label: session.label,
      exam: session.exam,
      items: session.items,
      answers: session.answers,
      correct,
      total: session.items.length,
      date: Date.now(),
      elapsed: session.mode === 'exam' ? Math.min(EXAM_MINUTES * 60, elapsed) : elapsed
    };
    data.history.push(result);
    data.session = null;
    save();
    resultFilter = 'all';
    navigate('result');
    if (auto) notify('Tiempo agotado. Se ha entregado el examen.');
  };
  if (auto) {
    if (modal.open) modal.close();
    close();
    return;
  }
  const pending = session.items.length - Object.keys(session.answers).length;
  ask('¿Finalizar sesión?', `${plural(pending, 'pregunta', 'preguntas')} sin responder. Podrás revisar todas las soluciones al terminar.`, close, 'Entregar');
}
