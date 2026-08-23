// Hub Visutec VS6040
// Estrutura simples, sem dependências externas.

document.querySelectorAll('[data-coming-soon]').forEach((link) => {
  link.addEventListener('click', (event) => event.preventDefault());
});
