// ===== El barco 3D y las luces =====
// El modelo es un archivo .glb: necesita abrirse desde un servidor (no con doble clic).

const Modelos = (() => {
  const ARCHIVO = 'assets/models/barco-petrolero.glb';
  const GIRO = 0;        // radianes: hace que la proa mire hacia +Z
  const ESLORA = 9.5;    // largo del barco dentro de la escena

  let carga; // el archivo se descarga una sola vez y se copia donde haga falta

  function cargar() {
    carga ??= new Promise((listo, fallo) => {
      new THREE.GLTFLoader().load(ARCHIVO, (gltf) => {
        const modelo = gltf.scene;
        modelo.traverse((o) => {
          if (!o.isMesh) return;
          o.material.metalness = .1; // sin reflejos de entorno, lo metálico se vería negro
          o.material.metalnessMap = null;
          if (o.material.map) o.material.map.encoding = THREE.LinearEncoding;
        });

        // centrar el modelo y ajustarlo al tamaño de la escena (la quilla queda en y = 0)
        const caja = new THREE.Box3().setFromObject(modelo);
        const centro = caja.getCenter(new THREE.Vector3());
        const medida = caja.getSize(new THREE.Vector3());
        const escala = ESLORA / Math.max(medida.x, medida.z);
        modelo.position.set(-centro.x, -caja.min.y, -centro.z).multiplyScalar(escala);
        modelo.scale.setScalar(escala);

        const girado = new THREE.Group();
        girado.rotation.y = GIRO;
        girado.add(modelo);
        listo(girado);
      }, undefined, fallo);
    });
    return carga;
  }

  // Devuelve un grupo vacío que se llena cuando el modelo termina de cargar
  function barco() {
    const grupo = new THREE.Group();
    cargar()
      .then((modelo) => {
        const copia = modelo.clone();
        copia.position.y = -.95; // parte del casco queda bajo el agua
        grupo.add(copia);
        document.documentElement.classList.add('con-barco');
      })
      .catch(() => document.documentElement.classList.add('sin-barco'));
    return grupo;
  }

  function luces(escena) {
    escena.add(new THREE.HemisphereLight(0xffffff, 0x35517a, .95));
    const sol = new THREE.DirectionalLight(0xffffff, .8);
    sol.position.set(5, 9, 7);
    escena.add(sol);
  }

  return { barco, luces };
})();
