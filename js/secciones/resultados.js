'use strict';

function topicResult(entry, topic, i) {
  const items = entry.items.filter(({ id }) => byId[id].topic === i);
  if (!items.length) return '';
  const right = items.filter(({ id }) => entry.answers[id] === byId[id].correct).length;
  const score = pct(right, items.length);
  return `<div class="subject-row"><div><strong>${topic}</strong><small>${right} de ${items.length}</small></div>${bar(score, 'Acierto en ' + topic)}<span class="percent">${score}%</span></div>`;
}

function reviewItem(entry, item, i) {
  const q = byId[item.id];
  const answer = entry.answers[item.id];
  const correct = answer === q.correct;
  if (resultFilter === 'wrong' && correct || resultFilter === 'right' && !correct) return '';
  return `<details><summary><span class="tag ${correct ? 'good' : 'bad'}">${correct ? '✓' : answer == null ? '—' : '×'}</span><span><strong>${String(i + 1).padStart(2, '0')}.</strong> ${escapeHtml(q.question)}</span></summary>
    <div>${statements(q)}
      <p class="small muted">Tu respuesta: ${answer == null ? 'Sin responder' : escapeHtml(q.options[answer])}</p>
      <p class="ok">Respuesta correcta: ${escapeHtml(q.options[q.correct])}</p>
      ${explanation(q, item)}
    </div></details>`;
}

function results() {
  const entry = result;
  const score = pct(entry.correct, entry.total);
  const exam = entry.mode === 'exam';
  const pass = exam ? entry.correct >= PASS_MARK : score >= 65;
  const misses = entry.total - entry.correct;
  const title = !exam ? 'Resultados de entrenamiento' : pass ? '¡Has superado el simulacro!' : 'Sigue practicando';
  const tag = !exam ? 'PRÁCTICA COMPLETADA' : pass ? 'APROBADO' : 'NO APROBADO';
  const filters = [['all', 'Todas'], ['wrong', 'Solo falladas u omitidas'], ['right', 'Solo correctas']];

  return `<div class="card result-hero">
      <div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" pathLength="100" /><circle class="ring-value" cx="50" cy="50" r="46" pathLength="100" stroke-dasharray="${score} 100" /></svg><div class="ring-inner"><strong>${score}%</strong><small>${entry.correct} de ${entry.total}</small></div></div>
      <div><span class="tag ${pass ? 'good' : 'bad'}">${tag}</span><h1>${title}</h1>
        <p class="muted">${exam ? `Umbral: ${PASS_MARK}/40. ` : ''}${plural(misses, 'pregunta', 'preguntas')} a reforzar · Tiempo ${formatTime(entry.elapsed)}</p>
        <div class="row">${button('Repasar errores', 'errores')}${button('Volver a inicio', 'inicio', 'secondary')}</div></div>
    </div>
    <div class="section-title"><h2>Resultado por área</h2></div>
    <div class="card">${topics.map((topic, i) => topicResult(entry, topic, i)).join('')}</div>
    <div class="section-title"><h2>Soluciones y explicaciones</h2>
      <select id="result-filter" aria-label="Filtrar respuestas">${filters.map(([value, label]) => `<option value="${value}" ${resultFilter === value ? 'selected' : ''}>${label}</option>`).join('')}</select>
    </div>
    <div class="review">${entry.items.map((item, i) => reviewItem(entry, item, i)).join('')}</div>`;
}
