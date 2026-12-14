# Ruta Azul Export

Proyecto universitario de HTML5 y CSS3 sobre exportaciones venezolanas.

> Desde Venezuela hacia el mundo. Calcula, planifica y exporta tus productos.

## Cómo verlo

El barco 3D es un archivo `.glb`, y el navegador no lo carga con doble clic. Hay que usar un servidor local:

```bash
python3 -m http.server 8000
```

Después abre http://localhost:8000

Necesita internet para la tipografía y Three.js.

## Publicar en GitHub Pages

Todas las rutas son relativas y el archivo `.nojekyll` ya está incluido.

1. Crea un repositorio vacío en GitHub.
2. Conéctalo y sube las ramas:

```bash
git remote add origin https://github.com/TU-USUARIO/ruta-azul-export.git
```

```bash
git push -u origin --all
```

3. En GitHub: **Settings → Pages → Deploy from a branch → `main` / `(root)`**.

## Dónde está cada actividad

| Actividad | HTML | CSS | JavaScript |
|---|---|---|---|
| 1. Estructura | `index.html` | `css/base.css`, `css/componentes.css`, `css/secciones.css` | `js/idioma.js`, `js/calculadora.js` |
| 2. Estilos y multimedia | `index.html` (banda, listas, imágenes) | `css/multimedia.css`, `css/responsive.css` | `js/interfaz.js` |
| 3. Enlaces y frames | `paginas/documentos.html` (con `iframe`), `paginas/puerto.html`, `paginas/aviso.html` | `css/paginas.css` | |
| 4. Formulario | `paginas/formulario.html` | `css/formulario.css` | `js/formulario.js` |

## Ramas

| Rama | Contenido |
|---|---|
| `main` | Entregas aprobadas |
| `act-1-estructura` | HTML5 semántico, metadatos, página inicial, barco 3D y cambio de idioma |
| `act-2-estilos-multimedia` | Tipografías, banda animada con CSS, listas, divisores, imágenes optimizadas y diseño responsive |
| `act-3-navegacion` | Anclas internas, páginas locales, enlaces institucionales e `iframe` |
| `act-4-formulario` | Formulario HTML5 con validación, mensajes de error, resumen y preparación para GitHub Pages |

## Archivos

| Archivo | Qué hace |
|---|---|
| `index.html` | Estructura: `header`, `nav`, `main`, `section`, `article`, `footer` |
| `css/` | `base`, `componentes`, `portada`, `multimedia`, `movimiento`, `secciones`, `formulario` y `responsive` |
| `js/idioma.js` | Textos en español e inglés |
| `js/calculadora.js` | Costo estimado de ejemplo |
| `js/app.js` | Animaciones con el scroll |
| `js/interfaz.js` | Menú móvil y pausa de la banda |
| `js/formulario.js` | Validación y resumen del formulario |
| `js/portada.js` | Entrada, cursor, carrusel de productos y carta |
| `js/escenas.js`, `js/modelos.js` | Mar, globo y barco en 3D |
| `js/tierra.js` | Puntos de los continentes |
| `paginas/` | Documentos y destinos, ficha del puerto (en `iframe`), formulario y aviso académico |
| `tests/` | Pruebas con Playwright (`npx playwright test`) |

## Créditos

- Barco 3D generado con Tripo.
- 3D con [Three.js](https://threejs.org) (licencia MIT).
- Mapa: Natural Earth (dominio público).
- Fotos de Wikimedia Commons: café, MarkSweep (dominio público); cacao, Sannidhishetty (CC BY-SA 4.0); mango, Ivar Leidus (CC BY-SA 4.0); ron, ironypoisoning (CC BY-SA 2.0); artesanía, Wilfredo Rodríguez (CC0).

Los costos son estimaciones académicas, no cotizaciones.
