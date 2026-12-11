// ===== Animaciones con scroll =====
const raiz = document.documentElement;
const reducir = window.matchMedia('(prefers-reduced-motion: reduce)');
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const portada = $('.portada');
const mundo = $('.mundo');
const circulo = $('.circulo');
const cabecera = $('.cabecera');
const paradas = $$('.parada');
const avance = $('.avance b');

// ---------- 3D (si el navegador no tiene WebGL, la página se lee igual) ----------
let mar, globo;
try {
  mar = escenaMar($('#lienzo-mar'));
  globo = escenaMundo($('#lienzo-mundo'));
} catch (error) {
  raiz.classList.add('sin-3d');
}

// ---------- Scroll ----------
// Cuánto se ha avanzado dentro de una sección: 0 al entrar, 1 al salir
function progreso(seccion) {
  const caja = seccion.getBoundingClientRect();
  return limitar(-caja.top / Math.max(1, caja.height - window.innerHeight));
}

const visible = (seccion) => {
  const c = seccion.getBoundingClientRect();
  return c.bottom > 0 && c.top < window.innerHeight;
};

function cuadro(ms) {
  cabecera.classList.toggle('solida', window.scrollY > 20);
  const quieto = reducir.matches;
  const t = quieto ? 0 : ms / 1000;

  if (visible(portada)) {
    const p = quieto ? 0 : progreso(portada);
    mar?.pintar(p, t);
    // el punto de tinta crece hasta cubrir todo
    circulo.style.setProperty('--r', `${tramo(p, .18, .72) ** 2 * 110}%`);
    circulo.style.setProperty('--texto', tramo(p, .68, .84));
  }

  if (visible(mundo)) {
    const p = quieto ? .45 : progreso(mundo);
    globo?.pintar(tramo(p, .02, .96), t);
    const i = Math.min(paradas.length - 1, Math.floor(p * paradas.length));
    paradas.forEach((el, k) => {
      el.classList.toggle('activa', k === i);
      el.classList.toggle('pasada', k < i);
    });
    avance.style.transform = `scaleX(${p})`;
  }

  requestAnimationFrame(cuadro);
}

const ajustarMovimiento = () => raiz.classList.toggle('anima', !reducir.matches);
reducir.addEventListener('change', ajustarMovimiento);
ajustarMovimiento();
requestAnimationFrame(cuadro);
