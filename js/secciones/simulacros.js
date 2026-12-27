'use strict';

function examCard(n) {
  const attempts = data.history.filter(entry => entry.exam === n);
  const best = Math.max(...attempts.map(entry => entry.correct));
  const status = attempts.length
    ? `<span class="tag ${best >= PASS_MARK ? 'good' : 'bad'}">Mejor: ${best} / 40</span>`
    : '<span class="tag">Sin hacer</span>';
  return `<article class="card topic-card">
    <div class="row between"><h3>Examen completo ${n}</h3>${status}</div>
    <p>40 preguntas propias que no salen en la práctica. Incluye preguntas de lista y de palabra omitida.</p>
    ${button(attempts.length ? 'Repetir examen' : 'Empezar examen', 'exam-' + n, attempts.length ? 'secondary' : 'primary')}
  </article>`;
}

function examSetup() {
  return `${sessionBanner()}
    ${heading('Simulacro de examen', 'Mismo tiempo, número de preguntas, reparto por temas y nota de aprobado que en ITIL 4 Foundation.')}
    <div class="metrics compact">
      ${metric('Preguntas', '40', 'Una respuesta por pregunta')}
      ${metric('Tiempo', EXAM_MINUTES + ' min', 'Cuenta atrás real')}
      ${metric('Aprobado', '65%', PASS_MARK + ' respuestas correctas')}
      ${metric('Ayuda', 'Al final', 'Sin pistas durante el examen')}
    </div>
    <div class="section-title"><h2>Exámenes completos</h2></div>
    <div class="topic-grid exams">${EXAMS.map(examCard).join('')}</div>
    <div class="section-title"><h2>Simulacro aleatorio</h2></div>
    <div class="card row between">
      <div><h3>Un examen distinto cada vez</h3><p class="muted small">Combina ${POOL.length} preguntas del banco de práctica con el reparto oficial.</p></div>
      ${button('Empezar simulacro', 'start-exam')}
    </div>
    <div class="section-title"><h2>Distribución por área</h2></div>
    <div class="card">${topics.map((topic, i) => `<div class="subject-row">
      <div><strong>${topic}</strong><small>${plural(quotas[i], 'pregunta', 'preguntas')}</small></div>
      ${bar(quotas[i] * 2.5, 'Peso de ' + topic)}<div class="percent">${quotas[i] * 2.5}%</div>
    </div>`).join('')}</div>
    <p class="fineprint">Preguntas de elaboración independiente. No reproducen un examen confidencial ni garantizan la nota real.</p>`;
}
