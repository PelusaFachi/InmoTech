import CardGrid from "../components/CardGrid";
import { FileText } from "lucide-react";
import { CONTRATOS_INICIALES } from "../data/contratos";

export default function Contratos() {
  return (
    <section>
      <header>
        <h1>Contratos <FileText></FileText></h1>
        <p>Seleccioná un contrato para ver toda la información.</p>
      </header>

      <CardGrid
        items={CONTRATOS_INICIALES}
        getLink={(contrato) => `/contratos/${contrato.id}`}
        renderItem={(contrato) => (
          <div className="contrato-card">
            <h3>
              {contrato.inquilino}
            </h3>
            {contrato.unidades.map((unidad) => (
              <div key={unidad.id}>
                <p>
                  Edificio: {unidad.edificio}
                </p>
                <p>
                  Departamento: {unidad.departamento}
                </p>
                <p>
                  Propietario: {unidad.propietario}
                </p>
              </div>
            ))}
            <p>
              Estado: {contrato.estado}
            </p>
          </div>
        )}
      />
    </section>
  );
}