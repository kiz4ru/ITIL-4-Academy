'use strict';
// Mapa mental: una historia corta y el árbol de conceptos. El texto está en datos/mapa.js.
const atlas = parseMap(window.MAPA);

function parseMap(source) {
  const nodes = [];
  const levels = [];
  for (const line of source.split('\n')) {
    const depth = line.match(/^\.*/)[0].length;
    const [name, meaning, example, chapter] = line.slice(depth).split('|');
    const parent = depth ? levels[depth - 1] : null;
    const node = { id: nodes.length, name, meaning, example, chapter: chapter || parent.chapter, parent, children: [] };
    parent?.children.push(node);
    levels[depth] = node;
    nodes.push(node);
  }
  return nodes;
}

function ancestry(node) {
  const path = [];
  for (let step = node; step; step = step.parent) path.unshift(step);
  return path;
}

function mapBranch({ id, name, meaning, example, chapter, children }) {
  const count = children.length ? `<small>${plural(children.length, 'parte', 'partes')}</small>` : '';
  const limbs = children.length ? `<div class="limbs">${children.map(mapBranch).join('')}</div>` : '';
  return `<details id="concept-${id}" class="twig" ${id === 0 ? 'open' : ''}>
    <summary><span>${name}</span>${count}</summary>
    <div class="explain"><p>${meaning}</p><p><b>Ejemplo.</b> ${example}</p>
      <button type="button" data-act="theory-${chapter}" aria-label="Leer en la guía: ${name}">Leer en la guía</button></div>
    ${limbs}</details>`;
}

function mapScene({ hora, titulo, texto, termino, definicion }, i) {
  return `<li><i aria-hidden="true">${i + 1}</i><article><small>${hora}</small><h2>${titulo}</h2><p>${texto}</p>
    <div><b>${termino}</b><p>${definicion}</p></div></article></li>`;
}

function mapPage() {
  if (data.session?.mode === 'exam') {
    return sessionBanner() + heading('Mapa mental', 'Podrás consultar el mapa al entregar el examen.');
  }
  const practices = atlas.find(node => node.name === 'Siete prácticas en detalle');
  return `${sessionBanner()}<section class="lesson">
    <div class="row between"><b class="eyebrow">ITIL 4 · Mapa mental</b>${button('Ver árbol completo', 'map-tree', 'secondary')}</div>
    <h1>Un día sin wifi en el cole</h1>
    <p class="lead">Sigue la línea de arriba abajo. En verde verás cómo llama ITIL a cada cosa que ocurre.</p>
    <ol class="scenes">${window.MAPA_ESCENAS.map(mapScene).join('')}</ol>
    <section class="recall"><h2>¿Te acuerdas de la diferencia?</h2>
      <p>Ane ya ha enviado sus deberes, pero la primera antena sigue fallando. ¿Qué se ha resuelto?</p>
      <details><summary>Ver respuesta</summary><p>La <b>incidencia</b> se ha resuelto porque Ane ya puede trabajar. El <b>problema</b> sigue abierto porque la primera antena sigue fallando.</p></details></section>
    <section id="dictionary"><h2 tabindex="-1">¿Cómo encaja todo en ITIL?</h2>
      <p>La historia cuenta qué pasó primero. Este árbol agrupa las ideas por tema. Abre una línea y verás sus partes justo debajo.</p>
      <div class="legendmap"><p><b>Conceptos básicos</b> · Qué es un servicio y a quién ayuda.</p><p><b>Cuatro dimensiones</b> · Qué necesitas para que funcione.</p><p><b>Sistema de valor</b> · Cómo se organiza el equipo. Aquí están las prácticas que usó el colegio.</p></div>
      <div class="row">${button('Localizar las 7 prácticas', 'node-' + practices.id, 'secondary')}${button('Recoger ramas', 'map-reset', 'ghost')}</div>
      <input id="lookup" type="search" placeholder="Buscar un concepto, por ejemplo, incidencia" aria-label="Buscar un concepto">
      <div id="matches" aria-live="polite"></div>
      <div id="mapbody">${mapBranch(atlas[0])}</div></section>
    ${button('Volver a la historia', 'map-story', 'secondary')}</section>`;
}

function showMapTree() {
  $('#dictionary').scrollIntoView();
  $('#dictionary h2').focus({ preventScroll: true });
}

// Abre solo las ramas que llevan al concepto y lo resalta.
function openBranches(node) {
  const path = ancestry(node).map(step => 'concept-' + step.id);
  $('#lookup').value = '';
  $('#matches').innerHTML = '';
  document.querySelectorAll('.twig').forEach(twig => {
    twig.open = path.includes(twig.id);
    twig.classList.toggle('pointed', node.id > 0 && twig.id === 'concept-' + node.id);
  });
}

function showNode(node) {
  if (route !== 'mapa') navigate('mapa');
  openBranches(node);
  const summary = $(`#concept-${node.id} > summary`);
  summary.focus({ preventScroll: true });
  summary.scrollIntoView({ block: 'center' });
}

function resetMap() {
  openBranches(atlas[0]);
  showMapTree();
}

function searchMap(text) {
  const term = plain(text.trim());
  if (!term) return '';
  const hits = atlas.filter(node => plain(node.name).includes(term));
  if (!hits.length) return 'No se encontró el término. Prueba con otra palabra.';
  return hits.map(node => {
    const path = ancestry(node).slice(1, -1).map(step => step.name).join(' › ');
    return `<button type="button" data-act="node-${node.id}">${node.name}<small>${path}</small></button>`;
  }).join('');
}

document.addEventListener('input', event => {
  if (event.target.id === 'lookup') $('#matches').innerHTML = searchMap(event.target.value);
});

// Desde la guía se abre el concepto del capítulo que se está leyendo.
$('#tomap').addEventListener('click', () => {
  const { id } = chapters[currentChapter];
  showNode(atlas.find(node => node.chapter === id) || atlas[0]);
});
