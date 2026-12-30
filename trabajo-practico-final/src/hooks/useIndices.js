import { useEffect, useState } from "react";
import { traerIPC, traerICL } from "../services/indices";

export default function useIndices(contrato) {
  const id = contrato?.id ?? null;
  const fechaInicio = contrato?.fecha_inicio ?? null;
  const indice = contrato?.indice ?? null;

  const [estado, setEstado] = useState({
    id: null,
    porMes: null,
    error: false,
  });

  useEffect(() => {
    if (!id || !fechaInicio) return;

    const partes = String(fechaInicio).split("/");
    if (partes.length !== 3) return;
    const [, mes, anio] = partes;
    if (!mes || !anio) return;

    const control = new AbortController();
    const desde = `${anio}-${String(mes).padStart(2, "0")}-01`;
    const traer = indice === "ICL" ? traerICL : traerIPC;

    traer(desde, control.signal)
      .then((porMes) => {
        if (!control.signal.aborted) {
          setEstado({ id, porMes, error: false });
        }
      })
      .catch((e) => {
        if (e.name !== "AbortError" && !control.signal.aborted) {
          console.error("useIndices falló:", { id, indice, desde, e });
          setEstado({ id, porMes: null, error: true });
        }
      });

    return () => control.abort();
  }, [id, fechaInicio, indice]);

  if (!id) return { porMes: null, error: false, cargando: false };

  const actual = estado.id === id ? estado : { porMes: null, error: false };

  return {
    porMes: actual.porMes,
    error: actual.error,
    cargando: estado.id !== id,
  };
}