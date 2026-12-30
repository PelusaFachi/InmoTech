# InmoTech

Aplicación web SPA (Single Page Application) para la gestión integral de alquileres, desarrollada como trabajo práctico final con **React**, **Vite**, **React Router DOM** y **Lucide React**. Permite administrar personas, unidades, contratos y pagos, con cálculos financieros, validación de fechas en formato `DD/MM/AAAA`, consulta de índices económicos (**ICL** e **IPC**) y persistencia local.

## Stack tecnológico

- **Bundler / Dev Server:** Vite
- **UI:** React (Hooks, `useSyncExternalStore`, formularios dinámicos y modales con `<dialog>`)
- **Ruteo:** React Router DOM (`BrowserRouter` / rutas anidadas y vistas de detalle)
- **Iconografía:** Lucide React
- **Estilos:** CSS modular por componente/vista (CSS Grid, variables CSS y `color-mix`)
- **Calidad de código:** ESLint (`eslint.config.js`)

## Características principales

- **CRUD desacoplado:** orquestado por `src/hooks/useCrud.jsx`, esquemas de campos en `src/hooks/campos.js`, contenedor/formulario en `src/components/Modal.jsx` y estilos compartidos en `src/components/Crud.css`.
- **Persistencia y archivo:** gestión de estado en `src/data/store.js` (`localStorage` bajo `gestion-v1`), datos semilla en `src/data/` (`personas.js`, `unidades.js`, `contratos.js`, `pagos.js`), archivado de registros y control de borrado (incluyendo bloqueo si existen meses impagos).
- **Índices económicos y cálculos:** consulta de series oficiales en `src/services/indices.js` y `src/hooks/useIndices.js` (ICL / IPC), cálculos de contratos e historial en `src/utils/calculos.js`, formato en `src/utils/formato.js` y opción de anulación de mora en `src/hooks/useMorasAnuladas.js`.
- **Validación de fechas:** manejo en `DD/MM/AAAA` con parseo consistente (`parsearFechaDMY`) para evitar discrepancias entre navegadores.
- **Navegación y vistas:** tablero inicial con tarjetas `Indicador` y resumen anual (`ResumenAnual.jsx`), listados con búsqueda (`SearchBar`) y filtros (`FilterBar`), y páginas de detalle para contratos, personas y unidades.

## Estructura del proyecto

```text
trabajo-practico-final/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── BackLink.jsx / .css
│   │   ├── Card.jsx / .css
│   │   ├── CardGrid.jsx
│   │   ├── Crud.css
│   │   ├── DatosContrato.jsx / .css
│   │   ├── DatosUnidad.jsx
│   │   ├── DetalleMes.jsx
│   │   ├── FilterBar.jsx / .css
│   │   ├── Footer.jsx / .css
│   │   ├── Indicador.jsx / .css
│   │   ├── Layout.jsx
│   │   ├── Modal.jsx
│   │   ├── Navbar.jsx / .css
│   │   ├── ResumenAnual.jsx / .css
│   │   ├── ResumenContrato.jsx
│   │   └── SearchBar.jsx / .css
│   ├── data/
│   │   ├── contratos.js
│   │   ├── pagos.js
│   │   ├── personas.js
│   │   ├── store.js
│   │   └── unidades.js
│   ├── hooks/
│   │   ├── campos.js
│   │   ├── useCrud.jsx
│   │   ├── useIndices.js
│   │   └── useMorasAnuladas.js
│   ├── pages/
│   │   ├── ContratoDetalle.jsx
│   │   ├── Contratos.jsx
│   │   ├── Inicio.jsx
│   │   ├── PersonaDetalle.jsx
│   │   ├── Personas.jsx
│   │   ├── UnidadDetalle.jsx
│   │   └── Unidades.jsx
│   ├── services/
│   │   └── indices.js
│   ├── utils/
│   │   ├── calculos.js
│   │   └── formato.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── eslint.config.js
├── package.json
└── vite.config.js

# Instalar dependencias
npm install

# Entorno de desarrollo
npm run dev

# Build de producción
npm run build

# Vista previa del build
npm run preview

# Linter
npm run lint