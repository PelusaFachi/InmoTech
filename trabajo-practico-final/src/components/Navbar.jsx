import { NavLink } from "react-router-dom";
import { House, FileText, Building2, Users } from "lucide-react";
import "./Navbar.css";

const ENLACES = [
  { to: "/", texto: "Inicio", Icono: House },
  { to: "/contratos", texto: "Contratos", Icono: FileText },
  { to: "/unidades", texto: "Unidades", Icono: Building2 },
  { to: "/personas", texto: "Personas", Icono: Users },
];

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Principal">
      {ENLACES.map(({ to, texto, Icono }) => (
        // "end" evita que Inicio quede activo en todas las páginas
        <NavLink key={to} to={to} end={to === "/"} className="navbar__link">
          <Icono size={18} aria-hidden="true" />
          <span>{texto}</span>
        </NavLink>
      ))}
    </nav>
  );
}