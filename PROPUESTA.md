# Ruta Azul Export: propuesta de arquitectura y maqueta

Maqueta navegable: `maqueta/index.html` (doble clic). Es un prototipo para revisar; el proyecto final se construye aparte, por ramas.

## 1. Concepto

**"Desde Venezuela hacia el mundo. Calcula, planifica y exporta tus productos."**
Una plataforma de orientación que trata cada exportación como un embarque: producto, contenedor, ruta y papeles. No vende nada ni imita un portal oficial.

Dos elementos propios:
1. **La línea de ruta** en el hero, con un barco que avanza al hacer scroll.
2. **El contenedor que se llena** según el peso, dentro del resultado de la calculadora.

## 2. Mapa de navegación

```
index.html
├── #inicio          Hero
├── #productos       ¿Qué deseas exportar?   → clic: selecciona y baja a #calculadora
├── #calculadora     Calculadora             ← botón del encabezado y del hero
├── #proceso         Ruta de exportación     ← "Ver proceso"
├── #documentos      Documentos + iframe     → paginas/ficha-puerto.html
├── #destinos        Destinos
├── #ventajas        Ventajas
├── #asesoria        Formulario y resumen
└── footer           → paginas/aviso-academico.html, SENIAT, INSAI, Trade Map

paginas/documentos.html        página local (detalle de cada documento)
paginas/ficha-puerto.html      página local, también dentro del iframe
paginas/aviso-academico.html   alcance, fuentes y créditos
```

## 3. Arquitectura de carpetas

```
ruta-azul-export/
├── index.html
├── paginas/
│   ├── documentos.html
│   ├── ficha-puerto.html
│   └── aviso-academico.html
├── css/
│   ├── base.css          variables, reset, tipografía
│   ├── componentes.css   botón, tarjeta, campo, tabla…
│   ├── secciones.css     hero, calculadora, pie…
│   └── responsive.css    media queries y movimiento reducido
├── js/
│   ├── datos.js          productos, destinos y tarifas demostrativas
│   ├── calculadora.js
│   ├── formulario.js
│   └── ui.js             menú móvil y barco de la ruta
├── assets/
│   ├── img/              WebP optimizado
│   └── icons/            SVG
├── maqueta/              este prototipo (referencia)
├── PROPUESTA.md
└── README.md             cómo verlo y publicarlo
```

Se usan `<script defer>` normales, no módulos ES, para que funcione abriendo el archivo con doble clic.

## 4. Componentes reutilizables

| Componente | Clase | Dónde se usa |
|---|---|---|
| Botón primario y de línea | `.btn` | Encabezado, hero, formulario |
| Encabezado y navegación | `.cabecera` | Todas las páginas |
| Línea de ruta | `.ruta` | Hero |
| Marquesina | `.banda` | Bajo el hero |
| Tarjeta de producto | `.producto` | Productos |
| Campo de formulario | `.campo` + `.error` | Calculadora y asesoría |
| Opciones tipo radio | `.opciones` | Transporte y experiencia |
| Manifiesto de resultado | `.manifiesto` | Calculadora |
| Lista de pasos | `.pasos` | Proceso |
| Acordeón nativo | `details` / `summary` | Documentos |
| Tabla | `.tabla` | Destinos |
| Resumen | `.resumen` | Asesoría |
| Pie | `footer` | Todas las páginas |

## 5. Wireframe textual

