// ===== Cambio de idioma (español / inglés) =====
// El HTML marca cada texto con data-i18n="clave". Aquí está cada clave en los dos idiomas.

const TEXTOS = {
  es: {
    'idioma.codigo': 'EN',
    'idioma.cambiar': 'Cambiar idioma a inglés',
    'nav.rotulo': 'Principal',
    'nav.ruta': 'Ruta',
    'nav.calcular': 'Calcular',
    'nav.costos': 'Costos',
    'nav.estado': 'Puerto Cabello',
    'nav.detalle': 'Rumbo a Shanghái',
    'portada.barco': 'Barco visto de frente',
    'portada.titulo': 'Desde Venezuela hacia el mundo',
    'portada.nombre': 'AL MUNDO',
    'portada.lema': 'Calcula, planifica<br>y exporta.',
    'portada.descripcion': 'Desde Venezuela hacia el mundo: tus productos, con ruta, costos y tiempos claros.',
    'portada.productos': 'Productos',
    'portada.circulo': 'Del puerto<br>al mundo.',
    'carta.titulo': 'Carta de embarque',
    'carta.resumen': 'Café, cacao, mango, ron y artesanía viajan de Venezuela al mundo.',
    'carta.sello': 'Zarpa',
    'carta.saludo': 'Querido puerto:',
    'mundo.rotulo': 'Ruta de Venezuela a China',
    'mundo.globo': 'Globo terráqueo con un barco que viaja de Venezuela a China por el Canal de Panamá',
    'zarpa.titulo': 'Zarpa desde Puerto Cabello',
    'zarpa.texto': 'Cinco productos venezolanos, una ruta por mar.',
    'cafe.alt': 'Granos de café tostados',
    'cafe.titulo': 'Café',
    'cafe.texto': 'De la montaña a la taza.',
    'cacao.alt': 'Mazorcas de cacao',
    'cacao.titulo': 'Cacao',
    'cacao.texto': 'Aroma fino que el chocolatero reconoce.',
    'mango.alt': 'Mangos maduros',
    'mango.titulo': 'Mango',
    'mango.texto': 'Viaja en frío para llegar en su punto.',
    'ron.alt': 'Barriles de ron en una bodega',
    'ron.titulo': 'Ron',
    'ron.texto': 'Añejado en barrica, embalado en cajas.',
    'artesania.alt': 'Artesanías venezolanas: cuatros, maracas y cestas',
    'artesania.titulo': 'Artesanía',
    'artesania.texto': 'Piezas únicas, protegidas una por una.',
    'llegada.titulo': 'Destino: Shanghái',
    'llegada.texto': 'Por el Canal de Panamá y el océano Pacífico.',
    'producto.cafe': 'Café venezolano',
    'pais.china': 'China',
    'pais.espana': 'España',
    'pais.paisesbajos': 'Países Bajos',
    'pais.eeuu': 'Estados Unidos',
    'calc.titulo': 'Calcula tu exportación',
    'calc.intro': 'Elige el producto, el destino y el peso. El costo se actualiza al instante.',
    'calc.producto': 'Producto',
    'calc.destino': 'País de destino',
    'calc.peso': 'Peso estimado (kg)',
    'calc.transporte': 'Tipo de transporte',
    'calc.mar': 'Marítimo',
    'calc.aire': 'Aéreo',
    'res.titulo': 'Tu próxima ruta',
    'res.salida': 'Puerto de salida',
    'res.llegada': 'Puerto de destino',
    'res.volumen': 'Volumen',
    'res.tiempo': 'Tiempo en tránsito',
    'res.costo': 'Costo estimado',
    'res.aviso': 'Estimación académica. No es una cotización.',
    'pie.proyecto': 'Proyecto universitario sin fines comerciales. 3D con Three.js (MIT). Barco generado con Tripo. Mapa: Natural Earth.',
    'pie.fotos': 'Fotos de Wikimedia Commons: café, MarkSweep (dominio público); cacao, Sannidhishetty (CC BY-SA 4.0); mango, Ivar Leidus (CC BY-SA 4.0); ron, ironypoisoning (CC BY-SA 2.0); artesanía, Wilfredo Rodríguez (CC0).',
  },
  en: {
    'idioma.codigo': 'ES',
    'idioma.cambiar': 'Switch language to Spanish',
    'nav.rotulo': 'Main',
    'nav.ruta': 'Route',
    'nav.calcular': 'Estimate',
    'nav.costos': 'Costs',
    'nav.estado': 'Puerto Cabello',
    'nav.detalle': 'Bound for Shanghai',
    'portada.barco': 'Front view of a ship',
    'portada.titulo': 'From Venezuela to the world',
    'portada.nombre': 'TO WORLD',
    'portada.lema': 'Estimate, plan<br>and export.',
    'portada.descripcion': 'From Venezuela to the world: your products, with a clear route, costs and times.',
    'portada.productos': 'Products',
    'portada.circulo': 'From port<br>to world.',
    'carta.titulo': 'Shipping letter',
    'carta.resumen': 'Coffee, cacao, mango, rum and crafts travel from Venezuela to the world.',
    'carta.sello': 'Sail',
    'carta.saludo': 'Dear harbour,',
    'mundo.rotulo': 'Route from Venezuela to China',
    'mundo.globo': 'Globe with a ship travelling from Venezuela to China through the Panama Canal',
    'zarpa.titulo': 'Setting sail from Puerto Cabello',
    'zarpa.texto': 'Five Venezuelan products, one sea route.',
    'cafe.alt': 'Roasted coffee beans',
    'cafe.titulo': 'Coffee',
    'cafe.texto': 'From the mountain to the cup.',
    'cacao.alt': 'Cacao pods',
    'cacao.titulo': 'Cacao',
    'cacao.texto': 'A fine aroma chocolate makers recognise.',
    'mango.alt': 'Ripe mangoes',
    'mango.titulo': 'Mango',
    'mango.texto': 'Shipped chilled so it arrives just right.',
    'ron.alt': 'Rum barrels in a warehouse',
    'ron.titulo': 'Rum',
    'ron.texto': 'Aged in barrels, packed in cases.',
    'artesania.alt': 'Venezuelan crafts: cuatros, maracas and baskets',
    'artesania.titulo': 'Handicrafts',
    'artesania.texto': 'One-of-a-kind pieces, protected one by one.',
    'llegada.titulo': 'Destination: Shanghai',
    'llegada.texto': 'Through the Panama Canal and across the Pacific.',
    'producto.cafe': 'Venezuelan coffee',
    'pais.china': 'China',
    'pais.espana': 'Spain',
    'pais.paisesbajos': 'Netherlands',
    'pais.eeuu': 'United States',
    'calc.titulo': 'Estimate your export',
    'calc.intro': 'Pick the product, destination and weight. The cost updates instantly.',
    'calc.producto': 'Product',
    'calc.destino': 'Destination country',
    'calc.peso': 'Estimated weight (kg)',
    'calc.transporte': 'Transport type',
    'calc.mar': 'Sea',
    'calc.aire': 'Air',
    'res.titulo': 'Your next route',
    'res.salida': 'Port of loading',
    'res.llegada': 'Port of arrival',
    'res.volumen': 'Volume',
    'res.tiempo': 'Transit time',
    'res.costo': 'Estimated cost',
    'res.aviso': 'Academic estimate. Not a quotation.',
    'pie.proyecto': 'Non-commercial university project. 3D with Three.js (MIT). Ship generated with Tripo. Map: Natural Earth.',
    'pie.fotos': 'Photos from Wikimedia Commons: coffee, MarkSweep (public domain); cacao, Sannidhishetty (CC BY-SA 4.0); mango, Ivar Leidus (CC BY-SA 4.0); rum, ironypoisoning (CC BY-SA 2.0); crafts, Wilfredo Rodríguez (CC0).',
  },
};

