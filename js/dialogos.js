'use strict';
let toastTimeout;

function notify(text) {
  const toast = $('#toast');
  toast.textContent = text;
  toast.style.display = 'block';
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { toast.style.display = 'none'; }, 3000);
}

function ask(title, body, onConfirm, label = 'Confirmar') {
  $('#modalBody').innerHTML = `<h2 id="modalTitle">${title}</h2><p class="muted">${body}</p>`;
  $('#modalConfirm').textContent = label;
  modal.returnValue = 'cancel';
  modal.onclose = () => { if (modal.returnValue === 'confirm') onConfirm(); };
  modal.showModal();
}
