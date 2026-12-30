import { nombreCompleto } from "../utils/formato";

// qué datos se muestran según el tipo de unidad
const CAMPOS = {
  casa: [["Dirección", "direccion"]],
  departamento: [["Dirección", "direccion"], ["Edificio", "edificio"], ["Piso", "piso"], ["Depto.", "numero"]],
  cochera: [["Dirección", "direccion"], ["Edificio", "edificio"], ["Nivel", "piso"], ["Cochera N°", "numero"]],
};

export default function DatosUnidad({ unidad }) {
  // así "Casa" y "casa" cuentan como lo mismo
  const tipo = unidad.tipo?.toLowerCase() ?? "";

  return (
    <div className="contrato-unidad">
      <p><strong>{tipo.toUpperCase()}</strong></p>
      {/* si el tipo no está en la lista, al menos muestra la dirección */}
      {(CAMPOS[tipo] ?? CAMPOS.casa).map(([etiqueta, campo]) => (
        <p key={campo}>
          {etiqueta}: {unidad[campo]}
        </p>
      ))}
      <p>Propietario: {nombreCompleto(unidad.propietario)}</p>
    </div>
  );
}