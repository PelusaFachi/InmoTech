import { useState } from "react";
import { User } from "lucide-react";
import CardGrid from "../components/CardGrid";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import { useDatos } from "../data/store";
import useCrud from "../hooks/useCrud";
import { normalizarTexto } from "../utils/formato";

const ROLES = { propietari: "Propietarios", inquilin: "Inquilinos", emplead: "Empleados", garante: "Garantes" };
const grupo = (p) =>
  Object.entries(ROLES).find(([raiz]) => normalizarTexto(p.rol ?? "").startsWith(raiz))?.[1];

export default function Personas() {
  const { personas } = useDatos();
  const crud = useCrud("personas");
  const [busqueda, setBusqueda] = useState("");
  const [rol, setRol] = useState("");
  const q = normalizarTexto(busqueda);

  const opcionesRol = [
    { value: "", label: "Todos" },
    ...Object.values(ROLES)
      .filter((r) => personas.some((p) => grupo(p) === r))
      .map((r) => ({ value: r, label: r })),
  ];

  const filtrados = personas.filter((p) => {
    if (rol && grupo(p) !== rol) return false;
    return [p.nombre, p.apellido, p.telefono, p.mail]
      .some((campo) => normalizarTexto(campo ?? "").includes(q));
  });

  return (
    <section className="personas-page">
      <header className="personas-header">
        <div className="titulo-crud">
          <h1>Personas <User /></h1>
          {crud.boton}
        </div>
        <SearchBar value={busqueda} onChange={setBusqueda} placeholder="Buscar por nombre, apellido, teléfono o mail…" label="Buscar" />
        <FilterBar
          filters={[
            { key: "rol", label: "Rol", value: rol, onChange: setRol, options: opcionesRol },
          ]}
        />
      </header>

      {filtrados.length === 0 && <p>No hay resultados.</p>}
      <CardGrid
        items={filtrados}
        renderActions={crud.acciones}
        getLink={(persona) => `/personas/${persona.id}`}
        renderItem={(persona) => (
          <div className="persona-card">
            <h3 className="persona-card__nombre">
              {persona.nombre} {persona.apellido}
            </h3>
            <p>{persona.telefono}</p>
            <p className="persona-card__mail">{persona.mail}</p>
          </div>
        )}
      />
      {crud.modales}
    </section>
  );
}