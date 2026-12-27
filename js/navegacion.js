'use strict';
// Navegación en pantallas pequeñas: barra inferior y panel deslizante.
const sheet = $('#sheet');
const tabs = [
  ['inicio', 'home', 'Inicio'],
  ['guia', 'book', 'Guía'],
  ['temas', 'bolt', 'Entrenar'],
  ['simulacro', 'clock', 'Examen']
];
const moreSections = [
  ['mapa', 'map', 'Mapa mental', 'La historia y el árbol de conceptos'],
  ['audio', 'headphones', 'Escuchar', 'El temario en audio'],
  ['errores', 'retry', 'Errores', 'Preguntas que has fallado'],
  ['saved', 'bookmark', 'Guardadas', 'Tu lista de preguntas'],
  ['progreso', 'chart', 'Estadísticas', 'Notas e historial'],
  ['recursos', 'paper', 'Recursos', 'Fuentes y tests externos']
];

$('#tabbar').innerHTML = tabs.map(([page, name, label]) =>
  `<button type="button" data-nav="${page}">${icon(name)}<span>${label}</span></button>`).join('') +
  `<button type="button" data-act="menu" aria-haspopup="dialog">${icon('menu')}<span>Más</span></button>`;

function openSheet(title, content) {
  sheet.innerHTML = `<div class="sheet-head"><h2>${title}</h2><button type="button" class="btn ghost" data-close aria-label="Cerrar">${icon('close')}</button></div>${content}`;
  sheet.setAttribute('aria-label', title);
  sheet.showModal();
}

function openMenu() {
  openSheet('Más secciones', `<div class="sheet-links">${moreSections.map(([page, name, label, text]) =>
    `<button type="button" data-nav="${page}" ${page === route ? 'aria-current="page"' : ''}><i>${icon(name)}</i><span><strong>${label}</strong><small>${text}</small></span></button>`).join('')}</div>`);
}

function openQuestions() {
  if (data.session) openSheet('Preguntas', questionMap(data.session));
}

function markNavigation() {
  const current = route === 'quiz' ? (data.session?.mode === 'exam' ? 'simulacro' : 'temas') : route;
  document.querySelectorAll('#nav [data-nav], #tabbar [data-nav]').forEach(item => {
    const active = item.dataset.nav === current;
    item.classList.toggle('active', active);
    if (active) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });
  $('#tabbar [data-act=menu]').classList.toggle('active', moreSections.some(([page]) => page === current));
}

// Se cierra al elegir una opción o al tocar fuera. Después actúa el gestor general de app.js.
sheet.addEventListener('click', event => {
  if (event.target === sheet || event.target.closest('[data-act],[data-nav],[data-close]')) sheet.close();
});
