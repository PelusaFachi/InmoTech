import { calcularImporte } from "../utils/calculos";
import { plata, nombreCompleto } from "../utils/formato";

export default function DetalleMes({ contrato, item, moraAnulada, onCambiarMora }) {
  const { pago, vencimiento, pct, valor, alquiler } = item;
  const $ = (v) => plata(v, contrato.moneda);
  const importe = alquiler !== null ? calcularImporte(contrato, item, moraAnulada) : null;

  return (
    <>
      <p><strong>{pago.estado}</strong></p>
      <p>Vence: {vencimiento.toLocaleDateString("es-AR")}</p>
      {contrato.moneda === "ARS" && pct !== undefined && <p>{contrato.indice} aplicado: {pct.toFixed(2)}%</p>}
      {contrato.moneda === "ARS" && valor !== null && <p>Valor con índice acumulado: {$(valor)}</p>}
      {alquiler === null && <p>Índice aún no publicado</p>}
      {importe && (
        <>
          <p>Alquiler: {$(alquiler)}</p>
          <p>
            {contrato.moneda === "ARS" ? "+ " : "Aparte, en pesos: "}Tasa municipal:{" "}
            {plata(importe.tasa, "ARS")}
          </p>
          <p>
            + Mora ({importe.dias} días): {moraAnulada ? "anulada" : $(importe.mora)}
          </p>
          <p><strong>Importe total: {$(importe.total)}</strong></p>
        </>
      )}
      {pago.fecha_pago && (
        <>
          <p>Fecha de pago: {pago.fecha_pago} ({pago.metodo_pago})</p>
          <p>Pagó: {nombreCompleto(pago.nombre)}</p>
          <p>Atendió: {pago.nombre_empleado}</p>
        </>
      )}
      {importe && importe.dias > 0 && (
        <button type="button" onClick={onCambiarMora}>
          {moraAnulada ? "Restaurar mora" : "Anular mora"}
        </button>
      )}
    </>
  );
}