'use strict';
const resourceGroups = [
  ['Documentación oficial', [
    ['https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-foundation-2565', 'PeopleCert · ITIL 4 Foundation', 'condiciones del examen e idiomas.'],
    ['https://www.peoplecert.org/help-and-support/faq-itil', 'PeopleCert · Preguntas frecuentes de ITIL', 'convivencia de ITIL 4 con la versión 5.'],
    ['https://www.valueinsights.ch/wp-content/uploads/2025/06/ITIL4Foundation_Candidate-Syllabus_EN.pdf', 'Programa de Foundation, v4.2.0 (PDF en inglés)', 'lo tienes resumido en español en el primer capítulo de la guía.'],
    ['https://igen.nl/wp-content/uploads/2024/10/ITIL-4-Foundation_Exam-Specification_Digital.pdf', 'Especificación del examen (PDF en inglés)', 'reparto de preguntas y tipos.'],
    ['https://uploads.teachablecdn.com/attachments/mOg1OkdgSc2sq2YmFzEk_EN_ITIL4_FND_2019_SamplePaper2_QuestionBk_v1.2.pdf', 'Examen de muestra 2 de AXELOS (PDF en inglés)', 'la mejor referencia del estilo real de las preguntas.']
  ]],
  ['Tests externos en español', [
    ['https://www.daypo.com/itil-v-4-12.html', 'Daypo · ITIL v4', '40 preguntas.'],
    ['https://www.daypo.com/cuestionario-itil-4-foundation-examen-muestra-1.html', 'Daypo · ITIL 4 Foundation, muestra 1', '40 preguntas.'],
    ['https://www.daypo.com/examen-1-fundamentos-itil-version-4.html', 'Daypo · Fundamentos ITIL versión 4', '40 preguntas.']
  ]],
  ['Tests externos en inglés', [
    ['https://www.simplilearn.com/itil-4-foundation-exam-prep-free-practice-test', 'Simplilearn · ITIL 4 Foundation', 'test gratuito.'],
    ['https://www.examcert.app/exams/itil-4/free-practice-test/', 'ExamCert · ITIL 4', 'test gratuito.'],
    ['https://github.com/sethuaung/ITIL_V4_Materials', 'GitHub · ITIL_V4_Materials', 'materiales recopilados por la comunidad.']
  ]]
];

function resources() {
  const groups = resourceGroups.map(([title, links]) => `<h3>${title}</h3><ul>${links.map(([url, name, note]) =>
    `<li><a href="${url}" target="_blank" rel="noopener">${name}</a> — ${note}</li>`).join('')}</ul>`);
  return `${heading('Recursos y metodología', 'Material complementario para preparar ITIL 4 Foundation en español.')}
    <div class="card resources"><h2>Fuentes de referencia</h2>${groups.join('')}
      <p class="muted">Los tests externos no los revisa esta web y pueden contener errores. Si una respuesta contradice la guía, contrástala con el programa oficial.</p>
      <h3>Sobre las preguntas de esta web</h3>
      <p>El banco tiene ${BANK.length} preguntas originales: ${POOL.length} de práctica y ${EXAMS.length} exámenes completos de 40. Siguen los tipos y el reparto del programa oficial. No contienen filtraciones ni aseguran que los enunciados coincidan con los del examen.</p>
      <h3>Sobre el progreso</h3>
      <p>El historial, los errores y la sesión activa se guardan en este navegador. No se sincronizan entre dispositivos. Puedes exportar una copia en Estadísticas.</p>
    </div>`;
}
