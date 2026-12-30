import CardGrid from "../components/CardGrid";
import { Building2 } from "lucide-react";
import { UNIDADES_INICIALES } from "../data/unidades";

export default function Unidades() {
  return (
    <section>
      <header>
        <h1>Unidades <Building2></Building2></h1>
        <p>Seleccioná una unidad para ver toda la información.</p>
      </header>
      <CardGrid
        items={UNIDADES_INICIALES}
        getLink={(unidad) => `/unidades/${unidad.id}`}
        renderItem={(unidad) => (
          <div className="unidad-card">
            <h3>
              {unidad.propietario} | {unidad.edificio} | {unidad.departamento} 
            </h3>
            {unidad.piso && <p>Piso: {unidad.piso}</p>}
            <p>Disponibilidad: {unidad.disponibilidad}</p>
          </div>
        )}
      />
    </section>
  );
}