'use strict';

function topicCard(topic, i) {
  const stats = statsTopic(i);
  const total = POOL.filter(q => q.topic === i).length;
  return `<article class="card topic-card">
    <div class="row between"><span class="tag">${quotas[i]} / 40 examen</span><span class="small muted">${total} preguntas</span></div>
    <h3>${topic}</h3>
    <p>${descriptions[i]}</p>
    ${bar(pct(stats.seen, stats.total), 'Preguntas vistas de ' + topic)}
    <div class="row between">
      <span class="small muted">${plural(stats.seen, 'vista', 'vistas')} · ${stats.n ? stats.rate + '% acierto' : 'sin intentos'}</span>
      ${button('Practicar', 'topic-' + i, 'secondary')}
    </div>
  </article>`;
}

function training() {
  return `${sessionBanner()}
    ${heading('Entrenamiento', 'Elige un área o combina todo el temario. Puedes comprobar cada respuesta antes de pasar a la siguiente.')}
    <div class="card row between">
      <div><h2>Todas las áreas</h2><p class="muted small">Sesión aleatoria de 20 preguntas que da prioridad a las que aún no has visto.</p></div>
      ${button('Entrenar 20 preguntas', 'start-all')}
    </div>
    <div class="section-title"><h2>Temario</h2></div>
    <div class="topic-grid">${topics.map(topicCard).join('')}</div>`;
}
