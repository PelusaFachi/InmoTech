import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useDatos, guardar, eliminar } from "../data/store";
import { Modal, Formulario } from "../components/Modal";
import { CAMPOS } from "./campos";
import { MESES } from "../utils/formato";
import { mesesImpagos } from "../utils/calculos";
import "../components/Crud.css";

const parsearFechaDMY = (texto) => {
  if (typeof texto !== "string") return null;
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(texto.trim());
  if (!match) return null;
  const dia = Number(match[1]);
  const mes = Number(match[2]);
  const anio = Number(match[3]);
  const fecha = new Date(anio, mes - 1, dia);
  if (fecha.getFullYear() !== anio || fecha.getMonth() !== mes - 1 || fecha.getDate() !== dia) {
    return null;
  }
  return anio * 10000 + mes * 100 + dia;
};

export default function useCrud(lista, contrato) {
  const datos = useDatos();
  const [edicion, setEdicion] = useState(null);
  const [borrado, setBorrado] = useState(null);

  const registroDe = (item) =>
    datos.crudo[lista].find((x) => x.id === (lista === "pagos" ? item.pago.id : item.id));

  const nuevoDesdeMes = (item) => {
    const [anio, mes] = item.id.split("-");
    return { contrato: contrato.id, anio_correspondiente: Number(anio), mes_correspondiente: mes,
      tasa_municipal: item.pago.tasa_municipal, estado: item.pago.estado };
  };

  const validar = (r) => {
    if (lista === "contratos") {
      const inicio = parsearFechaDMY(r.fecha_inicio);
      const fin = parsearFechaDMY(r.fecha_fin);
      if (!inicio || !fin) return "Usá fechas válidas en formato DD/MM/AAAA.";
      if (fin <= inicio) return "La fecha de fin debe ser posterior al inicio.";
      if (r.moneda === "ARS" && !(r.indice && r.actualizacion && r.punitorio))
        return "En pesos son obligatorios el índice, la actualización y el punitorio.";
    }
    if (lista !== "pagos") return null;
    if (!MESES.includes(r.mes_correspondiente)) return "Elegí un mes.";
    if (r.fecha_pago && !parsearFechaDMY(r.fecha_pago))
      return "La fecha de pago debe tener formato DD/MM/AAAA.";
    if (r.estado === "Pagado" && !(r.fecha_pago && r.nombre && r.metodo_pago))
      return "Para marcarlo pagado completá fecha, quién paga y método.";
    if (!["Pagado", "En revisión"].includes(r.estado) && r.fecha_pago) return "Si tiene fecha de pago, el estado es Pagado.";
    const repetido = datos.crudo.pagos.some((p) => p.id !== r.id && p.contrato === r.contrato &&
      p.mes_correspondiente === r.mes_correspondiente && p.anio_correspondiente === r.anio_correspondiente);
    return repetido ? "Ese mes ya tiene un pago cargado." : null;
  };

  const alGuardar = (registro) => {
    const error = validar(registro);
    if (error) return setEdicion((e) => ({ ...e, error }));
    const enDolares = lista === "contratos" && registro.moneda === "USD";
    guardar(lista, enDolares ? { ...registro, indice: "", actualizacion: "" } : registro);
    setEdicion(null);
  };

  const boton = (
    <button type="button" className="boton-nuevo"
      onClick={() => setEdicion({ inicial: contrato ? { contrato: contrato.id } : {} })}>
      <Plus size={18} /> Añadir nuevo
    </button>
  );

  const acciones = (item) => (
    <div className="acciones">
      <button type="button" aria-label="Modificar" title="Modificar"
        onClick={() => setEdicion({ inicial: registroDe(item) ?? nuevoDesdeMes(item) })}>
        <Pencil size={16} />
      </button>
      <button type="button" aria-label="Eliminar" title="Eliminar" disabled={!registroDe(item)}
        onClick={() => setBorrado(registroDe(item).id)}>
        <Trash2 size={16} />
      </button>
    </div>
  );

  const contratoABorrar = lista === "contratos" && datos.contratos.find((c) => c.id === borrado);
  const impagos = contratoABorrar ? mesesImpagos(contratoABorrar, datos.pagos) : [];

  const modales = (
    <>
      {edicion && (
        <Modal titulo={edicion.inicial.id ? "Modificar" : "Añadir nuevo"} onCerrar={() => setEdicion(null)}>
          {edicion.error && <p role="alert">{edicion.error}</p>}
          <Formulario campos={CAMPOS[lista](datos)} inicial={edicion.inicial}
            onGuardar={alGuardar} onCerrar={() => setEdicion(null)} />
        </Modal>
      )}
      {impagos.length > 0 && (
        <Modal titulo="No se puede eliminar" onCerrar={() => setBorrado(null)}>
          <p>Faltan {impagos.length} pagos: {impagos.slice(0, 6).join(", ")}{impagos.length > 6 && "…"}</p>
          <div className="modal__botones">
            <button type="button" onClick={() => setBorrado(null)}>Cerrar</button>
          </div>
        </Modal>
      )}
      {borrado !== null && impagos.length === 0 && (
        <Modal titulo="¿Seguro que querés eliminar?" onCerrar={() => setBorrado(null)}>
          {lista === "personas" && <p>También se eliminarán sus unidades. Los contratos conservan los datos.</p>}
          <div className="modal__botones">
            <button type="button" onClick={() => setBorrado(null)}>Cancelar</button>
            <button type="button" onClick={() => { eliminar(lista, borrado); setBorrado(null); }}>Confirmar</button>
          </div>
        </Modal>
      )}
    </>
  );

  return { boton, acciones, modales };
}