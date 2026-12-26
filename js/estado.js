'use strict';
// Datos de la aplicación, progreso guardado y utilidades básicas.
const BANK = (window.BANK || []).sort((a, b) => a.id.localeCompare(b.id));
const byId = Object.fromEntries(BANK.map(q => [q.id, q]));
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
let data = loadData();
let route = 'inicio';
let result = null;
let resultFilter = 'all';

function loadData() {
  const empty = { history: [], attempts: {}, errors: [], favorites: [], read: [], session: null };
  let stored = {};
  try {
    stored = JSON.parse(localStorage.getItem(STORE)) || {};
  } catch {
    // Almacenamiento bloqueado o dañado: se empieza de cero.
  }
  const loaded = { ...empty, ...stored };
  // Descarta referencias a preguntas que ya no existen para que no rompan las vistas.
  const known = items => items.every(item => byId[item.id]);
  loaded.history = loaded.history.filter(entry => known(entry.items));
  loaded.errors = loaded.errors.filter(id => byId[id]);
  loaded.favorites = loaded.favorites.filter(id => byId[id]);
  loaded.attempts = Object.fromEntries(Object.entries(loaded.attempts).filter(([id]) => byId[id]));
  if (loaded.session && !known(loaded.session.items)) loaded.session = null;
  return loaded;
}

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
