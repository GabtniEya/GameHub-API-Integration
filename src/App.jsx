import { useState } from "react";
import GameList from "./components/GameList.jsx";
import Navbar from "./components/Navbar.jsx";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="app-shell">
      <Navbar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <main className="page-content" id="home">
        <section className="gamebook-hero">
          <div className="gamebook-hero-copy">
            <p className="eyebrow"><span /> GAMEBOOK — GAME EXPLORER</p>
            <h1>Découvrez votre<br /><span>prochain jeu.</span></h1>
            <p className="hero-description">
              Explorez des jeux gratuits, trouvez votre prochaine aventure et consultez leurs détails.
            </p>
          </div>
          <div className="gamebook-hero-art" aria-hidden="true">
            <span>🎮</span>
            <i>✦</i>
          </div>
        </section>
        <GameList searchTerm={searchTerm} />
      </main>
      <footer className="footer">
        GAME<span>BOOK</span>
        <small> — Explorez, trouvez, jouez.</small>
      </footer>
    </div>
  );
}
