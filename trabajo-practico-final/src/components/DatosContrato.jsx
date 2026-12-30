import { plata, nombreCompleto } from "../utils/formato";
import "./DatosContrato.css";

export default function DatosContrato({ contrato }) {
  const { garante } = contrato;

  return (
    <>
      <p>Inquilino: {nombreCompleto(contrato.inquilino)}</p>
      <p>
        Garante:{" "}
        {!garante ? "Sin garante" : garante.apellido ? nombreCompleto(garante) : garante.direccion}
      </p>
      <p>Estado: {contrato.estado}</p>
      <p>Vigencia: {contrato.fecha_inicio} al {contrato.fecha_fin}</p>
      <p>Alquiler: {plata(Number(contrato.alquiler), contrato.moneda)}</p>
      {contrato.actualizacion && (
        <p>Actualización: {contrato.actualizacion} ({contrato.indice})</p>
      )}
      <p>Vence el día {contrato.dia_vencimiento} de cada mes</p>
      {contrato.punitorio && <p>Punitorio por mora: {contrato.punitorio}</p>}
    </>
  );
}