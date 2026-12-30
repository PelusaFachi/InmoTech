import { MESES, nombreCompleto } from "../utils/formato";

const op = (lista) => lista.map((v) => [v, v]);
const personas = (d) => d.personas.map((p) => [p.id, nombreCompleto(p)]);

export const CAMPOS = {
  personas: () => [
    ["nombre", "Nombre"], ["apellido", "Apellido"], ["sexo", "Sexo", "text", null, true],
    ["dni", "DNI"], ["cuit", "CUIT"],
    ["rol", "Rol", "select", op(["Propietario", "Propietaria", "Inquilino", "Inquilina", "Empleado", "Empleada", "Garante"])],
    ["telefono", "Teléfono"], ["mail", "Mail", "email"],
  ],
  unidades: (d) => [
    ["direccion", "Dirección"], ["tipo", "Tipo", "select", op(["departamento", "casa", "cochera"])],
    ["propietario", "Propietario", "id", personas(d)],
    ["edificio", "Edificio", "text", null, true], ["piso", "Piso", "text", null, true],
    ["numero", "Número", "text", null, true],
    ["partida_municipal", "Partida municipal", "text", null, true],
    ["clave_municipal", "Clave municipal", "text", null, true],
    ["disponibilidad", "Disponibilidad", "select", op(["Disponible", "Alquilada"])],
  ],
  contratos: (d) => [
    ["unidades", "Unidades", "ids", d.unidades.map((u) => [u.id, `${u.direccion} ${u.numero ?? ""} (${u.tipo})`])],
    ["inquilino", "Inquilino", "id", personas(d)],
    ["garante", "Garante", "select", d.personas.map((p) => [`p:${p.id}`, nombreCompleto(p)]), true],
    ["estado", "Estado", "select", op(["Vigente", "Finalizado"])],
    ["fecha_inicio", "Inicio", "date"], ["fecha_fin", "Fin", "date"],
    ["alquiler", "Alquiler", "number"], ["moneda", "Moneda", "select", op(["ARS", "USD"])],
    ["indice", "Índice (obligatorio en pesos)", "select", op(["IPC", "ICL"]), true],
    ["actualizacion", "Actualización (obligatorio en pesos)", "select", op(["Trimestral", "Cuatrimestral", "Semestral", "Anual"]), true],
    ["dia_vencimiento", "Día de vencimiento", "number"], ["punitorio", "Punitorio, ej. 1% (obligatorio en pesos)", "text", null, true],
  ],
  pagos: (d) => [
    ["mes_correspondiente", "Mes", "select", op(MESES)], ["anio_correspondiente", "Año", "number"],
    ["estado", "Estado", "select", op(["Pagado", "En revisión", "Sin pagar", "Pendiente"])],
    ["tasa_municipal", "Tasa municipal", "number"],
    ["fecha_pago", "Fecha de pago", "date", null, true],
    ["nombre", "Quién paga", "id", personas(d), true],
    ["metodo_pago", "Método", "select", op(["Transferencia", "Efectivo"]), true],
    ["nombre_empleado", "Atendió", "text", null, true],
  ],
};