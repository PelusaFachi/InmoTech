import { useParams } from "react-router-dom";
import Card from "../components/Card";
import "../components/Card.css";
import { UNIDADES_INICIALES } from "../data/unidades";
import BackLink from "../components/BackLink";

export default function UnidadDetalle() {
  const { id } = useParams();
  const unidad = UNIDADES_INICIALES.find((u) => u.id === Number(id));

  return (
    <section>
      <BackLink to="/unidades">Volver a Unidades</BackLink>

      {!unidad ? (
        <p>No se encontró la unidad.</p>
      ) : (
        <div className="cards-container">
          <Card title={unidad.direccion}>
            <p>Tipo: {unidad.tipo}</p>
            {unidad.edificio && <p>Edificio: {unidad.edificio}</p>}
            {unidad.piso && <p>Piso: {unidad.piso}</p>}
            {unidad.numero && <p>Número: {unidad.numero}</p>}
            <p>Disponibilidad: {unidad.disponibilidad}</p>
            <p>Partida municipal: {unidad.partida_municipal}</p>
            <p>Clave de partida municipal: {unidad.clave_municipal}</p>
            <p>
              Propietario:{" "}
              <BackLink to={`/personas/${unidad.propietario.id}`}>
                {unidad.propietario.nombre} {unidad.propietario.apellido}
              </BackLink>
            </p>
          </Card>
        </div>
      )}
    </section>
  );
}