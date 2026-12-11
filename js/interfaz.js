// ===== Menú para pantallas estrechas y banda animada =====
(() => {
  const cabecera = document.querySelector('.cabecera');
  const menu = document.querySelector('.menu');
  const enlaces = [...document.querySelectorAll('.cabecera .enlace')];
  enlaces.forEach((enlace, i) => enlace.style.setProperty('--orden', i));

  function abrirMenu(abierto) {
    cabecera.classList.toggle('abierta', abierto);
    menu.setAttribute('aria-expanded', String(abierto));
  }
  menu?.addEventListener('click', () => abrirMenu(!cabecera.classList.contains('abierta')));
  enlaces.forEach((enlace) => enlace.addEventListener('click', () => abrirMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') abrirMenu(false); });

  // La banda se puede detener también con teclado o en el móvil
  const banda = document.querySelector('.banda');
  document.querySelector('.banda-pausa')?.addEventListener('click', (e) => {
    const pausada = banda.classList.toggle('pausada');
    e.currentTarget.setAttribute('aria-pressed', String(pausada));
  });
})();
