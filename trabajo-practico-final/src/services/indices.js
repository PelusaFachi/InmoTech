// APIs oficiales, solo lectura (GET)
// Las dos devuelven { "2026-01": porcentaje del mes, ... }
async function pedir(url, signal) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Error ${res.status} en ${url}`);
  return res.json();
}

function normalizarDesde(desde) {
  if (typeof desde !== "string") {
    throw new Error(`Fecha "desde" inválida: se recibió ${typeof desde}`);
  }
  const limpio = desde.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(limpio)) {
    throw new Error(`Fecha "desde" con formato inválido: "${limpio}"`);
  }
  return limpio;
}

function primerDiaMesAnteriorUTC(fechaIso) {
  const [anio, mes] = fechaIso.split("-").map(Number);
  return new Date(Date.UTC(anio, (mes || 1) - 2, 1)).toISOString().slice(0, 10);
}

function mesSiguienteUTC(fechaIso) {
  const [anio, mes] = fechaIso.split("-").map(Number);
  return new Date(Date.UTC(anio, mes, 1)).toISOString().slice(0, 7);
}

// Agrupa una serie diaria por "YYYY-MM" y conserva el último registro disponible del mes
// (evita depender de días 30/31 y contempla fines de semana o feriados).
function cierresPorMes(detalle = []) {
  const ordenados = [...detalle]
    .filter(
      (item) =>
        item &&
        typeof item.fecha === "string" &&
        typeof item.valor === "number" &&
        Number.isFinite(item.valor)
    )
    .sort((a, b) => a.fecha.localeCompare(b.fecha));

  const ultimoPorMes = new Map();
  for (const item of ordenados) {
    ultimoPorMes.set(item.fecha.slice(0, 7), item);
  }

  return [...ultimoPorMes.values()];
}

// INDEC: variación mensual del IPC (viene como 0.025 = 2,5%)
export async function traerIPC(desde, signal) {
  const desdeIso = normalizarDesde(desde);

  const json = await pedir(
    "https://apis.datos.gob.ar/series/api/series/?ids=148.3_INIVELNAL_DICI_M_26:percent_change" +
      `&start_date=${desdeIso}&limit=1000&format=json`,
    signal
  );

  const filas = Array.isArray(json?.data) ? json.data : [];
  return Object.fromEntries(
    filas
      .filter((entry) => Array.isArray(entry) && typeof entry[0] === "string" && entry[1] !== null)
      .map(([fecha, v]) => [fecha.slice(0, 7), Number(v) * 100])
  );
}

// BCRA: el ICL es un índice diario (variable 40).
// Compara el último cierre disponible de cada mes contra el mes anterior
// y asigna esa variación al mes siguiente.
export async function traerICL(desde, signal) {
  const desdeIso = normalizarDesde(desde);
  const inicioIso = primerDiaMesAnteriorUTC(desdeIso);

  const json = await pedir(
    "https://api.bcra.gob.ar/estadisticas/v4.0/monetarias/40" +
      `?desde=${inicioIso}&limit=3000`,
    signal
  );

  const detalle = json?.results?.[0]?.detalle;
  if (!Array.isArray(detalle) || detalle.length === 0) return {};

  const cierres = cierresPorMes(detalle);
  const variaciones = {};

  for (let i = 1; i < cierres.length; i++) {
    const anterior = cierres[i - 1];
    const actual = cierres[i];
    if (!anterior.valor) continue;

    variaciones[mesSiguienteUTC(actual.fecha)] = (actual.valor / anterior.valor - 1) * 100;
  }

  return variaciones;
}