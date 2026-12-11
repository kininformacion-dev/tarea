// ===== Portada: entrada, cursor, productos y carta =====
(() => {
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const conRaton = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const escenario = document.querySelector('.portada .fija');

  // ---------- Entrada: se abre un agujero desde el centro ----------
  const entrada = document.querySelector('.entrada');
  let abierta = false;
  function abrir() {
    if (abierta) return;
    abierta = true;
    const final = Math.hypot(innerWidth, innerHeight) / 2 + 24;
    const inicio = performance.now();
    entrada.style.pointerEvents = 'none';
    const paso = (ahora) => {
      const p = Math.min(1, (ahora - inicio) / 800);
      const r = final * p * p * (3 - 2 * p);
      entrada.style.maskImage = `radial-gradient(circle at 50% 50%, transparent ${r}px, #000 ${r + 1}px)`;
      if (p < 1) requestAnimationFrame(paso); else entrada.remove();
    };
    requestAnimationFrame(paso);
  }
  if (quieto) entrada.remove();
  else {
    setTimeout(abrir, 1500);
    entrada.addEventListener('pointerdown', abrir); // un clic o una tecla la saltan
    addEventListener('keydown', abrir, { once: true });
  }

  // ---------- Cursor y foco de tinta ----------
  if (conRaton && !quieto) {
    const cursor = document.querySelector('.cursor');
    escenario.classList.add('con-cursor');
    escenario.addEventListener('pointermove', (e) => {
      const caja = escenario.getBoundingClientRect();
      escenario.style.setProperty('--x', `${e.clientX - caja.left}px`);
      escenario.style.setProperty('--y', `${e.clientY - caja.top}px`);
      escenario.style.setProperty('--r-foco', '130px');
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      cursor.style.opacity = 1;
      cursor.classList.toggle('sobre', Boolean(e.target.closest('a, button')));
    });
    escenario.addEventListener('pointerleave', () => {
      escenario.style.setProperty('--r-foco', '0px');
      cursor.style.opacity = 0;
    });
  }

  // ---------- Productos: uno cada 3 segundos ----------
  const libros = [...document.querySelectorAll('.libro')];
  let actual = 0;
  let encima = false;
  const estante = document.querySelector('.estante');
  estante.addEventListener('pointerenter', () => { encima = true; });
  estante.addEventListener('pointerleave', () => { encima = false; });
  if (!quieto) {
    setInterval(() => {
      if (encima || document.hidden || estante.contains(document.activeElement)) return;
      libros.forEach((l) => l.classList.remove('saliendo'));
      libros[actual].classList.replace('activo', 'saliendo');
      actual = (actual + 1) % libros.length;
      libros[actual].classList.add('activo');
    }, 3000);
  }
  // al hacer clic, la calculadora queda con ese producto
  libros.forEach((libro) => libro.addEventListener('click', () => {
    formulario.elements.producto.value = libro.dataset.producto;
    calcular();
  }));

  // ---------- Carta que se escribe sola ----------
  const CARTAS = {
    es: ['Enviamos café venezolano hacia Shanghái, con sus documentos en regla.',
      'Nuestro cacao cruza el Pacífico para encontrar nuevos mercados.',
      'Cada exportación empieza con una ruta clara y un costo estimado.'],
    en: ['We are sending Venezuelan coffee to Shanghai, with its papers in order.',
      'Our cacao crosses the Pacific to reach new markets.',
      'Every export starts with a clear route and an estimated cost.'],
  };
  const escrito = document.querySelector('#escrito');
  const sello = document.querySelector('.sello');
  const contador = document.querySelector('#contador');
  let carta = 0;
  let letras = 0;
  let reloj;

  function escribirCarta() {
    clearTimeout(reloj);
    const texto = CARTAS[idiomaActual][carta];
    if (quieto) letras = texto.length;
    escrito.textContent = texto.slice(0, letras);
    contador.textContent = `0${carta + 1} / 0${CARTAS[idiomaActual].length}`;
    sello.classList.toggle('puesto', letras >= texto.length);
    if (quieto) return;

    if (letras < texto.length) {
      reloj = setTimeout(() => { letras++; escribirCarta(); }, 60);
    } else {
      reloj = setTimeout(() => {
        carta = (carta + 1) % CARTAS[idiomaActual].length;
        letras = 0;
        escribirCarta();
      }, 3500);
    }
  }
  document.addEventListener('cambio-idioma', () => { letras = 0; escribirCarta(); });
  escribirCarta();
})();
