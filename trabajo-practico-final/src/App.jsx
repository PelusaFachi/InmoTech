import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout';
import Inicio from './pages/Inicio';
import Unidades from './pages/Unidades';
import Contratos from './pages/Contratos';
import Personas from './pages/Personas';
import PersonaDetalle from "./pages/PersonaDetalle";
import UnidadDetalle from "./pages/UnidadDetalle";
import ContratoDetalle from "./pages/ContratoDetalle";

const mapaRutas = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Inicio /> },
      {
        path: "unidades",
        children: [
          { index: true, element: <Unidades /> },
          { path: ":id", element: <UnidadDetalle /> },
        ],
      },
      {
        path: "contratos",
        children: [
          { index: true, element: <Contratos /> },
          { path: ":id", element: <ContratoDetalle /> },
        ],
      },
      {
        path: "personas",
        children: [
          { index: true, element: <Personas /> },
          { path: ":id", element: <PersonaDetalle /> },
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={mapaRutas} />;
}

export default App;