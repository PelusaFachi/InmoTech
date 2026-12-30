import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import "./BackLink.css";

export default function BackLink({ to, children = "Volver" }) {
  return (
    <Link to={to} className="back-link">
      <ArrowLeft size={17} aria-hidden="true" />
      <span>{children}</span>
    </Link>
  );
}