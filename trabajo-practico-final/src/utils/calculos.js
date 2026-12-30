import { PAGOS_INICIALES } from "../data/pagos";
import { MESES, aFecha } from "./formato";

const MESES_POR_PERIODO = { Trimestral: 3, Cuatrimestral: 4, Semestral: 6, Anual: 12 };

// Devuelve un elemento por mes de contrato:
// pct: índice del mes | valor: base con índice acumulado | alquiler: lo que se cobra
function calcularAlquileres(contrato, porMes, cantidad) {
  const periodo = MESES_POR_PERIODO[contrato.actualizacion];
  const [, mesInicio, anioInicio] = contrato.fecha_inicio.split("/").map(Number);
  let valor = Number(contrato.alquiler);
  let alquiler = valor;
  const meses = [];

  for (let n = 1; n <= cantidad; n++) {
    const f = new Date(anioInicio, mesInicio - 1 + n - 1, 1);
    const clave = `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, "0")}`;
    let pct = 0;

    // el mes 1 es el precio base; en otra moneda no se aplica índice
    if (n > 1 && contrato.moneda === "ARS") {
      pct = porMes[clave];
      // si falta un índice, no se inventa: queda null
      valor = valor === null || pct === undefined ? null : valor * (1 + pct / 100);
    }

    // mes 4, 8, 12... (si es cuatrimestral) pasa a cobrarse el valor acumulado
    if (n % periodo === 0) alquiler = valor;

    meses.push({ pct, valor, alquiler });
  }

  return meses;
}

// Un elemento por mes, desde el inicio hasta hoy (o hasta el fin del contrato)
export function armarHistorial(contrato, porMes) {
  const inicio = aFecha(contrato.fecha_inicio);
  const fin = aFecha(contrato.fecha_fin);
  const hoy = new Date();
  // genera hasta el mes de la próxima actualización (sin pasar el fin del contrato)
  const periodo = MESES_POR_PERIODO[contrato.actualizacion];
  const transcurridos =
    (hoy.getFullYear() - inicio.getFullYear()) * 12 + hoy.getMonth() - inicio.getMonth() + 1;
  const hasta = (Math.floor(Math.max(transcurridos, 0) / periodo) + 1) * periodo;
  const proxima = new Date(inicio.getFullYear(), inicio.getMonth() + hasta - 1, 1);
  const limite = proxima < fin ? proxima : fin;
  // para los meses sin cargar se repite la última tasa municipal registrada
  const ultimaTasa =
    PAGOS_INICIALES.filter((p) => p.contrato.id === contrato.id).at(-1)?.tasa_municipal ?? 0;
  const meses = [];

  for (
    let f = new Date(inicio.getFullYear(), inicio.getMonth(), 1);
    f <= limite;
    f = new Date(f.getFullYear(), f.getMonth() + 1, 1)
  ) {
    const anio = f.getFullYear();
    const mes = MESES[f.getMonth()];
    const registrado = PAGOS_INICIALES.find(
      (p) =>
        p.contrato.id === contrato.id &&
        p.mes_correspondiente === mes &&
        p.anio_correspondiente === anio
    );
    const vencimiento = new Date(anio, f.getMonth(), Number(contrato.dia_vencimiento));
    // si no hay un pago cargado, se genera uno
    const pago = registrado ?? {
      estado: vencimiento < hoy ? "Sin pagar" : "Pendiente",
      tasa_municipal: ultimaTasa,
      fecha_pago: null,
    };
    meses.push({ id: `${anio}-${mes}`, titulo: `${mes} ${anio}`, vencimiento, pago });
  }

  const alquileres = calcularAlquileres(contrato, porMes, meses.length);
  // el más reciente primero
  return meses.map((m, i) => ({ ...m, ...alquileres[i] })).reverse();
}

// false: 1% diario siempre sobre el alquiler | true: interés sobre interés
const INTERES_COMPUESTO = false;

// Total = alquiler vigente + tasa municipal + mora
export function calcularImporte(contrato, { pago, vencimiento, alquiler }, moraAnulada) {
  const tasa = pago.tasa_municipal;
  // los días corren hasta la fecha de pago, o hasta hoy si sigue sin pagar
  const hasta = pago.fecha_pago ? aFecha(pago.fecha_pago) : new Date();
  hasta.setHours(0, 0, 0, 0);
  const dias = Math.max(0, Math.round((hasta - vencimiento) / 86400000));

  const diario = parseFloat(contrato.punitorio) / 100;
  const factor = INTERES_COMPUESTO ? (1 + diario) ** dias - 1 : diario * dias;
  const mora = moraAnulada ? 0 : alquiler * factor;

  return { tasa, dias, mora, total: alquiler + tasa + mora };
}