'use strict';
// Navegación, acciones de los botones, teclado y temporizador.
const pages = {
  inicio: dashboard,
  mapa: mapPage,
  simulacro: examSetup,
  temas: training,
  guia: null, // Tiene su propio contenedor, #book.
  audio: audioPage,
  errores: errorPage,
  saved: savedPage,
  progreso: progress,
  recursos: resources,
  quiz,
  result: results
};
const pageTitles = {
  inicio: 'Preparación Foundation', mapa: 'Mapa mental', simulacro: 'Simulacros', temas: 'Entrenar', guia: 'Guía', audio: 'Escuchar', errores: 'Errores',
  saved: 'Guardadas', progreso: 'Estadísticas', recursos: 'Recursos', quiz: 'Sesión activa', result: 'Resultado'
};

let painted = false; // Indica si #main contiene ya una vista.

// Alterna entre la guía y el resto de vistas. La que se oculta conserva su contenido.
function showContainer() {
  const guide = route === 'guia';
  if (!guide && !book.hidden) stopAudio();
  if (sheet.open) sheet.close();
  document.body.dataset.route = route;
  main.hidden = guide;
  book.hidden = !guide;
  document.title = pageTitles[route] + ' · ITIL 4 Academy';
  markNavigation();
}

function render() {
  showContainer();
  if (route === 'guia') return;
  const focused = document.activeElement?.closest?.('#main [data-act]')?.dataset.act;
  const warning = storageWarn
    ? '<div class="notice">El navegador no permite guardar datos. Exporta el progreso antes de cerrar.</div>'
    : '';
  main.innerHTML = warning + pages[route]();
  painted = true;
  if (route === 'inicio') landscape();
  // Al repintar se conserva el foco para quien usa teclado o lector de pantalla.
  if (focused) main.querySelector(`[data-act="${focused}"]`)?.focus({ preventScroll: true });
  syncTimer();
}

function canOpen(name) {
  if (!Object.hasOwn(pages, name)) return false;
  if (name === 'quiz') return !!data.session;
  if (name === 'guia') return data.session?.mode !== 'exam';
  if (name === 'result') return !!result;
  return true;
}

function navigate(name) {
  if (name === 'guia') return openBook();
  route = canOpen(name) ? name : 'inicio';
  if (location.hash.slice(1) !== route) location.hash = route;
  render();
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
}

window.addEventListener('hashchange', () => {
  const name = location.hash.slice(1) || 'inicio';
  if (name === route || !canOpen(name)) return;
  if (route === 'guia' && name === guideReturn?.route) returnFromGuide();
  else navigate(name);
});

// Al volver atrás desde la guía se recupera la vista tal como estaba.
function returnFromGuide() {
  const { scroll } = guideReturn;
  route = guideReturn.route;
  showContainer();
  window.scrollTo(0, scroll);
  main.focus({ preventScroll: true });
}

