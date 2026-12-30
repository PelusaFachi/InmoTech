import { useEffect, useState } from "react";

// guarda en el navegador qué moras se anularon
export default function useMorasAnuladas() {
  const [anuladas, setAnuladas] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("morasAnuladas")) ?? {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("morasAnuladas", JSON.stringify(anuladas));
  }, [anuladas]);

  const cambiar = (clave) => setAnuladas((a) => ({ ...a, [clave]: !a[clave] }));
  return [anuladas, cambiar];
}