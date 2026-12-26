'use strict';

function errorPage() {
  const list = data.errors.map(id => byId[id]);
  const intro = sessionBanner() + heading('Repaso de errores', 'Las preguntas se retiran de esta lista cuando vuelves a responderlas correctamente.');
  if (!list.length) {
    return `${intro}<div class="card empty"><h2>No tienes errores pendientes</h2><p>Aquí aparecerán las preguntas que falles en un examen o en una práctica.</p>${button('Empezar entrenamiento', 'temas')}</div>`;
  }
  return `${intro}
    <div class="card row between">
      <div><h2>${plural(list.length, 'pendiente', 'pendientes')}</h2><p class="muted small">Repasa las preguntas exactas que fallaste.</p></div>
      ${button('Repetir errores', 'start-errors')}
    </div>
    <div class="section-title"><h2>Por reforzar</h2></div>
    <div class="card">${list.map(q => `<div class="history-row">
      <div><strong>${escapeHtml(q.question)}</strong><div class="small muted">${topics[q.topic]}</div></div>
      ${button('Practicar', 'single-' + q.id, 'secondary')}
    </div>`).join('')}</div>`;
}
