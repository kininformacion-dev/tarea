const { test, expect } = require('@playwright/test');

test('los enlaces locales llevan a páginas que existen', async ({ page, request }) => {
  for (const ruta of ['/', '/paginas/documentos.html', '/paginas/aviso.html', '/paginas/formulario.html']) {
    await page.goto(ruta);
    const enlaces = await page.$$eval('a[href]', (as) => as.map((a) => a.href).filter((h) => h.startsWith(location.origin)));
    for (const enlace of new Set(enlaces)) {
      const [url, ancla] = enlace.split('#');
      const respuesta = await request.get(url);
      expect(respuesta.status(), enlace).toBe(200);
      if (ancla) expect(await respuesta.text(), enlace).toContain(`id="${ancla}"`);
    }
  }
});

test('el iframe muestra la ficha y cambia de idioma con la página', async ({ page }) => {
  await page.goto('/paginas/documentos.html');
  await page.locator('iframe').scrollIntoViewIfNeeded();
  const ficha = page.frameLocator('iframe');
  await expect(ficha.getByRole('heading', { name: 'Puerto Cabello' })).toBeVisible();
  await page.getByRole('button', { name: 'Cambiar idioma a inglés' }).click();
  await expect(ficha.locator('dt').first()).toHaveText('Location');
  await expect(page).toHaveTitle('Documents and destinations · Ruta Azul Export');
});

test('los enlaces externos se abren en otra pestaña', async ({ page }) => {
  await page.goto('/');
  const externos = page.locator('footer a[href^="http"]');
  await expect(externos).toHaveCount(6);
  for (const enlace of await externos.all()) await expect(enlace).toHaveAttribute('rel', 'noopener');
});
