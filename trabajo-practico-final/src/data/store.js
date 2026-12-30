import { useMemo, useSyncExternalStore } from "react";
import { PERSONAS_INICIALES } from "./personas";
import { UNIDADES_INICIALES } from "./unidades";
import { CONTRATOS_INICIALES } from "./contratos";
import { PAGOS_INICIALES } from "./pagos";

const CLAVE = "gestion-v1";

const semilla = () => ({
  personas: PERSONAS_INICIALES,
  unidades: UNIDADES_INICIALES.map((u) => ({ ...u, tipo: u.tipo?.toLowerCase(), propietario: u.propietario?.id })),
  contratos: CONTRATOS_INICIALES.map((c) => ({
    ...c,
    unidades: c.unidades.flat(Infinity).map((u) => u.id),
    inquilino: c.inquilino?.id,
    garante: c.garante ? `${c.garante.apellido ? "p" : "u"}:${c.garante.id}` : "",
  })),
  pagos: PAGOS_INICIALES.map((p) => ({ ...p, contrato: p.contrato.id, nombre: p.nombre?.id ?? null })),
  archivo: { personas: [], unidades: [], contratos: [] },
});

let estado;
try {
  estado = JSON.parse(localStorage.getItem(CLAVE)) ?? semilla();
} catch {
  estado = semilla();
}
const oyentes = new Set();

function cambiar(nuevo) {
  estado = nuevo;
  localStorage.setItem(CLAVE, JSON.stringify(estado));
  oyentes.forEach((f) => f());
}

export function guardar(lista, registro) {
  const todos = [...estado[lista], ...(estado.archivo[lista] ?? [])];
  const id = registro.id ?? Math.max(0, ...todos.map((x) => x.id)) + 1;
  const existe = estado[lista].some((x) => x.id === id);
  cambiar({
    ...estado,
    [lista]: existe
      ? estado[lista].map((x) => (x.id === id ? { ...x, ...registro } : x))
      : [...estado[lista], { ...registro, id }],
  });
}

export function eliminar(lista, id) {
  const nuevo = { ...estado, archivo: { ...estado.archivo } };
  const archivar = (nombre, condicion) => {
    nuevo.archivo[nombre] = [...nuevo.archivo[nombre], ...nuevo[nombre].filter(condicion)];
    nuevo[nombre] = nuevo[nombre].filter((x) => !condicion(x));
  };
  if (lista === "pagos") nuevo.pagos = nuevo.pagos.filter((p) => p.id !== id);
  else archivar(lista, (x) => x.id === id);
  if (lista === "personas") archivar("unidades", (u) => u.propietario === id);
  cambiar(nuevo);
}
function armar(e) {
  const mapa = (n) => Object.fromEntries([...e.archivo[n], ...e[n]].map((x) => [x.id, x]));
  const P = mapa("personas");
  const conDueno = (u) => ({ ...u, propietario: P[u.propietario] });
  const U = Object.fromEntries(Object.values(mapa("unidades")).map((u) => [u.id, conDueno(u)]));
  const contratos = e.contratos.map((c) => {
    const [tipo, id] = (c.garante || "").split(":");
    return {
      ...c,
      unidades: c.unidades.map((i) => U[i]).filter(Boolean),
      inquilino: P[c.inquilino],
      garante: tipo ? (tipo === "p" ? P : U)[id] : null,
    };
  });
  return {
    personas: e.personas,
    unidades: e.unidades.map((u) => U[u.id]),
    contratos,
    pagos: e.pagos.map((p) => ({ ...p, contrato: { id: p.contrato }, nombre: P[p.nombre] ?? null })),
    crudo: e,
  };
}

const suscribir = (f) => {
  oyentes.add(f);
  return () => oyentes.delete(f);
};

export function useDatos() {
  const e = useSyncExternalStore(suscribir, () => estado);
  return useMemo(() => armar(e), [e]);
}