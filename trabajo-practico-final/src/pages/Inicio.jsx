import CardGrid from "../components/CardGrid";
import { House } from "lucide-react";
import { PERSONAS_INICIALES } from "../data/personas";
import { UNIDADES_INICIALES } from "../data/unidades";
import { CONTRATOS_INICIALES } from "../data/contratos";

const INDICADORES = [
  { id: "unidades", titulo: "Unidades totales", valor: UNIDADES_INICIALES.length },
  { id: "contratos", titulo: "Contratos vigentes", valor: CONTRATOS_INICIALES.filter((c) => c.estado === "Vigente").length },
  { id: "personas", titulo: "Personas registradas", valor: PERSONAS_INICIALES.length },
];

export default function Inicio() {
  return (
    <section>
      <header>
        <h1>Inicio <House></House></h1>
        <p>Resumen general de unidades, personas y contratos activos.</p>
      </header>

      <section aria-label="Indicadores principales">
        <CardGrid
          items={INDICADORES}
          getTitle={(indicador) => indicador.titulo}
          renderItem={(indicador) => <p>{indicador.valor}</p>}
        />
      </section>
    </section>
  );
}
