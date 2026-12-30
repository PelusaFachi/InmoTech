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

## APIs Integradas
El consumo de datos externos está encapsulado en `src/services/indices.js` y gestionado mediante el hook `src/hooks/useIndices.js`:

- **ICL (Índice de Contratos de Locación — BCRA):**  
  `https://api.bcra.gob.ar/estadisticas/v4.0/monetarias/40`
- **IPC (Índice de Precios al Consumidor — Datos Argentina):**  
  `https://apis.datos.gob.ar/series/api/series/?ids=148.3_INIVELNAL_DICI_M_26:percent_change`

Ambos endpoints se consultan de forma asíncrona con manejo de estados de carga y error para no interrumpir la experiencia de usuario ante demoras, caídas o restricciones de red/CORS.

## Validaciones y Prevención de Errores
El proyecto contempla resguardos para mantener la estabilidad de la interfaz y la integridad de los datos:

- **Integridad de campos obligatorios:** los formularios y el esquema en `src/hooks/campos.js` impiden omitir datos esenciales al crear o editar registros.
- **Tolerancia a datos faltantes:** la renderización y los cálculos están protegidos frente a propiedades ausentes o valores indefinidos en los objetos, evitando que la aplicación se rompa si un registro no cuenta con un dato específico.
- **Validación y parseo de fechas:** las fechas se validan y procesan en formato `DD/MM/AAAA` para evitar inconsistencias entre navegadores o zonas horarias.
- **Protección contra borrados inconsistentes:** el control de archivado y eliminación bloquea acciones que puedan dejar inconsistencias (por ejemplo, contratos con meses impagos).
- **Contingencia de red en APIs:** si las APIs de ICL o IPC no responden o devuelven error, la interfaz informa el estado sin colapsar la app y mantiene la operativa con los datos locales (`localStorage`).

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
## Instalación y ejecución local

# Clonar el repositorio:
`git clone https://github.com/PelusaFachi/InmoTech.git`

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
