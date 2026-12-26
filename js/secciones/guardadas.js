'use strict';

function savedPage() {
  const intro = heading('Preguntas guardadas', 'Guarda preguntas durante un test o desde la corrección para volver a ellas cuando quieras.');
  if (!data.favorites.length) {
    return `${intro}<div class="card empty"><p>Todavía no has guardado preguntas.</p>${button('Entrenar por temas', 'temas')}</div>`;
  }
  const rows = data.favorites.map(id => `<div class="history-row"><div>${escapeHtml(byId[id].question)}</div>${favoriteButton(byId[id])}</div>`);
  return `${intro}${button('Practicar mi lista', 'run-saved')}<div class="card spaced">${rows.join('')}</div>`;
}