// localStorage puede estar bloqueado: por eso va dentro de try
function idiomaGuardado() {
  try { return localStorage.getItem('idioma') === 'en' ? 'en' : 'es'; } catch { return 'es'; }
}

let idiomaActual = idiomaGuardado();

function aplicarIdioma(idioma) {
  idiomaActual = idioma;
  const t = TEXTOS[idioma];
  const cada = (atributo, accion) =>
    document.querySelectorAll(`[${atributo}]`).forEach((el) => accion(el, t[el.getAttribute(atributo)]));

  cada('data-i18n', (el, texto) => { el.textContent = texto; });
  cada('data-i18n-html', (el, texto) => { el.innerHTML = texto; }); // solo para textos con <br>
  cada('data-i18n-alt', (el, texto) => { el.alt = texto; });
  cada('data-i18n-aria', (el, texto) => { el.setAttribute('aria-label', texto); });

  document.documentElement.lang = idioma;
  try { localStorage.setItem('idioma', idioma); } catch { /* se mantiene solo en esta visita */ }
  document.dispatchEvent(new CustomEvent('cambio-idioma')); // la calculadora se vuelve a escribir
}

document.querySelector('.idioma').addEventListener('click', () => {
  aplicarIdioma(idiomaActual === 'es' ? 'en' : 'es');
});
