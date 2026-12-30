import { PERSONAS_INICIALES } from "./personas";
import { UNIDADES_INICIALES } from "./unidades";

export const CONTRATOS_INICIALES = [
  {
    id: 1,
    unidades: [UNIDADES_INICIALES[0], UNIDADES_INICIALES[3]],
    inquilino: PERSONAS_INICIALES[0],
    estado: "Vigente",
    prontuario: "1%",
    actualizacion: "Cuatrimestral",
    alquiler: "900000"
  },
];