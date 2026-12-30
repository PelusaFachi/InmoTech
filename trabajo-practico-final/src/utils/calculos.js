import { MESES, aFecha } from "./formato";

const MESES_POR_PERIODO = { Trimestral: 3, Cuatrimestral: 4, Semestral: 6, Anual: 12 };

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

    if (n > 1 && contrato.moneda === "ARS") {
      pct = porMes[clave];
      valor = valor === null || pct === undefined ? null : valor * (1 + pct / 100);
    }

    if (n % periodo === 0) alquiler = valor;

    meses.push({ pct, valor, alquiler });
  }

  return meses;
}
export function armarHistorial(contrato, porMes, pagos) {
  const inicio = aFecha(contrato.fecha_inicio);
  const fin = aFecha(contrato.fecha_fin);
  const hoy = new Date();
  const periodo = MESES_POR_PERIODO[contrato.actualizacion] ?? 1;
  const transcurridos =
    (hoy.getFullYear() - inicio.getFullYear()) * 12 + hoy.getMonth() - inicio.getMonth() + 1;
  const hasta = (Math.floor(Math.max(transcurridos, 0) / periodo) + 1) * periodo;
  const proxima = new Date(inicio.getFullYear(), inicio.getMonth() + hasta - 1, 1);
  const limite = proxima < fin ? proxima : fin;
  const ultimaTasa =
    pagos.filter((p) => p.contrato.id === contrato.id).at(-1)?.tasa_municipal ?? 0;
  const meses = [];

  for (
    let f = new Date(inicio.getFullYear(), inicio.getMonth(), 1);
    f <= limite;
    f = new Date(f.getFullYear(), f.getMonth() + 1, 1)
  ) {
    const anio = f.getFullYear();
    const mes = MESES[f.getMonth()];
    const registrado = pagos.find(
      (p) =>
        p.contrato.id === contrato.id &&
        p.mes_correspondiente === mes &&
        p.anio_correspondiente === anio
    );
    const vencimiento = new Date(anio, f.getMonth(), Number(contrato.dia_vencimiento));
    const pago = registrado ?? {
      estado: vencimiento < hoy ? "Sin pagar" : "Pendiente",
      tasa_municipal: ultimaTasa,
      fecha_pago: null,
    };
    meses.push({ id: `${anio}-${mes}`, titulo: `${mes} ${anio}`, vencimiento, pago });
  }

  const alquileres = calcularAlquileres(contrato, porMes, meses.length);
  return meses.map((m, i) => ({ ...m, ...alquileres[i] })).reverse();
}

const INTERES_COMPUESTO = false;

export function calcularImporte(contrato, { pago, vencimiento, alquiler }, moraAnulada) {
  const tasa = pago.tasa_municipal;
  const hasta = pago.fecha_pago ? aFecha(pago.fecha_pago) : new Date();
  hasta.setHours(0, 0, 0, 0);
  const dias = Math.max(0, Math.round((hasta - vencimiento) / 86400000));

  const diario = parseFloat(contrato.punitorio || 0) / 100;
  const factor = INTERES_COMPUESTO ? (1 + diario) ** dias - 1 : diario * dias;
  const mora = moraAnulada ? 0 : alquiler * factor;

  const total = alquiler + mora + (contrato.moneda === "ARS" ? tasa : 0);
  return { tasa, dias, mora, total };
}

export function mesesImpagos(contrato, pagos) {
  const inicio = aFecha(contrato.fecha_inicio);
  const fin = aFecha(contrato.fecha_fin);
  const hoy = new Date();
  const limite = hoy < fin ? hoy : fin;
  const impagos = [];

  for (let f = new Date(inicio.getFullYear(), inicio.getMonth(), 1); f <= limite;
    f = new Date(f.getFullYear(), f.getMonth() + 1, 1)) {
    const mes = MESES[f.getMonth()];
    const pagado = pagos.some((p) => p.contrato.id === contrato.id && p.estado === "Pagado" &&
      p.mes_correspondiente === mes && p.anio_correspondiente === f.getFullYear());
    if (!pagado) impagos.push(`${mes} ${f.getFullYear()}`);
  }
  return impagos;
}