'use strict';
// Comprueba el proyecto antes de publicarlo. Uso: node herramientas/verificar.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { currentVersion, withVersion } = require('./version');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const problems = [];
const check = (ok, message) => { if (!ok) problems.push(message); };
const filesIn = folder => fs.readdirSync(path.join(root, folder), { recursive: true })
  .map(name => path.posix.join(folder, String(name).replaceAll('\\', '/')))
  .filter(name => name.endsWith('.js'))
  .sort();

const code = filesIn('js');
const content = filesIn('datos');
const html = read('index.html');

// Sintaxis y scripts enlazados.
for (const file of [...code, ...content]) {
  try {
    new vm.Script(read(file), { filename: file });
  } catch (error) {
    problems.push(`${file}: ${error.message}`);
  }
}
const linked = [...html.matchAll(/<script defer src="([^"?]+)/g)].map(match => match[1]);
linked.forEach(file => check(fs.existsSync(path.join(root, file)), `index.html enlaza ${file}, que no existe`));
[...code, ...content].filter(file => !file.startsWith('datos/guia/'))
  .forEach(file => check(linked.includes(file), `${file} no está enlazado en index.html`));

check(withVersion(html, currentVersion()) === html, 'La versión de index.html no está al día. Ejecuta: node herramientas/version.js');

// Seguridad: la política de contenido bloquea todo esto, así que tampoco funcionaría.
const policy = html.match(/Content-Security-Policy" content="([^"]+)"/)?.[1] || '';
check(policy.includes("default-src 'none'"), 'index.html: falta la política de seguridad de contenido');
check(!/unsafe-/.test(policy), 'index.html: la política de seguridad permite código en línea');
const forbidden = [
  [/\sstyle="/, 'estilo en línea'],
  [/<[a-z][^>]*\son[a-z]+="/i, 'código en un atributo HTML'],
  [/<(iframe|object|embed)\b/i, 'contenido incrustado'],
  [/javascript:/i, 'enlace «javascript:»'],
  [/\beval\(|new Function|document\.write/, 'ejecución de texto como código'],
  [/(src|href)="http:/, 'enlace sin cifrar']
];
for (const file of ['index.html', ...code, ...content]) {
  const text = read(file);
  forbidden.forEach(([pattern, name]) => check(!pattern.test(text), `${file}: ${name}`));
  for (const [link] of text.matchAll(/<a [^>]*target="_blank"[^>]*>/g)) {
    check(link.includes('noopener'), `${file}: enlace externo sin rel="noopener"`);
  }
}

// Contenido: preguntas, guía, mapa y audios.
const context = { window: {} };
content.forEach(file => {
  try {
    vm.runInNewContext(read(file), context);
  } catch (error) {
    problems.push(`${file}: ${error.message}`);
  }
});
const { BANK = [], GUIA = [], MAPA = '', AUDIOS = [] } = context.window;
const chapterIds = new Set(GUIA.map(chapter => chapter.id));
const quotas = [5, 6, 2, 1, 2, 7, 17];
const seen = new Set();
for (const q of BANK) {
  check(!seen.has(q.id), `Pregunta ${q.id}: id repetido`);
  seen.add(q.id);
  check(/^[\w-]+$/.test(q.id), `Pregunta ${q.id}: id con caracteres no válidos`);
  check(q.options?.length === 4 && q.why?.length === 4, `Pregunta ${q.id}: necesita cuatro opciones y cuatro explicaciones`);
  check(new Set(q.options).size === 4, `Pregunta ${q.id}: opciones repetidas`);
  check([0, 1, 2, 3].includes(q.correct), `Pregunta ${q.id}: respuesta correcta no válida`);
  check(q.topic in quotas, `Pregunta ${q.id}: bloque no válido`);
  check(chapterIds.has(q.chapter), `Pregunta ${q.id}: el capítulo «${q.chapter}» no existe`);
}
for (const exam of new Set(BANK.map(q => q.exam).filter(Boolean))) {
  const spread = quotas.map((_, topic) => BANK.filter(q => q.exam === exam && q.topic === topic).length);
  check(String(spread) === String(quotas), `Examen ${exam}: el reparto es ${spread} y debería ser ${quotas}`);
}
MAPA.split('\n').forEach(line => {
  const fields = line.split('|');
  check(fields.length >= 3 && (!fields[3] || chapterIds.has(fields[3])), `Mapa mental: línea no válida «${fields[0]}»`);
});
AUDIOS.forEach(({ archivo, capitulo }) => {
  check(fs.existsSync(path.join(root, archivo)), `Audio ${archivo}: no existe`);
  check(!capitulo || chapterIds.has(capitulo), `Audio ${archivo}: el capítulo «${capitulo}» no existe`);
});

// Progreso guardado: con datos dañados la web debe arrancar y conservar lo que sea válido.
function loadProgress(saved) {
  const sandbox = {
    window: { BANK: [...BANK] },
    document: { querySelector: () => null },
    localStorage: { getItem: () => saved }
  };
  return JSON.parse(vm.runInNewContext(`${read('js/estado.js')}\nJSON.stringify(data)`, sandbox));
}
try {
  const id = BANK[0].id;
  const attack = '"><img src=x onerror=alert(1)>';
  const test = { id: attack, mode: attack, label: 'Prueba', items: [{ id, order: [3, 2, 1, 0] }], answers: { [id]: 1, [attack]: 2 }, correct: attack };
  const saved = {
    history: [test, null, 7, { ...test, items: [{ id: '__proto__' }] }],
    attempts: { [id]: { n: 2, right: 9 }, constructor: { n: 1, right: 1 } },
    errors: [id, id, 'no-existe', 4], favorites: 'texto', read: [null, 'valor'],
    session: { ...test, mode: 'exam', index: 99, deadline: 'nunca' }
  };
  const clean = loadProgress(JSON.stringify(saved));
  check(clean.history.length === 1 && /^[\w-]*$/.test(clean.history[0].id), 'Progreso: el historial no se limpia bien');
  check(clean.history[0].correct === 0 && clean.history[0].mode === 'practice', 'Progreso: se aceptan valores no válidos');
  check(JSON.stringify(clean.attempts) === JSON.stringify({ [id]: { n: 2, right: 2 } }), 'Progreso: las respuestas no se limpian bien');
  check(String(clean.errors) === id && !clean.favorites.length && String(clean.read) === 'valor', 'Progreso: las listas no se limpian bien');
  check(clean.session.index === 0 && Number.isFinite(clean.session.deadline), 'Progreso: la sesión no se limpia bien');
  ['null', '[]', '"x"', '{', '{"session":{}}'].forEach(text => check(loadProgress(text).session === null, `Progreso: falla con ${text}`));
} catch (error) {
  problems.push(`Progreso guardado: ${error.message}`);
}

if (problems.length) {
  console.error(`${problems.length} problemas:\n- ${problems.join('\n- ')}`);
  process.exitCode = 1;
} else {
  console.log(`Todo correcto: ${BANK.length} preguntas, ${GUIA.length} capítulos y ${code.length + content.length} archivos revisados.`);
}
