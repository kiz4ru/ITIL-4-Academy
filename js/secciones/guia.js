'use strict';
// Lector de la guía. El contenido solo se descarga al abrirla por primera vez.
const book = $('#book');
const paper = $('#paper');
const finder = $('#find');
const GUIDE_FILES = ['1-fundamentos', '2-marco', '3-practicas', '4-repaso'];
const SEARCH_LIMIT = 2;
let chapters = [];
let chapterTexts = [];
let currentChapter = 0;
let guideRequest = null;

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
  guideRequest ??= Promise.all(GUIDE_FILES.map(name => loadScript(`datos/guia/${name}.js`))).then(() => {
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
  if (!book.open) book.showModal();
  readChapter(Math.max(0, index));
  paper.focus();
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
  });
  paper.scrollTop = 0;
  if (term) highlight(term);
  if (!searching) $('#toc .on')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

function highlight(term) {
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
  paper.scrollTop = first.getBoundingClientRect().top - paper.getBoundingClientRect().top - 80;
}

function toggleRead(id) {
  data.read = data.read.includes(id) ? data.read.filter(x => x !== id) : [...data.read, id];
  save();
  const scroll = paper.scrollTop;
  readChapter(currentChapter);
  paper.scrollTop = scroll;
  paper.querySelector('[data-read]').focus({ preventScroll: true });
}

let searchDelay;
finder.addEventListener('input', () => {
  clearTimeout(searchDelay);
  searchDelay = setTimeout(() => readChapter(currentChapter, true), 150);
});

// Se atiende antes que el gestor general para cerrar el libro al empezar a practicar.
book.addEventListener('click', event => {
  const target = event.target.closest('button');
  if (!target) return;
  if (target.dataset.index != null) {
    stopAudio();
    readChapter(Number(target.dataset.index));
  } else if (target.dataset.read) toggleRead(target.dataset.read);
  else if (target.dataset.act?.startsWith('chapter-')) book.close();
});
$('#closebook').addEventListener('click', () => book.close());

$('#printdoc').addEventListener('click', () => {
  paper.innerHTML = chapters.map((_, i) => articleHtml(i)).join('');
  paper.querySelectorAll('details').forEach(el => { el.open = true; });
  window.print();
});
window.addEventListener('afterprint', () => { if (book.open) readChapter(currentChapter); });
