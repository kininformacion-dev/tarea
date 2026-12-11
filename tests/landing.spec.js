const { test, expect } = require('@playwright/test');

test('la página carga sin errores y muestra el barco 3D', async ({ page }) => {
  const errores = [];
  page.on('pageerror', (e) => errores.push(e.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Desde Venezuela');
  await expect(page.locator('html')).toHaveClass(/con-barco/, { timeout: 30000 });
  expect(errores).toEqual([]);
});

test('la calculadora actualiza el costo', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#total')).toHaveText('USD 5.980');
  await page.getByLabel('Peso estimado (kg)').fill('40000');
  await expect(page.locator('#detalle')).toContainText('3 contenedores');
});

test('el transporte aéreo cambia puertos y costo', async ({ page }) => {
  await page.goto('/');
  await page.getByText('Aéreo').click();
  await expect(page.locator('#salida')).toHaveText('Maiquetía (CCS)');
  await expect(page.locator('#total')).toHaveText('USD 82.630');
});

test('el botón de idioma traduce la página y lo recuerda', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Cambiar idioma a inglés' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('From Venezuela');
  await expect(page.locator('#total')).toHaveText('USD 5,980');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('todas las claves de idioma existen en español e inglés', async ({ page }) => {
  await page.goto('/');
  const faltan = await page.evaluate(() => {
    const atributos = ['data-i18n', 'data-i18n-html', 'data-i18n-alt', 'data-i18n-aria'];
    const claves = atributos.flatMap((a) => [...document.querySelectorAll(`[${a}]`)].map((e) => e.getAttribute(a)));
    return claves.filter((c) => !(c in TEXTOS.es) || !(c in TEXTOS.en));
  });
  expect(faltan).toEqual([]);
});

test('la banda se puede pausar y la ruta tiene cuatro pasos', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#proceso li')).toHaveCount(4);
  await page.getByRole('button', { name: 'Pausar la banda' }).click();
  await expect(page.locator('.banda')).toHaveClass(/pausada/);
});

test('en el móvil el menú muestra los enlaces', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 780 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Menú' }).click();
  await expect(page.getByRole('banner').getByRole('link', { name: 'Proceso' })).toBeVisible();
});
