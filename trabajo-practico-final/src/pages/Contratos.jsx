import { useMemo, useState } from "react";
import { FileText } from "lucide-react";
import CardGrid from "../components/CardGrid";
import DatosUnidad from "../components/DatosUnidad";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import { CONTRATOS_INICIALES } from "../data/contratos";
import { nombreCompleto, normalizarTexto } from "../utils/formato";

export default function Contratos() {
  const [busqueda, setBusqueda] = useState("");
  const [estadoFiltro, setEstadoFiltro] = useState("");
  const [indiceFiltro, setIndiceFiltro] = useState("");
  const [actualizacionFiltro, setActualizacionFiltro] = useState("");

  const opcionesEstado = useMemo(() => {
    const valores = [
      ...new Set(CONTRATOS_INICIALES.map((c) => c.estado).filter(Boolean)),
    ];
    return [
      { value: "", label: "Todos" },
      ...valores.map((v) => ({ value: v, label: v })),
    ];
  }, []);

  const opcionesIndice = useMemo(() => {
    const valores = [
      ...new Set(CONTRATOS_INICIALES.map((c) => c.indice).filter(Boolean)),
    ];
    return [
      { value: "", label: "Todos" },
      ...valores.map((v) => ({ value: v, label: v })),
    ];
  }, []);

  const opcionesActualizacion = useMemo(() => {
    const valores = [
      ...new Set(CONTRATOS_INICIALES.map((c) => c.actualizacion).filter(Boolean)),
    ];
    return [
      { value: "", label: "Todas" },
      ...valores.map((v) => ({ value: v, label: v })),
    ];
  }, []);

  const q = normalizarTexto(busqueda);

  const contratosFiltrados = CONTRATOS_INICIALES.filter((contrato) => {
    if (estadoFiltro && contrato.estado !== estadoFiltro) return false;
    if (indiceFiltro && contrato.indice !== indiceFiltro) return false;
    if (actualizacionFiltro && contrato.actualizacion !== actualizacionFiltro) {
      return false;
    }

    if (!q) return true;

    const inquilino = contrato.inquilino ? nombreCompleto(contrato.inquilino) : "";
    const unidadesTexto = (contrato.unidades ?? [])
      .map((unidad) =>
        [unidad.tipo, unidad.direccion, unidad.edificio, unidad.piso, unidad.numero]
          .filter(Boolean)
          .join(" ")
      )
      .join(" ");

    return [
      contrato.id,
      contrato.estado,
      contrato.indice,
      contrato.actualizacion,
      inquilino,
      unidadesTexto,
    ].some((campo) => normalizarTexto(campo).includes(q));
  });

  return (
    <section>
      <header>
        <h1>Contratos <FileText /></h1>
        <SearchBar
          value={busqueda}
          onChange={setBusqueda}
          placeholder="Buscar por inquilino, unidad o estado…"
          label="Buscar contratos"
        />
        <FilterBar
          filters={[
            {
              key: "estado",
              label: "Estado",
              value: estadoFiltro,
              onChange: setEstadoFiltro,
              options: opcionesEstado,
            },
            {
              key: "indice",
              label: "Índice",
              value: indiceFiltro,
              onChange: setIndiceFiltro,
              options: opcionesIndice,
            },
            {
              key: "actualizacion",
              label: "Actualización",
              value: actualizacionFiltro,
              onChange: setActualizacionFiltro,
              options: opcionesActualizacion,
            },
          ]}
        />
      </header>

      <CardGrid
        items={contratosFiltrados}
        getLink={(contrato) => `/contratos/${contrato.id}`}
        renderItem={(contrato) => (
          <div className="contrato-card">
            <h3>{nombreCompleto(contrato.inquilino)}</h3>
            {contrato.unidades.map((unidad) => (
              <DatosUnidad key={unidad.id} unidad={unidad} />
            ))}
            <p>Estado: {contrato.estado}</p>
          </div>
        )}
      />
    </section>
  );
}
