'use strict';

function examTrend(m) {
  if (!m.exams.length) return '<p class="muted">Completa tu primer examen para ver la evolución.</p>';
  const rows = m.exams.slice(-12).map(entry => {
    const score = pct(entry.correct, entry.total);
    return `<div class="trend-row"><div class="row between small"><span>${new Date(entry.date).toLocaleDateString('es-ES')}</span><strong>${score}%</strong></div>${bar(score, 'Nota')}</div>`;
  });
  return `${rows.join('')}<p class="small muted">Umbral oficial: 65%.</p>`;
}

function historyRow(entry) {
  const score = pct(entry.correct, entry.total);
  const date = new Date(entry.date).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' });
  return `<div class="history-row">
    <div><strong>${escapeHtml(entry.label)}</strong><div class="small muted">${date} · ${entry.correct}/${entry.total} · ${formatTime(entry.elapsed || 0)}</div></div>
    <div class="row"><span class="tag ${score >= 65 ? 'good' : 'bad'}">${score}%</span>${button('Revisar', 'history-' + entry.id, 'secondary')}</div>
  </div>`;
}

function progress() {
  const m = metrics();
  return `${heading('Estadísticas', 'Tu actividad y resultados se guardan automáticamente en este navegador.')}
    ${statsCards()}
    <div class="two">
      <div class="card"><h2>Rendimiento por área</h2>${topicRows()}</div>
      <div class="card"><h2>Evolución en simulacros</h2><p class="muted small">Mejor nota: ${m.exams.length ? m.best + '%' : '—'}</p>${examTrend(m)}</div>
    </div>
    <div class="section-title"><h2>Historial de sesiones</h2>${button('Exportar progreso', 'export', 'ghost')}</div>
    <div class="card">${data.history.length
      ? [...data.history].reverse().map(historyRow).join('')
      : '<div class="empty">Todavía no has terminado ninguna sesión.</div>'}</div>`;
}
