const { test, expect } = require('@playwright/test');

// coloca el scroll en un punto (0 a 1) de la sección del mundo
const irA = (page, p) => page.evaluate((v) => {
  const m = document.querySelector('.mundo');
  scrollTo({ top: m.offsetTop + (m.offsetHeight - innerHeight) * v, behavior: 'instant' });
}, p);
const foto = '.parada >> nth=1 >> img';

test('las fotos cargan y se acercan con el scroll', async ({ page }) => {
  test.setTimeout(150000); // sin tarjeta gráfica, el barco 3D dibuja muy lento
  const espera = { timeout: 60000 };
  await page.goto('/');
  const imagen = page.locator(foto);
  await irA(page, 1.05 / 7);
  await expect.poll(() => imagen.evaluate((i) => i.naturalWidth), espera).toBeGreaterThan(0);
  const escala = () => imagen.evaluate((i) => new DOMMatrix(getComputedStyle(i).transform).a);
  await expect.poll(escala, espera).toBeLessThan(1.05);
  await irA(page, 1.95 / 7);
  await expect.poll(escala, espera).toBeGreaterThan(1.1);
});

test('con movimiento reducido las fotos no se mueven', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator(foto)).toHaveCSS('transform', 'none');
});
