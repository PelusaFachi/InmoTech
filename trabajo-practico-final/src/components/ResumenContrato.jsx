import DatosContrato from "./DatosContrato";
import DatosUnidad from "./DatosUnidad";

export default function ResumenContrato({ contrato }) {
  return (
    <div className="card contrato-resumen">
      <DatosContrato contrato={contrato} />
      <hr className="separador" />
      {contrato.unidades.map((u) => (
        <DatosUnidad key={u.id} unidad={u} />
      ))}
    </div>
  );
}