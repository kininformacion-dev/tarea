const { test, expect } = require('@playwright/test');

test('el formulario vacío muestra los errores y enfoca el primero', async ({ page }) => {
  await page.goto('/paginas/formulario.html');
  await page.getByRole('button', { name: 'Revisar solicitud' }).click();
  await expect(page.locator('.error:not(:empty)')).toHaveCount(6);
  await expect(page.getByLabel('Nombre y apellido')).toBeFocused();
  await expect(page.locator('#resumen')).toBeHidden();
});

test('rechaza un correo incompleto', async ({ page }) => {
  await page.goto('/paginas/formulario.html');
  await page.getByLabel('Correo electrónico').fill('prueba@dominio');
  await page.getByLabel('Nombre y apellido').focus();
  await expect(page.locator('#error-correo')).toContainText('correo válido');
});

test('completo, muestra el resumen sin interpretar HTML', async ({ page }) => {
  await page.goto('/paginas/formulario.html');
  await page.getByLabel('Nombre y apellido').fill('Persona de Prueba');
  await page.getByLabel('Correo electrónico').fill('prueba@example.com');
  await page.getByLabel('Producto').selectOption('cacao');
  await page.getByLabel('Peso estimado (kg)').fill('5000');
  await page.getByLabel('Marítimo').check();
  await page.getByLabel('Certificado de origen').check();
  await page.getByLabel('Mensaje (opcional)').fill('<b>hola</b>');
  await page.getByLabel(/Entiendo que es un ejercicio/).check();
  await page.getByRole('button', { name: 'Revisar solicitud' }).click();
  const resumen = page.locator('#resumen');
  await expect(resumen).toBeVisible();
  await expect(resumen).toContainText('Cacao');
  await expect(resumen).toContainText('<b>hola</b>');
  await page.getByRole('button', { name: 'Editar solicitud' }).click();
  await expect(page.getByLabel('Nombre y apellido')).toHaveValue('Persona de Prueba');
});

test('la calculadora lleva sus datos al formulario', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('País de destino').selectOption('espana');
  await page.getByText('Aéreo').click();
  await page.getByRole('link', { name: 'Solicitar asesoría' }).click();
  await expect(page.getByLabel('País de destino')).toHaveValue('espana');
  await expect(page.getByLabel('Aéreo')).toBeChecked();
});
