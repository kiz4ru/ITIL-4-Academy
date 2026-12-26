'use strict';
// Fragmentos de HTML reutilizables.
const paths = {
  book: 'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
  check: 'M4 13l5 5L20 6',
  bookmark: 'M6 3h12v18l-6-4-6 4Z',
  layers: 'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  retry: 'M3 11a9 9 0 1 1 2 7M3 4v7h7',
  chart: 'M4 20V10m8 10V4m8 16v-7',
  target: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 12h.1',
  bolt: 'M14 2 4 14h7l-1 8 10-12h-7Z',
  paper: 'M6 3h12v18H6ZM9 8h6M9 12h6M9 16h3'
};

const icon = name => `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;

const button = (label, act, kind = 'primary', attributes = '') =>
  `<button type="button" class="btn ${kind}" data-act="${act}" ${attributes}>${label}</button>`;

const bar = (n, label = 'Progreso') =>
  `<div class="bar" role="progressbar" aria-label="${label}" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="100"><i style="width:${n}%"></i></div>`;

const metric = (label, value, sub) =>
  `<div class="card metric"><div class="metric-label">${label}</div><strong>${value}</strong><small>${sub}</small></div>`;

const heading = (title, sub) => `<div class="page-head"><h1>${title}</h1><p>${sub}</p></div>`;

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

function topicRows() {
  return topics.map((topic, i) => {
    const stats = statsTopic(i);
    return `<div class="subject-row">
      <div><strong>${topic}</strong><small>${stats.seen} / ${stats.total} preguntas vistas · ${quotas[i]} en examen</small></div>
      ${bar(stats.rate, 'Acierto en ' + topic)}
      <div class="percent">${stats.n ? stats.rate + '%' : '—'}</div>
    </div>`;
  }).join('');
}

function statsCards() {
  const m = metrics();
  return `<div class="metrics">
    ${metric('Preguntas vistas', `${m.seen}<span class="metric-total"> / ${BANK.length}</span>`, 'Cobertura del banco')}
    ${metric('Acierto global', m.answered ? m.rate + '%' : '—', m.answered + ' respuestas registradas')}
    ${metric('Simulacros', m.exams.length, plural(m.passed, 'aprobado', 'aprobados'))}
    ${metric('Errores pendientes', data.errors.length, 'Para reforzar contenidos')}
  </div>`;
}

function sessionBanner() {
  if (!data.session) return '';
  const kind = data.session.mode === 'exam' ? 'de examen' : 'de práctica';
  return `<div class="notice row between"><span>Tienes una sesión ${kind} en curso.</span>${button('Continuar', 'resume', 'secondary')}</div>`;
}

function favoriteButton(q) {
  const saved = data.favorites.includes(q.id);
  return button(icon('bookmark') + (saved ? 'Guardada' : 'Guardar'), 'fav-' + q.id, 'ghost saveq', `aria-pressed="${saved}"`);
}

const statements = q => q.items
  ? `<ol class="statements">${q.items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ol>`
  : '';
