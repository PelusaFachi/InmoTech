import { CONTRATOS_INICIALES } from "./contratos";
import { PERSONAS_INICIALES } from "./personas";

export const PAGOS_INICIALES = [
  {
    id: 1,
    fecha_pago: "05/11/2026",
    mes_correspondiente: "Noviembre",
    anio_correspondiente: 2026,
    contrato: CONTRATOS_INICIALES[0],
    tasa_municipal: 1000,
    importe_total: null, //importe total=alquiler + partida municipal (que se da mensualmente) + porcentaje de indice (en caso de que sea en pesos y segun sea en ICL e IPC, se actualiza segun lo que indica el contrato) + prontuario (porcentaje por mora despues del dia de vencimiento que corresponda a un mes)
    estado: "Pagado",
    nombre: PERSONAS_INICIALES[0],
    metodo_pago: "Transferencia",
    nombre_empleado: "Ana López",
  },
  {
    id: 2,
    fecha_pago: null,
    mes_correspondiente: "Diciembre",
    anio_correspondiente: 2026,
    contrato: CONTRATOS_INICIALES[0],
    tasa_municipal: 1100,
    importe_total: null,
    estado: "Sin pagar",
    nombre: null,
    metodo_pago: null,
    nombre_empleado: null,
  }
];