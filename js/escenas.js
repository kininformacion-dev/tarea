// ===== Las dos escenas 3D: mar y mundo =====
// Cada una expone pintar(p, t): p = avance del scroll (0 a 1), t = tiempo en segundos.

const limitar = (n) => Math.min(1, Math.max(0, n));
const tramo = (p, desde, hasta) => limitar((p - desde) / (hasta - desde));
const suave = (n) => n * n * (3 - 2 * n);

function crearLienzo(canvas, fov) {
  const render = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  render.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const escena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(fov, 1, .1, 400);
  Modelos.luces(escena);
  let ancho = 0, alto = 0;
  function ajustar() {
    if (canvas.clientWidth === ancho && canvas.clientHeight === alto) return;
    ancho = canvas.clientWidth;
    alto = canvas.clientHeight;
    render.setSize(ancho, alto, false);
    camara.aspect = ancho / alto;
    camara.updateProjectionMatrix();
  }
  return { render, escena, camara, ajustar, dibujar: () => render.render(escena, camara) };
}

// ---------- 1. El barco de frente sobre las olas ----------
function escenaMar(canvas) {
  const L = crearLienzo(canvas, 36);
  L.escena.fog = new THREE.Fog(0xcfe8ff, 30, 85);

  const geo = new THREE.PlaneGeometry(190, 130, 190, 150);
  geo.rotateX(-Math.PI / 2);
  const mar = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x0f5fb8, roughness: .45, metalness: .15, flatShading: true }));
  mar.position.z = -30;
  const barco = Modelos.barco();
  barco.scale.setScalar(1.6);
  L.escena.add(mar, barco);

  // Altura de la ola en un punto: suma de tres ondas
  const ola = (x, z, t) =>
    Math.sin(x * .55 + t * 1.3) * .17 + Math.sin(z * .8 - t * 2) * .13 + Math.sin((x + z) * 1.7 + t * 2.6) * .05;

  const p0 = geo.attributes.position;
  return {
    pintar(p, t) {
      L.ajustar();
      for (let i = 0; i < p0.count; i++) p0.setY(i, ola(p0.getX(i), p0.getZ(i) - 30, t));
      p0.needsUpdate = true;

      const cerca = suave(tramo(p, 0, .6));
      barco.position.set(0, ola(0, 0, t) * .5 - .05, cerca * 3.2);
      barco.rotation.set(Math.sin(t * 1.1) * .015, 0, Math.sin(t * .8) * .025);

      // en pantallas verticales la cámara se aleja para que el barco quepa
      const lejos = Math.max(1, .85 / L.camara.aspect);
      L.camara.position.set(0, 2.5 - cerca * .4, 7 + 11 * lejos);
      L.camara.lookAt(0, 3.4 - cerca * .6, 0);
      L.dibujar();
    },
  };
}

// ---------- 2. El barco cruza el mundo ----------
const RADIO = 5;
function enEsfera(lat, lon, r = RADIO) {
  const a = THREE.MathUtils.degToRad(lat), o = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(r * Math.cos(a) * Math.sin(o), r * Math.sin(a), r * Math.cos(a) * Math.cos(o));
}

// Puerto Cabello → Canal de Panamá → Pacífico → Shanghái
const RUTA = [[10.5, -68], [13, -75], [9.3, -79.9], [7, -81], [10, -100], [18, -130], [24, -160],
  [27, 175], [28, 150], [29, 133], [31, 122.5]];

function escenaMundo(canvas) {
  const L = crearLienzo(canvas, 34);
  const globo = new THREE.Group();
  globo.add(new THREE.Mesh(new THREE.SphereGeometry(RADIO - .04, 72, 54),
    new THREE.MeshStandardMaterial({ color: 0x0b2552, roughness: .8 })));

  const punto = new THREE.InstancedMesh(new THREE.CircleGeometry(.042, 7),
    new THREE.MeshBasicMaterial({ color: 0x5baff9 }), TIERRA.length / 2);
  const molde = new THREE.Object3D();
  for (let i = 0; i < TIERRA.length / 2; i++) {
    molde.position.copy(enEsfera(TIERRA[i * 2], TIERRA[i * 2 + 1]));
    molde.lookAt(molde.position.clone().multiplyScalar(2));
    molde.updateMatrix();
    punto.setMatrixAt(i, molde.matrix);
  }
  globo.add(punto);

  // la ruta, recorrida sobre la superficie
  const puntos = [];
  for (let i = 0; i < RUTA.length - 1; i++) {
    const a = enEsfera(...RUTA[i], 1), b = enEsfera(...RUTA[i + 1], 1);
    for (let k = 0; k < 24; k++) puntos.push(a.clone().lerp(b, k / 24).normalize().multiplyScalar(RADIO + .06));
  }
  puntos.push(enEsfera(...RUTA[RUTA.length - 1], RADIO + .06));
  const curva = new THREE.CatmullRomCurve3(puntos);
  const SEG = 400;
  const linea = (color, radio) => new THREE.Mesh(new THREE.TubeGeometry(curva, SEG, radio, 8),
    new THREE.MeshBasicMaterial({ color }));
  const pendiente = linea(0x27518c, .016);
  const hecha = linea(0xffffff, .032);
  globo.add(pendiente, hecha);

  for (const sitio of [RUTA[0], RUTA[RUTA.length - 1]]) {
    const marca = new THREE.Mesh(new THREE.SphereGeometry(.11, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffc83d }));
    marca.position.copy(enEsfera(...sitio, RADIO + .05));
    globo.add(marca);
  }

  const barco = Modelos.barco();
  barco.scale.setScalar(.19);
  globo.add(barco);
  L.escena.add(globo);

  const matriz = new THREE.Matrix4();
  return {
    pintar(p, t) {
      L.ajustar();
      const u = limitar(p) * .999;
      const aqui = curva.getPointAt(u);
      const arriba = aqui.clone().normalize();
      const rumbo = curva.getTangentAt(u).projectOnPlane(arriba).normalize();
      const lado = arriba.clone().cross(rumbo);
      barco.position.copy(aqui).addScaledVector(arriba, .06 + Math.sin(t * 2) * .012);
      barco.quaternion.setFromRotationMatrix(matriz.makeBasis(lado, arriba, rumbo));
      hecha.geometry.setDrawRange(0, Math.floor(u * SEG) * 8 * 6);

      // el globo gira para que el barco quede siempre de cara
      const lon = Math.atan2(aqui.x, aqui.z), lat = Math.asin(arriba.y);
      globo.rotation.set(lat - .22, -lon, 0, 'XYZ');

      const vertical = L.camara.aspect < 1;
      const centrado = vertical || !document.documentElement.classList.contains('anima');
      const lejos = vertical ? 24 / Math.max(.55, L.camara.aspect * 1.25) : 19;
      L.camara.position.set(0, 0, lejos);
      // el globo se aparta para dejar sitio a la ficha del producto
      globo.position.set(centrado ? 0 : -3.2, vertical ? 2.4 : 0, 0);
      L.dibujar();
    },
  };
}
