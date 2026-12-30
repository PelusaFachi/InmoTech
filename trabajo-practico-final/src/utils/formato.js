export const MESES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

export const aFecha = (texto) => {
  const [dia, mes, anio] = texto.split("/").map(Number);
  return new Date(anio, mes - 1, dia);
};

export const plata = (valor, moneda) =>
  valor.toLocaleString("es-AR", { style: "currency", currency: moneda });

export const nombreCompleto = (p) => `${p.nombre} ${p.apellido}`;

export const normalizarTexto = (texto = "") =>
  String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();