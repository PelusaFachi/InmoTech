import { Building2, FileText, Users } from "lucide-react";
import Indicador from "../components/Indicador";
import ResumenAnual from "../components/ResumenAnual";
import { useDatos } from "../data/store";

export default function Inicio() {
  const { unidades, contratos, personas } = useDatos();
  const vigentes = contratos.filter((c) => c.estado === "Vigente").length;

  return (
    <section>
      <header>
        <h1>Panel de Gestión</h1>
        <p>Resumen general de unidades, personas y contratos activos.</p>
      </header>

      <section className="indicadores" aria-label="Indicadores principales">
        <Indicador to="/unidades" titulo="Unidades totales" valor={unidades.length} Icono={Building2} />
        <Indicador to="/contratos" titulo="Contratos vigentes" valor={vigentes} Icono={FileText} />
        <Indicador to="/personas" titulo="Personas registradas" valor={personas.length} Icono={Users} />
      </section>

      <ResumenAnual />
    </section>
  );
}