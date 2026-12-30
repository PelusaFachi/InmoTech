# InmoTech

## Descripción del Proyecto
Aplicación web SPA (Single Page Application) para la gestión integral de alquileres, desarrollada como trabajo práctico final con **React**, **Vite**, **React Router DOM** y **Lucide React**. Permite administrar personas, unidades, contratos y pagos, con cálculos financieros, validación de fechas en formato `DD/MM/AAAA`, consulta de índices económicos (**ICL** e **IPC**) y persistencia local (`localStorage`).

## Tecnologías Utilizadas
- **Core:** React + Vite
- **Navegación:** React Router DOM (rutas dinámicas y vistas de detalle)
- **Iconografía:** Lucide React
- **Estado y Persistencia:** Custom hooks (`useCrud.jsx`, `useIndices.js`, `useMorasAnuladas.js`) y `src/data/store.js`
- **Estilos:** CSS modular por componente/vista (CSS Grid, variables CSS y `color-mix`)
- **Calidad de código:** ESLint (`eslint.config.js`)

## Características Principales
- **CRUD desacoplado:** `src/hooks/useCrud.jsx`, campos en `src/hooks/campos.js`, `src/components/Modal.jsx` y estilos en `src/components/Crud.css`.
- **Archivo y control de borrado:** persistencia en `localStorage` (`gestion-v1`), datos semilla en `src/data/` y resguardo ante meses impagos.
- **Índices y cálculos:** `src/services/indices.js`, `src/utils/calculos.js` y `src/utils/formato.js`.
- **Tablero y vistas:** tarjetas `Indicador`, `ResumenAnual.jsx`, `SearchBar`, `FilterBar` y detalle de contratos, personas y unidades.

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
```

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