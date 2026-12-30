import { useMemo, useState } from "react";
import { Building2 } from "lucide-react";
import CardGrid from "../components/CardGrid";
import DatosUnidad from "../components/DatosUnidad";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import { UNIDADES_INICIALES } from "../data/unidades";
import { normalizarTexto } from "../utils/formato";

export default function Unidades() {
  const [busqueda, setBusqueda] = useState("");
  const [tipoFiltro, setTipoFiltro] = useState("");
  const [disponibilidadFiltro, setDisponibilidadFiltro] = useState("");

  const opcionesTipo = useMemo(() => {
    const valores = [
      ...new Set(
        UNIDADES_INICIALES.flatMap((u) =>
          [u.tipo, ...(u.unidades ?? []).map((x) => x.tipo)].filter(Boolean)
        )
      ),
    ];
    return [
      { value: "", label: "Todos" },
      ...valores.map((v) => ({ value: v, label: v })),
    ];
  }, []);

  const opcionesDisponibilidad = useMemo(() => {
    const valores = [
      ...new Set(UNIDADES_INICIALES.map((u) => u.disponibilidad).filter(Boolean)),
    ];
    return [
      { value: "", label: "Todas" },
      ...valores.map((v) => ({ value: v, label: v })),
    ];
  }, []);

  const q = normalizarTexto(busqueda);

  const unidadesFiltradas = UNIDADES_INICIALES.filter((unidad) => {
    if (disponibilidadFiltro && unidad.disponibilidad !== disponibilidadFiltro) {
      return false;
    }

    if (tipoFiltro) {
      const coincideTipo =
        unidad.tipo === tipoFiltro ||
        (unidad.unidades ?? []).some((x) => x.tipo === tipoFiltro);
      if (!coincideTipo) return false;
    }

    if (!q) return true;

    return [
      unidad.tipo,
      unidad.direccion,
      unidad.edificio,
      unidad.piso,
      unidad.numero,
      unidad.disponibilidad,
    ].some((campo) => normalizarTexto(campo).includes(q));
  });

  return (
    <section>
      <header>
        <h1>Unidades <Building2 /></h1>
        <SearchBar
          value={busqueda}
          onChange={setBusqueda}
          placeholder="Buscar por dirección, tipo o disponibilidad…"
          label="Buscar unidades"
        />
        <FilterBar
          filters={[
            {
              key: "tipo",
              label: "Tipo de unidad",
              value: tipoFiltro,
              onChange: setTipoFiltro,
              options: opcionesTipo,
            },
            {
              key: "disponibilidad",
              label: "Disponibilidad",
              value: disponibilidadFiltro,
              onChange: setDisponibilidadFiltro,
              options: opcionesDisponibilidad,
            },
          ]}
        />
      </header>

      <CardGrid
        items={unidadesFiltradas}
        getLink={(unidad) => `/unidades/${unidad.id}`}
        renderItem={(unidad) => (
          <div className="unidad-card">
            <DatosUnidad unidad={unidad} />
            <p>Disponibilidad: {unidad.disponibilidad}</p>
          </div>
        )}
      />
    </section>
  );
}