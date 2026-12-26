'use strict';
// Exporta la guía a texto para NotebookLM. Uso: node herramientas/exportar-guia.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const context = { window: {} };
const guideDir = path.join(root, 'datos/guia');
fs.readdirSync(guideDir).sort().forEach(file => vm.runInNewContext(fs.readFileSync(path.join(guideDir, file), 'utf8'), context));

const strip = html => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

function tableToText(table) {
  const heads = [...table.matchAll(/<th>([\s\S]*?)<\/th>/g)].map(match => strip(match[1]));
  const body = table.replace(/<thead>[\s\S]*?<\/thead>/, '');
  const rows = [...body.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(([, row]) => {
    const cells = [...row.matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map(match => strip(match[1].replace(/<\/li>/g, '; ')));
    return '- ' + cells.map((cell, i) => cell && i && heads[i] ? `${heads[i]}: ${cell}` : cell).filter(Boolean).join(' | ');
  });
  return '\n' + rows.join('\n') + '\n';
}

const toMarkdown = html => html
  .replace(/<table>[\s\S]*?<\/table>/g, tableToText)
  .replace(/<div class="flujo"[^>]*aria-label="([^"]*)"[^>]*>[\s\S]*?<\/div>\s*<\/div>/g, '\n$1.\n')
  .replace(/<h3>/g, '\n## ').replace(/<h4>/g, '\n### ')
  .replace(/<li>/g, '\n- ').replace(/<summary>/g, '\nPregunta: ').replace(/<\/summary>/g, '\nRespuesta: ')
  .replace(/<\/(p|h3|h4|ul|ol|aside|section|details)>/g, '\n')
  .replace(/<\/b><p>/g, ': ').replace(/<[^>]+>/g, '')
  .replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n').trim();

const chapters = context.window.GUIA.map((chapter, i) => ({ ...chapter, number: i + 1 }));
const groups = {
  '1-conceptos-clave': ['examen', 'valor', 'roles'],
  '2-marco-itil': ['principios', 'dimensiones', 'sistema', 'cadena'],
  '3-practicas': ['practicas', 'propositos', 'incidencias', 'problemas', 'cambios', 'solicitudes', 'mesa', 'mejora', 'niveles'],
  '4-repaso': ['confusiones', 'casos'],
  '6-historia': ['historia']
};
const out = path.join(root, 'notebooklm');
fs.mkdirSync(out, { recursive: true });
const write = (name, text) => {
  fs.writeFileSync(path.join(out, name + '.md'), text + '\n');
  console.log(name, text.split(/\s+/).length, 'palabras');
};
for (const [name, ids] of Object.entries(groups)) {
  write(name, ids.map(id => chapters.find(chapter => chapter.id === id))
    .map(({ number, titulo, html }) => `# ${number}. ${titulo}\n\n${toMarkdown(html)}`).join('\n\n'));
}
write('5-resumen', '# Resumen de ITIL 4 Foundation\n\n' + chapters.flatMap(({ titulo, html }) => {
  const summary = html.match(/<section class="resumen">([\s\S]*?)<\/section>/);
  return summary ? [`## ${titulo}\n\n${toMarkdown(summary[1].replace(/<h3>.*?<\/h3>/, ''))}`] : [];
}).join('\n\n'));
