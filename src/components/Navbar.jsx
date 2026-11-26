import SearchBar from "./SearchBar.jsx";

export default function Navbar({ searchTerm, onSearchChange }) {
  return (
    <header className="topbar gamebook-topbar">
      <a className="brand" href="#home" aria-label="GameBook accueil">
        <span className="brand-mark" aria-hidden="true">G</span>
        <span>GAME<span className="brand-light">BOOK</span></span>
      </a>
      <SearchBar searchTerm={searchTerm} onSearchChange={onSearchChange} />
      <nav className="gamebook-nav" aria-label="Navigation principale">
        <a href="#games">Explorer les jeux</a>
      </nav>
    </header>
  );
}