function exportProgress() {
  const { history, attempts, errors, favorites } = data;
  const blob = new Blob([JSON.stringify({ history, attempts, errors, favorites }, null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'itil4-progreso.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function toggleFavorite(id) {
  data.favorites = data.favorites.includes(id)
    ? data.favorites.filter(x => x !== id)
    : [...data.favorites, id];
  save();
  render();
}

// Acciones generales. Las que llevan parámetro se escriben «nombre-valor» en data-act.
const actions = {
  quick: () => start('practice', selectQuick(), 'Test rápido'),
  resume: () => {
    if (data.session?.mode === 'exam' && secondsLeft(data.session) === 0) finish(true);
    else navigate('quiz');
  },
  'run-saved': () => start('practice', shuffle(data.favorites.map(id => byId[id])), 'Preguntas guardadas'),
  'start-exam': () => start('exam', selectExam(), 'Simulacro aleatorio'),
  'start-all': () => start('practice', uniquePick(POOL, 20), 'Entrenamiento general'),
  'start-errors': () => start('review', shuffle(data.errors.map(id => byId[id])), 'Repaso de errores'),
  menu: openMenu,
  questions: openQuestions,
  'map-tree': showMapTree,
  'map-story': () => window.scrollTo(0, 0),
  'map-reset': resetMap,
  export: exportProgress
};
const actionsWithValue = {
  exam: n => start('exam', shuffle(BANK.filter(q => q.exam === Number(n))), 'Examen completo ' + n, Number(n)),
  topic: i => start('practice', uniquePick(POOL.filter(q => q.topic === Number(i)), 15), topics[i]),
  chapter: id => start('practice', uniquePick(POOL.filter(q => q.chapter === id), 15), 'Práctica del capítulo'),
  single: id => start('review', [byId[id]], 'Repaso individual'),
  fav: toggleFavorite,
  listen,
  node: id => showNode(atlas[id]),
  theory: openBook,
  history: id => {
    result = data.history.find(entry => entry.id === id);
    resultFilter = 'all';
    navigate('result');
  }
};

// Acciones dentro de una sesión. Reciben la sesión y la pregunta actual.
const moveTo = (session, index) => {
  session.index = Math.min(session.items.length - 1, Math.max(0, index));
  return true;
};
const quizActions = {
  prev: session => moveTo(session, session.index - 1),
  next: session => moveTo(session, session.index + 1),
  go: (session, q, value) => moveTo(session, Number(value)),
  answer: (session, q, value) => {
    if (!session.checked[q.id]) session.answers[q.id] = Number(value);
  },
  check: (session, q) => {
    if (session.mode === 'exam' || session.answers[q.id] == null || session.checked[q.id]) return;
    record(q, session.answers[q.id]);
    session.checked[q.id] = true;
  },
  flag: (session, q) => { session.flags[q.id] = !session.flags[q.id]; }
};

function runQuizAction(name, value) {
  const session = data.session;
  if (!session) return;
  if (name === 'finish') return finish();
  if (name === 'leave') {
    notify(session.mode === 'exam' ? 'El examen sigue contando el tiempo.' : 'Práctica guardada.');
    return navigate('inicio');
  }
  if (!Object.hasOwn(quizActions, name)) return;
  const moved = quizActions[name](session, byId[session.items[session.index].id], value);
  save();
  render();
  if (moved) window.scrollTo(0, 0);
  if (name === 'check') $('.verdict')?.scrollIntoView({ block: 'nearest' });
}

document.addEventListener('click', event => {
  const target = event.target.closest('[data-act],[data-nav]');
  if (!target) return;
  const act = target.dataset.act || target.dataset.nav;
  const split = act.indexOf('-');
  const name = split < 0 ? act : act.slice(0, split);
  const value = split < 0 ? undefined : act.slice(split + 1);

  if (act === 'guia') return openBook();
  if (name === 'read') return openBook(byId[value]?.chapter);
  if (Object.hasOwn(actions, act)) return actions[act]();
  if (Object.hasOwn(actionsWithValue, name)) return actionsWithValue[name](value);
  if (canOpen(act)) {
    event.preventDefault();
    return navigate(act);
  }
  runQuizAction(name, value);
});

document.addEventListener('change', event => {
  if (event.target.id !== 'result-filter') return;
  resultFilter = event.target.value;
  render();
  $('#result-filter').focus();
});

// Teclas A-D para responder durante una sesión.
document.addEventListener('keydown', event => {
  if (event.ctrlKey || event.altKey || event.metaKey || route !== 'quiz' || !data.session) return;
  if (modal.open || sheet.open || document.activeElement.matches('input,select,textarea')) return;
  const position = ['a', 'b', 'c', 'd'].indexOf(event.key.toLowerCase());
  if (position < 0) return;
  const item = data.session.items[data.session.index];
  runQuizAction('answer', item.order[position]);
});

// El temporizador solo funciona mientras hay un examen en curso.
let timerId = null;

function syncTimer() {
  const running = data.session?.mode === 'exam';
  if (running && !timerId) timerId = setInterval(tick, 1000);
  if (!running && timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

function tick() {
  const left = secondsLeft(data.session);
  if (left <= 0) return finish(true);
  const timer = $('#timer');
  if (!timer) return;
  timer.textContent = formatTime(left);
  timer.classList.toggle('urgent', left < 300);
}

if (data.session?.mode === 'exam' && secondsLeft(data.session) === 0) {
  finish(true);
} else {
  const initial = location.hash.slice(1);
  if (initial === 'guia' && canOpen('guia')) {
    openBook().then(() => { if (!painted && route !== 'guia') navigate('inicio'); });
  } else {
    route = data.session ? 'quiz' : canOpen(initial) ? initial : 'inicio';
    render();
  }
}

// Con la web abierta en dos pestañas, cada una recoge lo que guarda la otra en vez de sobrescribirlo.
window.addEventListener('storage', event => {
  if (event.key !== STORE && event.key !== null) return;
  data = loadData();
  if (canOpen(route)) render();
  else navigate('inicio');
});

$('#skip').addEventListener('click', event => {
  event.preventDefault();
  (route === 'guia' ? book : main).focus();
});
