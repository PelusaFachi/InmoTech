import "./FilterBar.css";

export default function FilterBar({ filters = [] }) {
  if (filters.length === 0) return null;

  return (
    <div className="filter-bar" role="region" aria-label="Filtros de búsqueda">
      {filters.map((filtro) => (
        <label key={filtro.key} className="filter-bar__item">
          <span className="filter-bar__label">{filtro.label}</span>
          <select
            className="filter-bar__select"
            value={filtro.value}
            onChange={(e) => filtro.onChange(e.target.value)}
          >
            {filtro.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}