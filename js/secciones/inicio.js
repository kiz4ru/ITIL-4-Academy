'use strict';

function overviewCards(m) {
  const cards = [
    ['layers', 'Preguntas vistas', `${m.seen} / ${BANK.length}`, pct(m.seen, BANK.length)],
    ['target', 'Acierto global', m.answered ? m.rate + ' %' : '—', m.rate],
    ['check', 'Simulacros aprobados', `${m.passed} / ${m.exams.length}`, pct(m.passed, m.exams.length)]
  ];
  return cards.map(([name, label, value, n]) =>
    `<div class="stat"><div class="row small muted">${icon(name)}${label}</div><strong>${value}</strong>${bar(n, label)}</div>`).join('');
}

function shortcuts() {
  const cards = [
    ['bolt', 'Test de 10', 'Mezcla de los siete bloques', 'quick'],
    ['layers', 'Por temas', 'Elige el bloque que quieres reforzar', 'temas'],
    ['retry', 'Repasar errores', plural(data.errors.length, 'pendiente', 'pendientes'), 'errores'],
    ['bookmark', 'Guardadas', data.favorites.length + ' en tu lista', 'saved']
  ];
  return cards.map(([name, title, text, act]) =>
    `<button type="button" class="card jump" data-act="${act}"><span>${icon(name)}</span><strong>${title}</strong><small>${text}</small></button>`).join('');
}

function sessionFacts(session) {
  if (!session) {
    return `<span>${icon('paper')}40 preguntas</span><span>${icon('clock')}${EXAM_MINUTES} min</span><span>${icon('target')}65 % para aprobar</span>`;
  }
  const answered = `<span>${Object.keys(session.answers).length} de ${session.items.length} respondidas</span>`;
  return answered + (session.deadline ? '<span>El tiempo sigue corriendo</span>' : '');
}

function studyCards() {
  const read = data.read.length;
  const cards = [
    ['book', read ? 'Seguir con la guía' : 'Guía de estudio', read ? plural(read, 'capítulo leído', 'capítulos leídos') + ' de 22' : '22 capítulos con todo el temario', 'guia'],
    ['map', 'Mapa mental', 'Una historia corta y 94 conceptos', 'mapa'],
    ['headphones', 'Escuchar', 'El temario y el resumen en audio', 'audio']
  ];
  return cards.map(([name, title, text, act]) =>
    `<button type="button" class="card study" data-act="${act}"><i>${icon(name)}</i><span><strong>${title}</strong><small>${text}</small></span>${icon('right')}</button>`).join('');
}

function dashboard() {
  const session = data.session;
  return `<div class="bento"><section class="summit"><canvas id="sky" width="1600" height="450" aria-hidden="true"></canvas>
      <div class="intro"><div class="eyebrow">${session ? 'Sesión en curso' : 'Simulacro de examen'}</div>
        <h1>${session ? escapeHtml(session.label) : 'ITIL 4 Foundation'}</h1>
        <div class="facts">${sessionFacts(session)}</div>
        <div class="row">${session ? button('Continuar sesión', 'resume') : button('Elegir simulacro', 'simulacro')}</div>
      </div></section>
      <section class="overview card"><div class="overview-head"><h2>Tu progreso</h2>${button('Ver todo', 'progreso', 'ghost')}</div>${overviewCards(metrics())}</section></div>
    <div class="section-title"><h2>Práctica rápida</h2></div>
    <div class="shortcuts">${shortcuts()}</div>
    <div class="section-title"><h2>Estudiar</h2></div>
    <div class="studies">${studyCards()}</div>
    <div class="section-title"><h2>Rendimiento por tema</h2></div>
    <div class="card subjects">${topicRows()}</div>`;
}

// El paisaje se dibuja una sola vez y se reutiliza al volver a inicio.
let skyCanvas = null;

function landscape() {
  const canvas = $('#sky');
  if (skyCanvas) {
    canvas.replaceWith(skyCanvas);
    return;
  }
  drawLandscape(canvas);
  skyCanvas = canvas;
}

function drawLandscape(canvas) {
  const ctx = canvas.getContext('2d');
  const { width: W, height: H } = canvas;
  // Generador con semilla fija: el dibujo es siempre el mismo.
  let seed = 23;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;

  const sky = ctx.createLinearGradient(0, 0, 0, 340);
  ['#232641', '#775372', '#f68e65', '#ffd992'].forEach((color, i) => sky.addColorStop(i / 3, color));
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 140; i++) {
    ctx.fillStyle = `rgba(255,235,205,${rand() * .8})`;
    ctx.fillRect(rand() * W, rand() * 155, 2, 2);
  }

  const glow = ctx.createRadialGradient(1220, 214, 65, 1220, 214, 350);
  glow.addColorStop(0, '#ffb862bb');
  glow.addColorStop(1, '#ffb86200');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#ffe2a1';
  ctx.beginPath();
  ctx.arc(1220, 214, 95, 0, 2 * Math.PI);
  ctx.fill();

  // Divide cada tramo por la mitad con un desvío aleatorio para simular la montaña.
  const slope = (x1, y1, x2, y2, jitter) => {
    if (x2 - x1 < 3) {
      ctx.lineTo(x2, y2);
      return;
    }
    const x = (x1 + x2) / 2;
    const y = (y1 + y2) / 2 + (rand() - .5) * jitter;
    slope(x1, y1, x, y, jitter * .61);
    slope(x, y, x2, y2, jitter * .61);
  };
  const ridge = (color, heights, jitter) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, heights[0]);
    for (let i = 1; i < heights.length; i++) slope((i - 1) * 100, heights[i - 1], i * 100, heights[i], jitter);
    ctx.lineTo(W, H);
    ctx.fill();
  };
  ridge('#a6555c', [240, 250, 230, 200, 270, 240, 180, 185, 246, 183, 243, 216, 268, 237, 192, 230, 180], 42);
  ridge('#633e59', [310, 210, 270, 300, 310, 285, 240, 226, 250, 279, 240, 308, 285, 274, 262, 203, 154], 49);
  ridge('#382d4a', [360, 360, 360, 360, 350, 330, 300, 281, 265, 231, 283, 343, 374, 328, 305, 277, 242], 35);
  ridge('#181d33', [400, 390, 400, 330, 340, 340, 331, 329, 309, 340, 359, 399, 420, 368, 330, 303, 275], 26);

  ctx.fillStyle = '#141a2d';
  for (let i = 0; i < 250; i++) {
    const x = 1270 + rand() * 380;
    const y = 440 - (x - 1270) * .39 + rand() * 40;
    const height = (rand() ** 3 * 95 + 13) * ((x - 1200) / 350);
    for (let layer = 0; layer < 4; layer++) {
      const half = height * (.08 + layer * .023);
      const top = y - height + layer * height * .17;
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x - half, top + height * .5);
      ctx.lineTo(x + half, top + height * .5);
      ctx.fill();
    }
  }
}
