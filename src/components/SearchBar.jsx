export default function SearchBar({
  text,
  setText,
  cat,
  setCat,
  onSearch,
  onFav,
}) {
  return (
    <header className="searchBar">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Nombre"
        onKeyUp={(e) => e.key === "Enter" && onSearch()}
      />

      <button onClick={onSearch}>Buscar</button>

      <select value={cat} onChange={(e) => setCat(e.target.value)}>
        <option value="cualquiera">Cualquiera</option>
        <option value="pelicula">Pelicula</option>
        <option value="serie">Serie</option>
      </select>

      <button onClick={onFav}>Ver Favoritos</button>
    </header>
  );
}
