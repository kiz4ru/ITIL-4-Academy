'use strict';
// Página «Escuchar» y lectura en voz alta de la guía con las voces del dispositivo.
const speech = window.speechSynthesis;
const MAX_SPOKEN = 220; // Algunas voces se cortan con frases muy largas.
const track = $('#track');
const player = { playing: false, summary: false, single: false, chapter: -1, blocks: [], index: 0, turn: 0, recording: null };

function audioPage() {
  const own = window.AUDIOS.filter(audio => !audio.capitulo);
  const credits = window.AUDIOS.map(audio => audio.credito).filter(Boolean).join(' ');
  const recordings = own.map(({ titulo, nota, archivo }) => `<div class="recording">
    <h3>${escapeHtml(titulo)}</h3><p class="muted small">${escapeHtml(nota)}</p>
    <audio controls preload="none" src="${escapeHtml(archivo)}"></audio></div>`).join('');
  const reading = speech
    ? `<div class="topic-grid audio-grid">
        <article class="card topic-card"><h3>Temario completo</h3><p>La guía leída capítulo a capítulo, desde donde la dejaste.</p>${button('Escuchar temario', 'listen-all')}</article>
        <article class="card topic-card"><h3>Resumen</h3><p>Solo lo imprescindible: el apartado «Para recordar» de cada capítulo, seguido.</p>${button('Escuchar resumen', 'listen-summary')}</article>
        <article class="card topic-card"><h3>Historia</h3><p>Los conceptos clave dentro de un proyecto ficticio: una VPN para diez mil personas.</p>${button('Escuchar historia', 'listen-story')}</article>
      </div>
      <p class="fineprint">El temario y el resumen usan las voces de tu dispositivo, así que el sonido cambia de un navegador a otro. En el móvil, mantén la pantalla encendida. ${escapeHtml(credits)}</p>`
    : '<div class="card">Este navegador no permite la lectura en voz alta. Prueba con Edge, Chrome o Safari.</div>';
  return `${heading('Escuchar', 'Repasa el temario en audio mientras caminas o descansas la vista.')}
    ${reading}
    ${own.length ? `<div class="section-title"><h2>Audios grabados</h2></div><div class="card">${recordings}</div>` : ''}`;
}

// Convierte el HTML de un capítulo en frases que se entienden al oírlas.
function spokenBlocks(i, summary) {
  const { titulo, html } = chapters[i];
  const root = new DOMParser().parseFromString(html, 'text/html').body;
  const source = summary ? root.querySelector('.resumen') : root;
  if (!source) return [];
  const clean = text => text.replace(/\[\?\]/g, 'hueco').replace(/→/g, ', ').replace(/\s+/g, ' ').trim();
  const lines = [`Capítulo ${i + 1}. ${titulo}.`];
  const add = text => {
    const line = clean(text);
    if (line) lines.push(/[.!?:»]$/.test(line) ? line : line + '.');
  };
  const visit = node => {
    if (node.matches('table')) {
      const heads = [...node.querySelectorAll('thead th')].map(cell => clean(cell.textContent));
      node.querySelectorAll('tbody tr').forEach(row => {
        const cells = [...row.cells].map(cell => clean(cell.textContent));
        // Con tres columnas o más se nombra cada una; con dos basta con leerlas seguidas.
        add(cells.map((cell, k) => cell && k && heads[k] && cells.length > 2 ? `${heads[k]}: ${cell}` : cell)
          .filter(Boolean).map(cell => cell.replace(/[.:]$/, '')).join('. '));
      });
    } else if (node.matches('.flujo')) {
      add(node.getAttribute('aria-label'));
    } else if (node.matches('p,li,h3,h4,summary,b')) {
      add(node.textContent);
    } else {
      [...node.children].forEach(visit);
    }
  };
  [...source.children].forEach(visit);
  return lines.flatMap(splitSentence);
}

function splitSentence(text) {
  const pieces = [];
  let piece = '';
  const parts = (text.match(/[^.;:!?]+[.;:!?]*\s*/g) || [text])
    .flatMap(part => part.length > MAX_SPOKEN ? part.match(/[^,]+,?\s*/g) : part);
  for (const part of parts) {
    if (piece && (piece + part).length > MAX_SPOKEN) {
      pieces.push(piece.trim());
      piece = '';
    }
    piece += part;
  }
  if (piece.trim()) pieces.push(piece.trim());
  return pieces;
}

function spanishVoice() {
  const voices = speech.getVoices().filter(voice => /^es([-_]|$)/i.test(voice.lang));
  const score = voice => (/^es[-_]ES/i.test(voice.lang) ? 2 : 0) + (/natural|google|siri|premium/i.test(voice.name) ? 1 : 0);
  return voices.sort((a, b) => score(b) - score(a))[0];
}

