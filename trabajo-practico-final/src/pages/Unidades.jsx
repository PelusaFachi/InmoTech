import { useState } from "react";
import { Building2 } from "lucide-react";
import DatosUnidad from "../components/DatosUnidad";
import CardGrid from "../components/CardGrid";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import { useDatos } from "../data/store";
import useCrud from "../hooks/useCrud";
import { normalizarTexto } from "../utils/formato";

const opciones = (lista, campo, todos = "Todos") => [
  { value: "", label: todos },
  ...[...new Set(lista.map((x) => x[campo]).filter(Boolean))].map((v) => ({ value: v, label: v })),
];

export default function Unidades() {
  const { unidades } = useDatos();
  const crud = useCrud("unidades");
  const [busqueda, setBusqueda] = useState("");
  const [tipo, setTipo] = useState("");
  const [disponibilidad, setDisponibilidad] = useState("");
  const q = normalizarTexto(busqueda);

  const filtrados = unidades.filter((u) => {
    if (tipo && u.tipo !== tipo) return false;
    if (disponibilidad && u.disponibilidad !== disponibilidad) return false;

    return [u.tipo, u.direccion, u.edificio, u.piso, u.numero, u.disponibilidad]
      .some((campo) => normalizarTexto(campo ?? "").includes(q));
  });

  return (
    <section>
      <header>
        <div className="titulo-crud">
          <h1>Unidades <Building2 /></h1>
          {crud.boton}
        </div>
        <SearchBar value={busqueda} onChange={setBusqueda} placeholder="Buscar por dirección, tipo o disponibilidad…" label="Buscar" />
        <FilterBar
          filters={[
            { key: "tipo", label: "Tipo de unidad", value: tipo, onChange: setTipo, options: opciones(unidades, "tipo") },
            { key: "disponibilidad", label: "Disponibilidad", value: disponibilidad, onChange: setDisponibilidad, options: opciones(unidades, "disponibilidad", "Todas") },
          ]}
        />
      </header>

      {filtrados.length === 0 && <p>No hay resultados.</p>}
      <CardGrid
        items={filtrados}
        renderActions={crud.acciones}
        getLink={(unidad) => `/unidades/${unidad.id}`}
        renderItem={(unidad) => (
          <div className="unidad-card">
            <DatosUnidad unidad={unidad} />
            <p>Disponibilidad: {unidad.disponibilidad}</p>
          </div>
        )}
      />
      {crud.modales}
    </section>
  );
}