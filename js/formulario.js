// ===== Formulario de asesoría: validación, errores y resumen =====
(() => {
  const formulario = document.querySelector('#asesoria');
  const resumen = document.querySelector('#resumen');
  const lista = resumen.querySelector('dl');
  const campos = ['nombre', 'correo', 'empresa', 'producto', 'destino', 'kilos', 'transporte', 'mensaje', 'acepto'];
  const tocados = new Set(); // no se muestran errores antes de que el usuario pase por el campo

  const MENSAJES = {
    es: {
      nombre: 'Escribe tu nombre y apellido (mínimo 3 letras).',
      correo: 'Escribe un correo válido, por ejemplo nombre@dominio.com.',
      producto: 'Elige el producto que quieres exportar.',
      kilos: 'Escribe entre 100 y 100.000 kg, de 100 en 100.',
      transporte: 'Elige transporte marítimo o aéreo.',
      acepto: 'Marca esta casilla para continuar.',
      ninguno: 'Ninguno todavía',
    },
    en: {
      nombre: 'Enter your full name (at least 3 letters).',
      correo: 'Enter a valid email, such as name@domain.com.',
      producto: 'Choose the product you want to export.',
      kilos: 'Enter 100 to 100,000 kg, in steps of 100.',
      transporte: 'Choose sea or air transport.',
      acepto: 'Tick this box to continue.',
      ninguno: 'None yet',
    },
  };

  const controles = (nombre) => [...formulario.querySelectorAll(`[name="${nombre}"]`)];

  function esValido(nombre) {
    const [control] = controles(nombre);
    if (nombre === 'nombre') return control.value.trim().length >= 3;
    // el navegador acepta "a@b"; aquí se pide también un punto en el dominio
    if (nombre === 'correo') return control.checkValidity() && /@[^@\s]+\.[^@\s]{2,}$/.test(control.value);
    return control.checkValidity();
  }

  function revisar(nombre) {
    const valido = esValido(nombre);
    controles(nombre).forEach((c) => c.setAttribute('aria-invalid', String(!valido)));
    const error = document.querySelector(`#error-${nombre}`);
    if (error) error.textContent = valido ? '' : MENSAJES[idiomaActual][nombre];
    return valido;
  }

  formulario.addEventListener('focusout', (e) => {
    const { name } = e.target;
    if (!campos.includes(name) || e.target.type === 'radio' || e.target.type === 'checkbox') return;
    tocados.add(name);
    revisar(name);
  });
  formulario.addEventListener('input', (e) => { if (tocados.has(e.target.name)) revisar(e.target.name); });

  function pintarResumen() {
    const datos = new FormData(formulario);
    const t = TEXTOS[idiomaActual];
    const elegido = (n) => formulario.elements[n].selectedOptions[0].textContent;
    const documentos = datos.getAll('documentos').map((d) => t['doc.' + d]).join(', ');

    const filas = [
      [t['form.nombre'], datos.get('nombre').trim()],
      [t['form.correo'], datos.get('correo')],
      [t['form.empresa'], datos.get('empresa')],
      [t['calc.producto'], elegido('producto')],
      [t['calc.destino'], elegido('destino')],
      [t['calc.peso'], datos.get('kilos')],
      [t['calc.transporte'], t[datos.get('transporte') === 'aire' ? 'calc.aire' : 'calc.mar']],
      [t['form.tienes'], documentos || MENSAJES[idiomaActual].ninguno],
      [t['form.mensaje'], datos.get('mensaje')],
    ];

    // textContent: lo que escribe el usuario nunca se interpreta como HTML
    lista.replaceChildren(...filas.filter(([, valor]) => valor).map(([titulo, valor]) => {
      const fila = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = titulo;
      dd.textContent = valor;
      fila.append(dt, dd);
      return fila;
    }));
  }

  formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    campos.forEach((n) => tocados.add(n));
    const malos = campos.filter((n) => !revisar(n));
    if (malos.length) {
      controles(malos[0])[0].focus();
      return;
    }
    pintarResumen();
    formulario.hidden = true;
    resumen.hidden = false;
    resumen.focus();
  });

  document.querySelector('#editar').addEventListener('click', () => {
    resumen.hidden = true;
    formulario.hidden = false;
    formulario.elements.nombre.focus();
  });

  document.addEventListener('cambio-idioma', () => {
    tocados.forEach(revisar);
    if (!resumen.hidden) pintarResumen();
  });

  // datos que llegan desde la calculadora (solo se aceptan valores que existan en el formulario)
  const llegada = new URLSearchParams(location.search);
  ['producto', 'destino', 'kilos', 'transporte'].forEach((n) => {
    const valor = llegada.get(n);
    if (!valor) return;
    const control = formulario.elements[n];
    if (control.options && ![...control.options].some((o) => o.value === valor)) return;
    control.value = valor;
  });
})();
