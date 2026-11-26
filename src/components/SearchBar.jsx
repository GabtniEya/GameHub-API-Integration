export default function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <label className="search-box gamebook-search">
      <span aria-hidden="true">⌕</span>
      <input
        type="search"
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Rechercher un jeu..."
        aria-label="Rechercher un jeu par nom"
      />
    </label>
  );
}
