import { useEffect, useState } from "react";
import { traerIPC, traerICL } from "../services/indices";
import { MESES } from "../utils/formato";
import "./ResumenAnual.css";

const ANIO_ACTUAL = new Date().getFullYear();
const ANIOS = Array.from({ length: ANIO_ACTUAL - 2020 }, (_, i) => ANIO_ACTUAL - i);
const clave = (anio, mes) => new Date(Date.UTC(anio, mes, 1)).toISOString().slice(0, 7);

function TablaIndice({ titulo, detalle, traer, desde, claveDe }) {
  const [anio, setAnio] = useState(ANIO_ACTUAL);
  const [estado, setEstado] = useState({});

  useEffect(() => {
    const control = new AbortController();
    traer(desde(anio), control.signal)
      .then((porMes) => setEstado({ anio, porMes }))
      .catch((e) => {
        if (e.name !== "AbortError") setEstado({ anio, error: true });
      });
    return () => control.abort();
  }, [anio, traer, desde]);

  const { porMes, error } = estado.anio === anio ? estado : {};

  return (
    <article className="resumen__bloque">
      <header>
        <h3>{titulo}</h3>
        <label>
          Año{" "}
          <select value={anio} onChange={(e) => setAnio(Number(e.target.value))}>
            {ANIOS.map((a) => <option key={a}>{a}</option>)}
          </select>
        </label>
      </header>
      <p>{detalle}</p>
      {error && <p role="alert">No se pudieron traer los datos.</p>}
      <table className="resumen__tabla">
        <thead>
          <tr><th>Mes</th><th>Variación mensual</th></tr>
        </thead>
        <tbody>
          {MESES.map((nombre, i) => {
            const valor = porMes?.[claveDe(anio, i)];
            return (
              <tr key={nombre}>
                <td>{nombre}</td>
                <td>
                  {!porMes && !error ? "…" : valor === undefined ? "—" : `${valor.toFixed(2)}%`}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </article>
  );
}

const desdeIPC = (anio) => `${anio - 1}-12-01`;
const claveIPC = (anio, mes) => clave(anio, mes);
const desdeICL = (anio) => `${anio}-01-01`;
const claveICL = (anio, mes) => clave(anio, mes + 1);

export default function ResumenAnual() {
  return (
    <section>
      <h2>Resumen anual</h2>
      <div className="resumen">
        <TablaIndice titulo="ICL" detalle="Cierre de mes contra cierre del mes anterior (BCRA)."
          traer={traerICL} desde={desdeICL} claveDe={claveICL} />
        <TablaIndice titulo="IPC" detalle="Inflación mensual nacional (INDEC)."
          traer={traerIPC} desde={desdeIPC} claveDe={claveIPC} />
      </div>
    </section>
  );
}