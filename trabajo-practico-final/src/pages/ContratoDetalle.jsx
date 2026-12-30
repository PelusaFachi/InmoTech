import { useParams } from "react-router-dom";
import CardGrid from "../components/CardGrid";
import ResumenContrato from "../components/ResumenContrato";
import DetalleMes from "../components/DetalleMes";
import useIndices from "../hooks/useIndices";
import useMorasAnuladas from "../hooks/useMorasAnuladas";
import { armarHistorial } from "../utils/calculos";
import { CONTRATOS_INICIALES } from "../data/contratos";
import BackLink from "../components/BackLink";

export default function ContratoDetalle() {
  const { id } = useParams();
  const contrato = CONTRATOS_INICIALES.find((c) => c.id === Number(id));

  const { porMes, error } = useIndices(contrato);
  const [morasAnuladas, cambiarMora] = useMorasAnuladas();

  if (!contrato) return <p>No se encontró el contrato.</p>;

  return (
    <section>
      <BackLink to="/contratos">Volver a Contratos</BackLink>
      <h1>Contrato #{contrato.id}</h1>

      <ResumenContrato contrato={contrato} />

      <h2>Historial de pagos</h2>
      {error && <p>No se pudieron traer los índices. Probá recargar la página.</p>}
      {!error && !porMes && <p>Cargando índices…</p>}
      {porMes && (
        <CardGrid
          items={armarHistorial(contrato, porMes)}
          getTitle={(item) => item.titulo}
          renderItem={(item) => {
            const clave = `${contrato.id}-${item.id}`;
            return (
              <DetalleMes
                contrato={contrato}
                item={item}
                moraAnulada={Boolean(morasAnuladas[clave])}
                onCambiarMora={() => cambiarMora(clave)}
              />
            );
          }}
        />
      )}
    </section>
  );
}