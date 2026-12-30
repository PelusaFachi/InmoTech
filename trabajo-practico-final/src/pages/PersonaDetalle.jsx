import { useParams } from "react-router-dom";
import Card from "../components/Card";
import "../components/Card.css";
import { PERSONAS_INICIALES } from "../data/personas";
import BackLink from "../components/BackLink";

export default function PersonaDetalle() {
  const { id } = useParams();
  // el id de la URL llega como texto
  const persona = PERSONAS_INICIALES.find((p) => p.id === Number(id));

  return (
    <section>
      <BackLink to="/personas">Volver a Personas</BackLink>

      {!persona ? (
        <p>No se encontró la persona.</p>
      ) : (
        <div className="cards-container">
          <Card title={`${persona.nombre} ${persona.apellido}`}>
            <p>Sexo: {persona.sexo}</p>
            <p>DNI: {persona.dni}</p>
            <p>CUIT: {persona.cuit}</p>
            <p>Rol: {persona.rol}</p>
            <p>Teléfono: {persona.telefono}</p>
            <p>
              Mail: <a href={`mailto:${persona.mail}`}>{persona.mail}</a>
            </p>
          </Card>
        </div>
      )}
    </section>
  );
}