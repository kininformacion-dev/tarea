// ===== Calculadora de exportación (cifras de ejemplo) =====
const KILOS_POR_CONTENEDOR = 19200;

const DESTINOS = {
  china: { puerto: { es: 'Shanghái', en: 'Shanghai' }, aeropuerto: 'Pudong (PVG)', flete: 4200, dias: [35, 45] },
  espana: { puerto: { es: 'Valencia', en: 'Valencia' }, aeropuerto: 'Madrid (MAD)', flete: 2600, dias: [15, 22] },
  paisesbajos: { puerto: { es: 'Róterdam', en: 'Rotterdam' }, aeropuerto: 'Amsterdam (AMS)', flete: 2700, dias: [15, 20] },
  eeuu: { puerto: { es: 'Miami', en: 'Miami' }, aeropuerto: 'Miami (MIA)', flete: 1900, dias: [7, 12] },
};

const formulario = document.querySelector('#calculadora');
const escribir = (id, texto) => { document.querySelector(id).textContent = texto; };

function calcular() {
  const { producto, destino, kilos, transporte } = formulario.elements;
  const d = DESTINOS[destino.value];
  const aereo = transporte.value === 'aire';
  const en = idiomaActual === 'en';
  const numero = (n) => Math.round(n).toLocaleString(en ? 'en-US' : 'de-DE');
  const [min, max] = aereo ? [3, 7] : d.dias;

  // el formulario de asesoría se abre con lo que ya elegiste
  document.querySelector('#solicitar').href = 'paginas/formulario.html?' + new URLSearchParams(
    { producto: producto.value, destino: destino.value, kilos: kilos.value, transporte: transporte.value });

  escribir('#pais', TEXTOS[idiomaActual]['pais.' + destino.value]);
  escribir('#salida', aereo ? 'Maiquetía (CCS)' : 'Puerto Cabello');
  escribir('#llegada', aereo ? d.aeropuerto : d.puerto[idiomaActual]);
  escribir('#dias', en ? `${min} to ${max} days` : `${min} a ${max} días`);

  const valido = kilos.checkValidity();
  kilos.setAttribute('aria-invalid', String(!valido));
  escribir('#error-kilos', valido ? '' : en ? 'Enter 100 to 100,000 kg, in steps of 100.' : 'Escribe entre 100 y 100.000 kg, de 100 en 100.');
  if (!valido) {
    escribir('#total', 'USD ...');
    escribir('#detalle', '...');
    return;
  }

  const kg = Number(kilos.value);
  let costo;
  if (aereo) {
    // flete por kilo + aeropuerto y aduana + seguro + documentos
    costo = kg * 4.2 + 650 + kg * .05 + 380;
    escribir('#detalle', en ? `${numero(kg)} kg of air cargo` : `${numero(kg)} kg de carga aérea`);
  } else {
    const contenedores = Math.ceil(kg / KILOS_POR_CONTENEDOR);
    const refrigerado = producto.value === 'frutas' ? 1.6 : 1;
    // flete + puerto + aduana + transporte interno, por contenedor, más documentos
    costo = contenedores * (d.flete * refrigerado + 650 + 450 + 300) + 380;
    const uno = contenedores === 1;
    escribir('#detalle', en
      ? `${contenedores} 20-foot ${uno ? 'container' : 'containers'}`
      : `${contenedores} ${uno ? 'contenedor' : 'contenedores'} de 20 pies`);
  }
  escribir('#total', 'USD ' + numero(costo));
}

formulario.addEventListener('input', calcular);
formulario.addEventListener('submit', (e) => e.preventDefault());
document.addEventListener('cambio-idioma', calcular);

calcular();
