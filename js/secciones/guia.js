'use strict';
// Página de la guía. El contenido solo se descarga al abrirla por primera vez.
const book = $('#book');
const paper = $('#paper');
const finder = $('#find');
const contents = $('#contents');
const narrow = window.matchMedia('(max-width: 900px)'); // Mismo límite que en la hoja de estilos.
const GUIDE_FILES = ['1-fundamentos', '2-marco', '3-practicas', '4-repaso'];
const FILE_VERSION = new URL(document.currentScript.src).search; // La misma «?v=…» que lleva este archivo en index.html.
const SEARCH_LIMIT = 2;
let chapters = [];
let chapterTexts = [];
let currentChapter = 0;
let guideRequest = null;
let guideReturn = null; // Vista y posición desde las que se abrió la guía.
const returnLabels = { quiz: 'Volver a la pregunta', result: 'Volver al resultado', mapa: 'Volver al mapa' };

const plain = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = false; // Conserva el orden de los capítulos.
    script.onload = resolve;
    script.onerror = () => reject(new Error('No se pudo cargar ' + src));
    document.head.append(script);
  });
}

function loadGuide() {
  guideRequest ??= Promise.all(GUIDE_FILES.map(name => loadScript(`datos/guia/${name}.js${FILE_VERSION}`))).then(() => {
    chapters = window.GUIA;
    const parser = new DOMParser();
    chapterTexts = chapters.map(({ titulo, html }) =>
      plain(titulo + ' ' + parser.parseFromString(html, 'text/html').body.textContent));
  });
  return guideRequest;
}

async function openBook(chapterId) {
  if (data.session?.mode === 'exam') {
    notify('La guía estará disponible al entregar el examen.');
    return;
  }
  try {
    await loadGuide();
  } catch {
    guideRequest = null;
    window.GUIA = [];
    notify('No se ha podido cargar la guía. Revisa la conexión e inténtalo de nuevo.');
    return;
  }
  const index = chapters.findIndex(chapter => chapter.id === (chapterId || data.chapter));
  finder.value = '';
  toggleContents(false);
  showGuide();
  readChapter(Math.max(0, index));
  window.scrollTo(0, 0);
  paper.focus({ preventScroll: true });
}

function showGuide() {
  if (route === 'guia') return;
  guideReturn = painted ? { route, scroll: window.scrollY } : null;
  route = 'guia';
  if (location.hash !== '#guia') location.hash = 'guia';
  render();
  const label = returnLabels[guideReturn?.route];
  $('#closebook').hidden = !label;
  $('#closebook').textContent = label || '';
}

// En pantallas estrechas el índice se pliega para dejar sitio al texto.
function toggleContents(open) {
  contents.classList.toggle('open', open);
  $('#toc-toggle').setAttribute('aria-expanded', open);
}

function scrollToReader() {
  const reader = $('#reader');
  if (reader.getBoundingClientRect().top < 0) reader.scrollIntoView(); // Respeta el alto de la cabecera fija.
}

function revealActiveChapter() {
  const active = $('#toc .on');
  if (!active || narrow.matches) return;
  const { top, bottom } = active.getBoundingClientRect();
  const box = contents.getBoundingClientRect();
  if (top < box.top || bottom > box.bottom) contents.scrollTop += top - box.top - box.height / 2;
}

function articleHtml(i) {
  const { parte, titulo, tema, html } = chapters[i];
  const minutes = Math.max(1, Math.round(chapterTexts[i].split(/\s+/).length / 200));
  const weight = tema == null ? '' : ` · ${quotas[tema]} de 40 puntos en su bloque`;
  return `<article><div class="eyebrow">${parte}</div><h2>${i + 1}. ${titulo}</h2>
    <p class="chapter-meta">${minutes} min de lectura${weight}</p>${html}</article>`;
}

function tableOfContents(visible, active) {
  let part = '';
  return visible.map(i => {
    const { id, parte, titulo } = chapters[i];
    const title = parte === part ? '' : `<div class="toc-part">${parte}</div>`;
    part = parte;
    const read = data.read.includes(id);
    return `${title}<button type="button" class="${i === active ? 'on' : ''}" data-index="${i}" ${i === active ? 'aria-current="true"' : ''}><span>${String(i + 1).padStart(2, '0')}</span>${titulo}${read ? '<i class="read-mark" title="Leído" aria-label="Leído">✓</i>' : ''}</button>`;
  }).join('');
}

function chapterFooter(i, visible) {
  const { id } = chapters[i];
  const position = visible.indexOf(i);
  const link = (target, label) => target == null ? '' : `<button type="button" class="btn secondary" data-index="${target}">${label}</button>`;
  const read = data.read.includes(id);
  const practice = !data.session && POOL.some(q => q.chapter === id);
  return `<footer>${link(visible[position - 1], 'Anterior')}
    <button type="button" class="btn ${read ? 'ghost' : 'secondary'}" data-read="${id}" aria-pressed="${read}">${read ? '✓ Leído' : 'Marcar como leído'}</button>
    ${practice ? button('Practicar este capítulo', 'chapter-' + id) : ''}
    ${link(visible[position + 1], 'Siguiente')}</footer>`;
}

