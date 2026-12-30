import { useParams } from "react-router-dom";
import CardGrid from "../components/CardGrid";
import ResumenContrato from "../components/ResumenContrato";
import DetalleMes from "../components/DetalleMes";
import BackLink from "../components/BackLink";
import useIndices from "../hooks/useIndices";
import useMorasAnuladas from "../hooks/useMorasAnuladas";
import useCrud from "../hooks/useCrud";
import { useDatos } from "../data/store";
import { armarHistorial } from "../utils/calculos";

export default function ContratoDetalle() {
  const { id } = useParams();
  const { contratos, pagos } = useDatos();
  const contrato = contratos.find((c) => c.id === Number(id));

  const indices = useIndices(contrato);
  const enDolares = contrato?.moneda === "USD";
  const porMes = enDolares ? {} : indices.porMes;
  const error = !enDolares && indices.error;
  const [morasAnuladas, cambiarMora] = useMorasAnuladas();
  const crud = useCrud("pagos", contrato);

  if (!contrato) return <p>No se encontró el contrato.</p>;

  return (
    <section>
      <BackLink to="/contratos">Volver a Contratos</BackLink>
      <h1>Contrato #{contrato.id}</h1>

      <ResumenContrato contrato={contrato} />

      <div className="titulo-crud">
        <h2 style={{ gridColumn: 2 }}>Historial de pagos</h2>
        {crud.boton}
      </div>
      {error && <p>No se pudieron traer los índices. Probá recargar la página.</p>}
      {!error && !porMes && <p>Cargando índices…</p>}
      {porMes && (
        <CardGrid
          items={armarHistorial(contrato, porMes, pagos)}
          getTitle={(item) => item.titulo}
          renderActions={crud.acciones}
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
      {crud.modales}
    </section>
  );
}