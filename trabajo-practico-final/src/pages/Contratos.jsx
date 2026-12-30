import { useState } from "react";
import { FileText } from "lucide-react";
import DatosUnidad from "../components/DatosUnidad";
import DatosContrato from "../components/DatosContrato";
import CardGrid from "../components/CardGrid";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import { useDatos } from "../data/store";
import useCrud from "../hooks/useCrud";
import { nombreCompleto, normalizarTexto } from "../utils/formato";

const opciones = (lista, campo, todos = "Todos") => [
  { value: "", label: todos },
  ...[...new Set(lista.map((x) => x[campo]).filter(Boolean))].map((v) => ({ value: v, label: v })),
];

export default function Contratos() {
  const { contratos } = useDatos();
  const crud = useCrud("contratos");
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState("");
  const [indice, setIndice] = useState("");
  const [actualizacion, setActualizacion] = useState("");
  const q = normalizarTexto(busqueda);

  const filtrados = contratos.filter((c) => {
    if (estado && c.estado !== estado) return false;
    if (indice && c.indice !== indice) return false;
    if (actualizacion && c.actualizacion !== actualizacion) return false;

    const unidades = c.unidades.flatMap((u) => [u.tipo, u.direccion, u.edificio, u.piso, u.numero]);
    const inquilino = c.inquilino ? nombreCompleto(c.inquilino) : "";
    return [c.id, c.estado, c.indice, c.actualizacion, inquilino, unidades.join(" ")]
      .some((campo) => normalizarTexto(campo).includes(q));
  });

  return (
    <section>
      <header>
        <div className="titulo-crud">
          <h1>Contratos <FileText /></h1>
          {crud.boton}
        </div>
        <SearchBar value={busqueda} onChange={setBusqueda} placeholder="Buscar por inquilino, unidad o estado…" label="Buscar" />
        <FilterBar
          filters={[
            { key: "estado", label: "Estado", value: estado, onChange: setEstado, options: opciones(contratos, "estado") },
            { key: "indice", label: "Índice", value: indice, onChange: setIndice, options: opciones(contratos, "indice") },
            { key: "actualizacion", label: "Actualización", value: actualizacion, onChange: setActualizacion, options: opciones(contratos, "actualizacion", "Todas") },
          ]}
        />
      </header>

      {filtrados.length === 0 && <p>No hay resultados.</p>}
      <CardGrid
        items={filtrados}
        renderActions={crud.acciones}
        getLink={(contrato) => `/contratos/${contrato.id}`}
        renderItem={(contrato) => (
          <div className="contrato-card">
            <h3>Contrato #{contrato.id}</h3>
            <DatosContrato contrato={contrato} />
            <hr className="separador" />
            {contrato.unidades.map((unidad) => (
              <DatosUnidad key={unidad.id} unidad={unidad} />
            ))}
          </div>
        )}
      />
      {crud.modales}
    </section>
  );
}
