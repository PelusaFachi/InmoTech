import { useMemo, useState } from "react";
import CardGrid from "../components/CardGrid";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import { User } from "lucide-react";
import { PERSONAS_INICIALES } from "../data/personas";
import { normalizarTexto } from "../utils/formato";

const ROLES_PLURAL = {
  propietario: "Propietarios",
  propietaria: "Propietarios",
  propietarios: "Propietarios",
  propietarias: "Propietarios",
  inquilino: "Inquilinos",
  inquilina: "Inquilinos",
  inquilinos: "Inquilinos",
  inquilinas: "Inquilinos",
  empleado: "Empleados",
  empleada: "Empleados",
  empleados: "Empleados",
  empleadas: "Empleados",
  garante: "Garantes",
  garantes: "Garantes",
};

function extraerRolesPersona(persona) {
  const crudos = [
    persona.rol,
    persona.tipo,
    ...(Array.isArray(persona.roles) ? persona.roles : []),
  ].filter(Boolean);

  return [
    ...new Set(
      crudos
        .map((valor) => ROLES_PLURAL[normalizarTexto(valor)] ?? null)
        .filter(Boolean)
    ),
  ];
}

export default function Personas() {
  const [busqueda, setBusqueda] = useState("");
  const [rolFiltro, setRolFiltro] = useState("");

  const opcionesRol = useMemo(() => {
    const ordenBase = ["Propietarios", "Inquilinos", "Empleados", "Garantes"];
    const detectados = new Set(
      PERSONAS_INICIALES.flatMap((persona) => extraerRolesPersona(persona))
    );

    const valores = [
      ...ordenBase.filter((rol) => detectados.has(rol)),
      ...[...detectados].filter((rol) => !ordenBase.includes(rol)),
    ];

    return [
      { value: "", label: "Todos" },
      ...valores.map((rol) => ({ value: rol, label: rol })),
    ];
  }, []);

  const q = normalizarTexto(busqueda);

  const personasFiltradas = PERSONAS_INICIALES.filter((persona) => {
    if (rolFiltro) {
      const rolesPersona = extraerRolesPersona(persona);
      if (!rolesPersona.includes(rolFiltro)) return false;
    }

    if (!q) return true;

    return [
      persona.nombre,
      persona.apellido,
      persona.telefono,
      persona.mail,
    ].some((campo) => normalizarTexto(campo).includes(q));
  });

  return (
    <section className="personas-page">
      <header className="personas-header">
        <h1>Personas <User></User></h1>
        <SearchBar
          value={busqueda}
          onChange={setBusqueda}
          placeholder="Buscar por nombre, apellido, teléfono o mail…"
          label="Buscar personas"
        />
        {opcionesRol.length > 1 && (
          <FilterBar
            filters={[
              {
                key: "rol",
                label: "Rol",
                value: rolFiltro,
                onChange: setRolFiltro,
                options: opcionesRol,
              },
            ]}
          />
        )}
      </header>

      {personasFiltradas.length === 0 ? (
        <p>No hay personas que coincidan con la búsqueda.</p>
      ) : (
        <CardGrid
          items={personasFiltradas}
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
      )}
    </section>
  );
}