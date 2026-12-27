'use strict';
// Datos de la aplicación, progreso guardado y utilidades básicas.
const BANK = (window.BANK || []).sort((a, b) => a.id.localeCompare(b.id));
// Sin prototipo: solo contiene las preguntas, aunque se busque un nombre como «constructor».
const byId = Object.assign(Object.create(null), Object.fromEntries(BANK.map(q => [q.id, q])));
// Los exámenes completos se reservan: no aparecen en simulacros aleatorios ni en práctica.
const POOL = BANK.filter(q => !q.exam);
const EXAMS = [...new Set(BANK.filter(q => q.exam).map(q => q.exam))].sort();

const topics = [
  'Conceptos de gestión de servicios',
  'Principios guía',
  'Cuatro dimensiones',
  'Sistema de valor del servicio',
  'Cadena de valor del servicio',
  'Propósito y términos de prácticas',
  'Siete prácticas en profundidad'
];
const descriptions = [
  'Roles, valor, utilidad, garantía, salidas y resultados.',
  'Las siete recomendaciones que orientan decisiones.',
  'Personas, tecnología, proveedores y procesos.',
  'Entradas, componentes, gobernanza y valor.',
  'Las seis actividades y su aplicación.',
  'Propósitos, activos, configuración, eventos y despliegues.',
  'Incidencias, problemas, cambios, solicitudes, mesa, mejora y niveles de servicio.'
];
const quotas = [5, 6, 2, 1, 2, 7, 17]; // Preguntas por bloque en el examen oficial.
const PASS_MARK = 26;
const EXAM_MINUTES = 60;
const byTopic = topics.map((_, i) => BANK.filter(q => q.topic === i));

const STORE = 'itil4-academy-public-v1';
const $ = selector => document.querySelector(selector);
const main = $('#main');
const modal = $('#modal');

let storageWarn = false;
let route = 'inicio';
let result = null;
let resultFilter = 'all';

// El progreso guardado puede estar dañado, ser de otra versión o haberlo cambiado otra página
// del mismo dominio. Se reconstruye campo a campo y se descarta lo que no encaja.
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const asList = value => Array.isArray(value) ? value : [];
const asCount = value => Number.isFinite(value) && value > 0 ? value : 0;
const asEntries = value => isObject(value) ? Object.entries(value).filter(([id]) => byId[id]) : [];
const isOption = value => [0, 1, 2, 3].includes(value);
const knownIds = value => [...new Set(asList(value).filter(id => typeof id === 'string' && byId[id]))];
const cleanAnswers = value => Object.fromEntries(asEntries(value).filter(([, option]) => isOption(option)));
const cleanMarks = value => Object.fromEntries(asEntries(value).filter(([, mark]) => mark === true));

function cleanItem({ id, order }) {
  const valid = asList(order).length === 4 && new Set(order).size === 4 && order.every(isOption);
  return { id, order: valid ? [...order] : [0, 1, 2, 3] };
}

// Parte común de una sesión en curso y de una entrada del historial.
function cleanTest(test) {
  if (!isObject(test)) return null;
  const items = asList(test.items);
  if (!items.length || !items.every(item => isObject(item) && typeof item.id === 'string' && byId[item.id])) return null;
  return {
    id: String(test.id).replace(/[^\w-]/g, ''),
    mode: ['exam', 'review'].includes(test.mode) ? test.mode : 'practice',
    label: String(test.label ?? 'Sesión'),
    exam: EXAMS.includes(test.exam) ? test.exam : null,
    items: items.map(cleanItem),
    answers: cleanAnswers(test.answers)
  };
}

function cleanEntry(entry) {
  const test = cleanTest(entry);
  if (!test) return null;
  const total = test.items.length;
  return { ...test, total, correct: Math.min(total, asCount(entry.correct)), date: asCount(entry.date), elapsed: asCount(entry.elapsed) };
}

function cleanSession(session) {
  const test = cleanTest(session);
  if (!test) return null;
  const started = asCount(session.started) || Date.now();
  const limit = started + EXAM_MINUTES * 60000;
  return {
    ...test,
    index: Math.min(test.items.length - 1, Math.floor(asCount(session.index))),
    checked: cleanMarks(session.checked),
    flags: cleanMarks(session.flags),
    started,
    deadline: test.mode === 'exam' ? Math.min(limit, asCount(session.deadline) || limit) : null
  };
}

function cleanAttempts(attempts) {
  return Object.fromEntries(asEntries(attempts).flatMap(([id, stat]) => {
    const n = asCount(stat?.n);
    return n ? [[id, { n, right: Math.min(n, asCount(stat.right)) }]] : [];
  }));
}

function loadData() {
  let stored = {};
  try {
    stored = JSON.parse(localStorage.getItem(STORE));
  } catch {
    // Almacenamiento bloqueado o dañado: se empieza de cero.
  }
  if (!isObject(stored)) stored = {};
  return {
    history: asList(stored.history).map(cleanEntry).filter(Boolean),
    attempts: cleanAttempts(stored.attempts),
    errors: knownIds(stored.errors),
    favorites: knownIds(stored.favorites),
    read: [...new Set(asList(stored.read).filter(id => typeof id === 'string'))],
    chapter: typeof stored.chapter === 'string' ? stored.chapter : null,
    session: cleanSession(stored.session)
  };
}

let data = loadData();

function save() {
  try {
    localStorage.setItem(STORE, JSON.stringify(data));
  } catch {
    storageWarn = true;
  }
}

function escapeHtml(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value ?? '').replace(/[&<>"']/g, char => entities[char]);
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const pct = (part, total) => total ? Math.round(part / total * 1000) / 10 : 0;

function sumAttempts(attempts) {
  const n = attempts.reduce((sum, x) => sum + x.n, 0);
  const right = attempts.reduce((sum, x) => sum + x.right, 0);
  return { n, right, rate: pct(right, n) };
}

function metrics() {
  const attempts = Object.values(data.attempts);
  const { n, right, rate } = sumAttempts(attempts);
  const exams = data.history.filter(entry => entry.mode === 'exam');
  return {
    seen: attempts.length,
    answered: n,
    right,
    rate,
    exams,
    passed: exams.filter(entry => entry.correct >= PASS_MARK).length,
    best: Math.max(0, ...exams.map(entry => pct(entry.correct, entry.total)))
  };
}

function statsTopic(i) {
  const attempts = byTopic[i].map(q => data.attempts[q.id]).filter(Boolean);
  return { total: byTopic[i].length, seen: attempts.length, ...sumAttempts(attempts) };
}
