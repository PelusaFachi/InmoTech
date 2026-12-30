import DatosUnidad from "./DatosUnidad";
import { plata, nombreCompleto } from "../utils/formato";

export default function ResumenContrato({ contrato }) {
  const { garante } = contrato;

  return (
    <div className="card contrato-resumen">
      <p>Inquilino: {nombreCompleto(contrato.inquilino)}</p>
      {contrato.unidades.map((u) => (
        <DatosUnidad key={u.id} unidad={u} />
      ))}
      <p>Garante: {garante.apellido ? nombreCompleto(garante) : garante.direccion}</p>
      <p>Estado: {contrato.estado}</p>
      <p>Vigencia: {contrato.fecha_inicio} al {contrato.fecha_fin}</p>
      <p>Alquiler: {plata(Number(contrato.alquiler), contrato.moneda)}</p>
      <p>Actualización: {contrato.actualizacion} ({contrato.indice})</p>
      <p>Vence el día {contrato.dia_vencimiento} de cada mes</p>
      <p>Punitorio por mora: {contrato.punitorio}</p>
    </div>
  );
}