function readChapter(i, searching = false) {
  const typed = plain(finder.value.trim());
  const term = typed.length >= SEARCH_LIMIT ? typed : '';
  const visible = chapters.map((_, j) => j).filter(j => chapterTexts[j].includes(term));
  const active = visible.includes(i) ? i : visible[0];
  $('#hits').textContent = term
    ? plural(visible.length, 'capítulo con coincidencias', 'capítulos con coincidencias')
    : `${data.read.length} de ${chapters.length} capítulos leídos`;
  $('#toc').innerHTML = tableOfContents(visible, active);
  if (active != null) $('#toc-toggle').textContent = `Índice · Capítulo ${active + 1} de ${chapters.length}`;
  if (active == null) {
    paper.innerHTML = '<p>Sin resultados. Prueba con «cambio», «SLA» o «garantía».</p>';
    return;
  }
  currentChapter = active;
  if (!searching && data.chapter !== chapters[active].id) {
    data.chapter = chapters[active].id;
    save();
  }
  paper.innerHTML = articleHtml(active) + chapterFooter(active, visible);
  paper.querySelectorAll('table').forEach(table => {
    const wrapper = document.createElement('div');
    wrapper.className = 'table-wrap';
    table.replaceWith(wrapper);
    wrapper.append(table);
    labelCells(table);
  });
  // Al buscar en el móvil no se mueve la página: el buscador debe seguir a la vista.
  const move = !searching || !narrow.matches;
  if (move) scrollToReader();
  if (term) highlight(term, move);
  if (!searching) revealActiveChapter();
}

// En el móvil cada fila se muestra como una ficha y necesita el nombre de sus columnas.
function labelCells(table) {
  const heads = [...table.querySelectorAll('thead th')].map(cell => cell.textContent);
  if (heads.length < 3) return;
  table.classList.add('wide-table');
  table.querySelectorAll('tbody tr').forEach(row => {
    [...row.cells].forEach((cell, i) => { if (i && heads[i]) cell.dataset.label = heads[i]; });
  });
}

function highlight(term, move) {
  const walker = document.createTreeWalker(paper.querySelector('article'), NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    // NFC garantiza que cada letra con tilde ocupe una posición, igual que en el texto sin tildes.
    const text = node.data.normalize('NFC');
    const folded = plain(text);
    let index = folded.indexOf(term);
    if (index < 0 || folded.length !== text.length) continue;
    const fragment = document.createDocumentFragment();
    let from = 0;
    while (index >= 0) {
      const mark = document.createElement('mark');
      mark.textContent = text.slice(index, index + term.length);
      fragment.append(text.slice(from, index), mark);
      from = index + term.length;
      index = folded.indexOf(term, from);
    }
    fragment.append(text.slice(from));
    node.replaceWith(fragment);
  }
  const first = paper.querySelector('mark');
  if (!first) return;
  const fold = first.closest('details');
  if (fold) fold.open = true;
  if (move) window.scrollTo(0, first.getBoundingClientRect().top + window.scrollY - 120);
}

function toggleRead(id) {
  data.read = data.read.includes(id) ? data.read.filter(x => x !== id) : [...data.read, id];
  save();
  const scroll = window.scrollY;
  readChapter(currentChapter);
  window.scrollTo(0, scroll);
  paper.querySelector('[data-read]').focus({ preventScroll: true });
}

let searchDelay;
finder.addEventListener('input', () => {
  clearTimeout(searchDelay);
  searchDelay = setTimeout(() => readChapter(currentChapter, true), 150);
});

book.addEventListener('click', event => {
  const target = event.target.closest('button');
  if (!target) return;
  if (target.dataset.index != null) {
    stopAudio();
    toggleContents(false);
    readChapter(Number(target.dataset.index));
    paper.focus({ preventScroll: true });
  } else if (target.dataset.read) toggleRead(target.dataset.read);
});
$('#tomap').insertAdjacentHTML('afterbegin', icon('map'));
$('#printdoc').insertAdjacentHTML('afterbegin', icon('print'));
$('#closebook').addEventListener('click', () => history.back());
$('#toc-toggle').addEventListener('click', () => toggleContents(!contents.classList.contains('open')));

$('#printdoc').addEventListener('click', () => {
  paper.innerHTML = chapters.map((_, i) => articleHtml(i)).join('');
  paper.querySelectorAll('details').forEach(el => { el.open = true; });
  window.print();
});
window.addEventListener('afterprint', () => { if (route === 'guia') readChapter(currentChapter); });