function speakNext() {
  const turn = ++player.turn; // Invalida los avisos de la frase anterior.
  speech.cancel();
  if (player.index >= player.blocks.length) {
    if (player.single) endAudio();
    else nextSpokenChapter();
    return;
  }
  const utterance = new SpeechSynthesisUtterance(player.blocks[player.index]);
  utterance.lang = 'es-ES';
  const voice = spanishVoice();
  if (voice) utterance.voice = voice;
  utterance.rate = Number($('#speed').value);
  utterance.onend = () => {
    if (turn !== player.turn) return;
    player.index++;
    speakNext();
  };
  utterance.onerror = () => {
    if (turn !== player.turn) return;
    pauseAudio();
    notify('No se ha podido reproducir la voz. Comprueba que tu dispositivo tiene una voz en español.');
  };
  speech.speak(utterance);
  updatePlayer();
}

function loadSpoken(i, summary) {
  const recording = !summary && window.AUDIOS.find(audio => audio.capitulo === chapters[i].id);
  Object.assign(player, { chapter: i, summary, blocks: spokenBlocks(i, summary), index: 0, recording: recording ? recording.archivo : null });
}

// Usa la grabación del capítulo si existe; si no, la voz del dispositivo.
function startPlaying() {
  player.playing = true;
  if (!player.recording) {
    speakNext();
    return;
  }
  const { recording } = player;
  if (track.getAttribute('src') !== recording) track.src = recording;
  track.defaultPlaybackRate = track.playbackRate = Number($('#speed').value);
  track.play().catch(error => {
    if (error.name === 'AbortError' || player.recording !== recording) return;
    player.recording = null;
    speakNext();
  });
  updatePlayer();
}

function nextSpokenChapter() {
  for (let i = player.chapter + 1; i < chapters.length; i++) {
    const blocks = spokenBlocks(i, player.summary);
    if (!blocks.length) continue;
    finder.value = '';
    readChapter(i);
    loadSpoken(i, player.summary);
    startPlaying();
    return;
  }
  endAudio();
}

function endAudio() {
  stopAudio();
  notify(player.summary ? 'No quedan más resúmenes.' : 'Has llegado al final.');
}

function playAudio(summary, single = false) {
  const same = player.chapter === currentChapter && player.summary === summary && player.index < player.blocks.length;
  if (!same) {
    pauseAudio(); // Corta lo que esté sonando antes de cambiar.
    loadSpoken(currentChapter, summary);
  }
  player.single = single || (same && player.single); // La historia se detiene al terminar; el temario continúa.
  if (!player.blocks.length) nextSpokenChapter();
  else startPlaying();
}

function pauseAudio() {
  player.turn++;
  player.playing = false;
  speech?.cancel();
  track.pause();
  updatePlayer();
}

function stopAudio() {
  pauseAudio();
  Object.assign(player, { chapter: -1, blocks: [], index: 0, recording: null });
  track.removeAttribute('src');
  track.load();
  updatePlayer();
}

function updatePlayer() {
  $('#play-all').textContent = player.playing && !player.summary ? 'Pausar' : 'Escuchar capítulo';
  $('#play-summary').textContent = player.playing && player.summary ? 'Pausar' : 'Escuchar resumen';
  track.hidden = !player.recording;
  $('#play-status').textContent = player.blocks.length && !player.recording
    ? `Capítulo ${player.chapter + 1} · ${Math.round(player.index / player.blocks.length * 100)} %`
    : '';
}

async function listen(kind) {
  const summary = kind === 'summary';
  await openBook({ summary: 'valor', story: 'historia' }[kind]);
  if (book.open) playAudio(summary, kind === 'story');
}

if (speech) {
  speech.getVoices(); // En Chrome, la primera llamada inicia la carga de las voces.
  $('#player').hidden = false;
  $('#play-all').addEventListener('click', () => player.playing && !player.summary ? pauseAudio() : playAudio(false));
  $('#play-summary').addEventListener('click', () => player.playing && player.summary ? pauseAudio() : playAudio(true));
  $('#speed').addEventListener('change', () => {
    if (player.recording) track.playbackRate = Number($('#speed').value);
    else if (player.playing) speakNext();
  });
  // Mantiene el botón de la guía al día cuando se usan los controles propios del audio.
  const syncTrack = () => {
    if (!player.recording) return;
    player.playing = !track.paused;
    updatePlayer();
  };
  track.addEventListener('play', syncTrack);
  track.addEventListener('pause', syncTrack);
  track.addEventListener('ended', () => {
    if (player.single) endAudio();
    else nextSpokenChapter();
  });
  book.addEventListener('close', () => { if (!book.open) stopAudio(); }); // El aviso puede llegar con la guía ya reabierta.
  window.addEventListener('pagehide', stopAudio);
}
