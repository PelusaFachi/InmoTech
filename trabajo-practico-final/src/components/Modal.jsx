import { useEffect, useRef } from "react";

export function Modal({ titulo, onCerrar, children }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);
  return (
    <dialog ref={ref} className="modal" onCancel={onCerrar}>
      <h2>{titulo}</h2>
      {children}
    </dialog>
  );
}

export function Formulario({ campos, inicial, onGuardar, onCerrar }) {
  const enviar = (e) => {
    e.preventDefault();
    const datos = new FormData(e.target);
    const registro = { ...inicial };
    campos.forEach(([n, , tipo]) => {
      const v = datos.get(n);
      if (tipo === "ids") registro[n] = datos.getAll(n).map(Number);
      else if (tipo === "date") registro[n] = v ? v.trim() : null;
      else if (tipo === "id") registro[n] = v ? Number(v) : null;
      else if (n === "tasa_municipal" || n === "anio_correspondiente") registro[n] = Number(v);
      else registro[n] = v;
    });
    onGuardar(registro);
  };

  return (
    <form onSubmit={enviar}>
      {campos.map(([n, etiqueta, tipo = "text", opciones, opcional]) => {
        const valor = inicial[n] ?? "";
        const actuales = [valor].flat().filter((v) => v !== "");
        const lista = opciones && [
          ...opciones,
          ...actuales.filter((v) => !opciones.some(([o]) => o === v)).map((v) => [v, `${v} (actual)`]),
        ];
        return (
          <label key={n}>
            {etiqueta}
            {lista ? (
              <select name={n} multiple={tipo === "ids"} required={!opcional}
                defaultValue={tipo === "ids" ? actuales : valor}>
                {tipo !== "ids" && <option value="">—</option>}
                {lista.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
              </select>
            ) : (
              <input
                name={n}
                type={tipo === "date" ? "text" : tipo}
                inputMode={tipo === "date" ? "numeric" : undefined}
                placeholder={tipo === "date" ? "DD/MM/AAAA" : undefined}
                maxLength={tipo === "date" ? 10 : undefined}
                required={!opcional}
                min={tipo === "number" ? 0 : undefined}
                step={tipo === "number" ? "any" : undefined}
                defaultValue={valor}
              />
            )}
          </label>
        );
      })}
      <div className="modal__botones">
        <button type="button" onClick={onCerrar}>Cancelar</button>
        <button type="submit">Guardar</button>
      </div>
    </form>
  );
}
