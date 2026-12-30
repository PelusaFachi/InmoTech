import { GitBranch } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  const anioActual = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="app-footer__container">
        <div className="app-footer__brand">
          <p className="app-footer__desc">
            Sistema de gestión de alquileres, contratos, unidades y personas con
            seguimiento actualizado.
          </p>
        </div>
        <div className="app-footer__info">
          <p className="app-footer__meta">
            Panel administrativo interno · React + Vite
          </p>
          <a
            href="https://github.com/PelusaFachi"
            target="_blank"
            rel="noreferrer"
            className="app-footer__badge"
          >
            <GitBranch size={15} />
            @PelusaFachi
          </a>
        </div>
      </div>
      <div className="app-footer__bottom">
        <span>© {anioActual} InmoTech. Todos los derechos reservados.</span>
        <span className="app-footer__version">v1.0.0</span>
      </div>
    </footer>
  );
}