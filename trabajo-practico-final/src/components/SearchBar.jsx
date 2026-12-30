import { Search, X } from "lucide-react";
import "./SearchBar.css";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Buscar…",
  label = "Buscar",
}) {
  return (
    <div className="search-bar">
      <label htmlFor="buscador-input" className="sr-only">
        {label}
      </label>

      <Search className="search-bar__icon" size={18} aria-hidden="true" />

      <input
        id="buscador-input"
        className="search-bar__input"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />

      {value && (
        <button
          type="button"
          className="search-bar__clear"
          onClick={() => onChange("")}
          aria-label="Limpiar búsqueda"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
