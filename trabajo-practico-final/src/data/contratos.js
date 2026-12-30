import { PERSONAS_INICIALES } from "./personas";
import { UNIDADES_INICIALES } from "./unidades";

export const CONTRATOS_INICIALES = [
  {
    id: 1,
    unidades: [UNIDADES_INICIALES[0], UNIDADES_INICIALES[3]],
    inquilino: PERSONAS_INICIALES[0],
    estado: "Vigente",
    punitorio: "1%",
    actualizacion: "Cuatrimestral",
    alquiler: "900000",
    fecha_inicio: "01/11/2026",
    fecha_fin: "31/05/2028",
    garante: PERSONAS_INICIALES[3],
    dia_vencimiento: "15",
    indice: "IPC",
    moneda: "ARS" 
  },
  {
    id: 2,
    unidades: [UNIDADES_INICIALES[2]],
    inquilino: PERSONAS_INICIALES[5],
    estado: "Vigente",
    punitorio: "1%",
    actualizacion: "Trimestral",
    alquiler: "1000000",
    fecha_inicio: "06/06/2026",
    fecha_fin: "06/01/2027",
    garante: PERSONAS_INICIALES[6],
    dia_vencimiento: "15",
    indice: "ICL",
    moneda: "ARS" 
  },
];