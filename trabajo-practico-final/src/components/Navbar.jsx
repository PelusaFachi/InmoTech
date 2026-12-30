import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <Link to="/">Inicio</Link>{" "}
      <Link to="/contratos">Contratos</Link>{" "}
      <Link to="/unidades">Unidades</Link>{" "}
      <Link to="/personas">Personas</Link>
    </nav>
  );
}