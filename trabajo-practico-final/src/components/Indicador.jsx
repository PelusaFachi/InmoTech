import { Link } from "react-router-dom";
import "./Indicador.css";

export default function Indicador({ to, titulo, valor, Icono }) {
  return (
    <Link to={to} className="indicador">
      <span className="indicador__icono">
        <Icono size={26} aria-hidden="true" />
      </span>
      <span className="indicador__valor">{valor}</span>
      <span className="indicador__titulo">{titulo}</span>
    </Link>
  );
}