import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout';
import Inicio from './pages/Inicio';
import Unidades from './pages/Unidades';
import Contratos from './pages/Contratos';
import Personas from './pages/Personas';

const mapaRutas = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Inicio /> },
      { path: "unidades", element: <Unidades /> },
      { path: "contratos", element: <Contratos /> },
      { path: "personas", element: <Personas /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={mapaRutas} />;
}

export default App;