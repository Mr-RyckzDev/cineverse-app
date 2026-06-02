import "./style.css";

export default function SearchBar({
  value,
  onChange,
  onSearch,
}) {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Pesquisar filme..."
        value={value}
        onChange={onChange}
      />

      <button onClick={onSearch}>
        Buscar
      </button>
    </div>
  );
}