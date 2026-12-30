import CardGrid from "../components/CardGrid";
import { FileText } from "lucide-react";
import { CONTRATOS_INICIALES } from "../data/contratos";

export default function Contratos() {
  return (
    <section>
      <header>
        <h1>Contratos <FileText></FileText></h1>
      </header>

      <CardGrid
        items={CONTRATOS_INICIALES}
        getLink={(contrato) => `/contratos/${contrato.id}`}
        renderItem={(contrato) => (
          <div className="contrato-card">
            <h3>
              {contrato.inquilino.nombre} {contrato.inquilino.apellido}
            </h3>
            {contrato.unidades.map((unidad) => (
              <div key={unidad.id} className="contrato-unidad">
                <p>
                  Edificio: {unidad.edificio}
                </p>
                <p>
                  Numero: {unidad.numero}
                </p>
                <p>
                  Propietario: {unidad.propietario.nombre} {unidad.propietario.apellido}
                </p>
                <p>
                  Tipo: {unidad.tipo}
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