```
┌──────────────────────────────────────────────────────────────┐
│ ≈ Ruta Azul   Productos Proceso Documentos…  [Calcular exp.] │
├──────────────────────────────────────────────────────────────┤
│ DESDE VENEZUELA                          (foto aérea: barco) │
│ HACIA EL MUNDO.                                              │
│ [Calcular costos] [Ver proceso]                              │
│ ●━━━🚢──────────●──────────────●──────────────●              │
│ Pto. Cabello   Panamá       Pacífico        Shanghái         │
├──────────── Venezuela • Café • Comercio • China ─────────────┤
│ ¿Qué deseas exportar?                                        │
│ ┌──────────────┐ ┌──────┐ ┌──────┐                           │
│ │ CAFÉ (grande)│ │Cacao │ │ Ron  │                           │
│ │              │ ├──────┤ ├──────┤                           │
│ └──────────────┘ │Frutas│ │Artes.│                           │
│                  └──────┘ └──────┘                           │
├──────────────────────────────────────────────────────────────┤
│ Calcula tu embarque                                          │
│ [Producto] [País]              ┌ Pto. Cabello → Shanghái ┐   │
│ [Cantidad] [Peso]              │ ▓▓▓▓▓▓▓▓▓▓░░ contenedor │   │
│ (•)Marítimo ( )Aéreo           │ flete, aduana, seguro…  │   │
│ [Salida]   [Destino]           │ TOTAL ESTIMADO          │   │
│                                └─────────────────────────┘   │
├──────────────────────────────────────────────────────────────┤
│ Ruta de exportación:  1 ───── 2 ───── 3 ───── 4              │
├──────────────────────────────────────────────────────────────┤
│ Documentos: acordeón (5)        │ iframe: ficha del puerto   │
├──────────────────────────────────────────────────────────────┤
│ Destinos: tabla país / puerto / vía / días                   │
├──────────────────────────────────────────────────────────────┤
│ Ventajas (fondo azul oscuro, 2×2)                            │
├──────────────────────────────────────────────────────────────┤
│ Formulario                      │ Resumen de la solicitud    │
├──────────────────────────────────────────────────────────────┤
│ Pie: aviso académico · secciones · recursos · créditos       │
└──────────────────────────────────────────────────────────────┘
```

En móvil todo pasa a una columna y la navegación se vuelve un menú (en la maqueta solo se oculta).

## 6. Interacción y animaciones

| Movimiento | Técnica | Para qué |
|---|---|---|
| Deriva lenta de la foto | `@keyframes` con `transform`, 18 s | Sensación de mar |
| Barco en la línea de ruta | scroll + `requestAnimationFrame`, solo `transform` | Explica el recorrido |
| Marquesina | `@keyframes` lineal; se pausa al pasar el cursor | Requisito de la actividad 2 |
| Botón al presionar | `scale(.97)`, 140 ms | Respuesta al clic |
| Tarjeta al pasar | sube 2 px y la foto hace zoom 1.03 | Indica que se puede pulsar |
| Contenedor llenándose | transición de color, 200 ms | Muestra la capacidad usada |

No hay apariciones en cada sección ni secuestro del scroll. Con "reducir movimiento" todo queda quieto.
Pendiente para la versión final: un botón de pausa en la marquesina (al pasar el cursor no sirve con teclado ni en móvil).

## 7. Cumplimiento de las actividades

| Actividad | Cómo se cumple | Rama |
|---|---|---|
| 1. Estructura | `head` con metadatos, `header`, `nav`, `main`, `section`, `footer`, títulos, márgenes y fondos. Las tarjetas de producto usarán `article` con un botón dentro | `act-1-estructura` |
| 2. Estilos y multimedia | Variables CSS, 2 tipografías, listas, WebP con `alt`, líneas divisorias, marquesina CSS, responsive | `act-2-estilos-multimedia` |
| 3. Navegación | Anclas, 3 páginas locales, enlaces externos, `iframe` con `title` | `act-3-navegacion` |
| 4. Formulario | Texto, correo, número, `select`, radio, checkbox, validación, errores junto al campo, resumen, GitHub Pages | `act-4-formulario` |

**Git:** las ramas van encadenadas. `act-1` sale de `main`; al terminarla se une a `main` y de ahí sale `act-2`, y así sucesivamente. GitHub Pages publica `main`.

## 8. Recomendaciones

- Mantener la paleta. Para botones con texto blanco usar `#0F6BD1`: `#1579E6` da contraste 4.28:1, bajo el mínimo de 4.5:1.
- Escribir "estimado académico" junto a cada cifra.
- Verificar con fuentes oficiales los documentos, los requisitos de China (registro ante la aduana china, GACC) y los tiempos de tránsito antes de entregar. Los de la maqueta son orientativos.
- Comprobar que los enlaces de SENIAT e INSAI respondan el día de la entrega.
- No agregar login, mapas interactivos ni API: no suman nota y complican la defensa.
- La foto del hero pesa lo suyo: crear una versión de 960 px para móvil con `srcset`.
