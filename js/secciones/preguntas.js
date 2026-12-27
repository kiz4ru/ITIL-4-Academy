'use strict';
const letter = i => String.fromCharCode(65 + i);

function explanation(q, item) {
  const rows = item.order.map((option, i) => {
    const correct = option === q.correct;
    return `<div class="explanation"><strong><span class="${correct ? 'ok' : 'muted'}">${letter(i)} · ${correct ? 'Respuesta correcta' : 'Incorrecta'}</span> — ${escapeHtml(q.options[option])}</strong>${escapeHtml(q.why[option])}</div>`;
  });
  return `<div class="feedback"><h3>Explicación de las opciones</h3>
    ${button('Consultar teoría', 'read-' + q.id, 'secondary')}${route === 'result' ? favoriteButton(q) : ''}
    ${rows.join('')}</div>`;
}

function optionButton(q, option, i, answer, checked) {
  const classes = ['option'];
  if (answer === option) classes.push('selected');
  if (checked && option === q.correct) classes.push('correct');
  else if (checked && answer === option) classes.push('wrong');
  return `<button type="button" class="${classes.join(' ')}" data-act="answer-${option}" aria-pressed="${answer === option}" ${checked ? 'disabled' : ''}><span class="letter">${letter(i)}</span><span>${escapeHtml(q.options[option])}</span></button>`;
}

function questionMap(session) {
  const answered = Object.keys(session.answers).length;
  const buttons = session.items.map(({ id }, i) => {
    const done = session.answers[id] != null;
    const flagged = !!session.flags[id];
    const current = session.index === i;
    const label = `Pregunta ${i + 1}${done ? ', respondida' : ''}${flagged ? ', marcada' : ''}`;
    return `<button type="button" class="qnum ${done ? 'done' : ''} ${current ? 'current' : ''} ${flagged ? 'flagged' : ''}" data-act="go-${i}" aria-label="${label}" ${current ? 'aria-current="true"' : ''}>${i + 1}</button>`;
  });
  return `<aside class="card navigator" aria-label="Navegación entre preguntas">
    <h3>Navegación</h3><p class="muted small">${answered} de ${session.items.length} respondidas</p>
    <div class="navigation-grid">${buttons.join('')}</div>
    <div class="legend"><span><i class="dot answered"></i>Respondida</span><span><i class="dot marked"></i>Marcada</span><span><i class="dot"></i>Sin respuesta</span></div>
    ${button(session.mode === 'exam' ? 'Entregar examen' : 'Terminar práctica', 'finish', 'secondary wide')}
  </aside>`;
}

function quiz() {
  const session = data.session;
  const item = session.items[session.index];
  const q = byId[item.id];
  const answer = session.answers[q.id];
  const checked = !!session.checked[q.id];
  const practice = session.mode !== 'exam';
  const last = session.index === session.items.length - 1;
  const answered = Object.keys(session.answers).length;
  const status = practice
    ? `<span class="tag">${plural(Object.keys(session.checked).length, 'comprobada', 'comprobadas')}</span>`
    : `<span class="timer" id="timer" role="timer" aria-label="Tiempo restante">${formatTime(secondsLeft(session))}</span>`;
  const feedback = checked
    ? `<p class="verdict" role="status"><span class="tag ${answer === q.correct ? 'good' : 'bad'}">${answer === q.correct ? 'Correcta' : 'Incorrecta'}</span></p>${explanation(q, item)}`
    : '';
  // En práctica, «Comprobar» es el botón principal hasta que se corrige la pregunta.
  const pending = practice && !checked;
  const advance = button(last ? 'Finalizar' : 'Siguiente', last ? 'finish' : 'next', pending ? 'secondary' : 'primary');
  const check = pending ? button('Comprobar', 'check', 'primary', answer == null ? 'disabled' : '') : '';
  const flagged = !!session.flags[q.id];

  return `<div class="exam-header">
      ${button(icon('close') + '<span>Salir</span>', 'leave', 'ghost', 'aria-label="Salir y seguir más tarde"')}
      <div class="exam-title"><h1>${escapeHtml(session.label)}</h1><p class="small muted">Pregunta ${session.index + 1} de ${session.items.length}</p></div>
      ${status}
    </div>
    <div class="mini-progress">${bar(pct(answered, session.items.length), 'Preguntas respondidas')}</div>
    <div class="exam-layout">
      <div class="card question-card">
        <div class="question-tools"><span class="small muted">${practice ? topics[q.topic] : q.style}</span>
          <div>${button(icon('flag') + (flagged ? 'Marcada' : 'Marcar'), 'flag', 'ghost', `aria-pressed="${flagged}" title="Marcar para revisar"`)}${favoriteButton(q)}</div></div>
        <h2>${escapeHtml(q.question)}</h2>
        ${statements(q)}
        <div class="options">${item.order.map((option, i) => optionButton(q, option, i, answer, checked)).join('')}</div>
        ${feedback}
        <div class="actions">
          ${button(icon('left') + '<span>Anterior</span>', 'prev', 'secondary', `aria-label="Anterior" ${session.index === 0 ? 'disabled' : ''}`)}
          ${button(icon('grid'), 'questions', 'secondary', 'aria-label="Ver todas las preguntas" aria-haspopup="dialog"')}
          ${advance}${check}
        </div>
      </div>
      ${questionMap(session)}
    </div>`;
}
