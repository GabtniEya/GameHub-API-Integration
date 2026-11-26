import { useEffect, useState } from "react";
import axios from "axios";
import Gamecard from "./Gamecard.jsx";

const GAMES_API_URL = "https://www.freetogame.com/api/games";

export default function GameList({ searchTerm }) {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [selectedGame, setSelectedGame] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGames() {
      setLoading(true);
      setError("");

      try {
        const response = await axios.get(GAMES_API_URL, {
          signal: controller.signal,
        });

        if (!Array.isArray(response.data)) {
          throw new Error("L’API n’a pas renvoyé une liste de jeux.");
        }

        setGames(response.data);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          console.error("Impossible de récupérer les jeux :", requestError);
          setError("Les jeux n’ont pas pu être récupérés.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchGames();
    return () => controller.abort();
  }, [retryCount]);

  const normalizedSearch = searchTerm.trim().toLocaleLowerCase();
  const filteredGames = games.filter((game) =>
    game.title.toLocaleLowerCase().includes(normalizedSearch),
  );

  return (
    <section className="game-api-section" aria-labelledby="games-title" id="games">
      <div className="section-heading">
        <div>
          <p className="eyebrow section-eyebrow">CATALOGUE</p>
          <h2 id="games-title">
            Explorer les jeux <span className="heading-count">{games.length}</span>
          </h2>
        </div>
        <span className="games-total">
          {games.length} {games.length === 1 ? "jeu récupéré" : "jeux récupérés"}
        </span>
      </div>
      <p className="games-description">
        Catalogue de jeux gratuits chargé depuis l’API FreeToGame.
      </p>

      {loading ? (
        <p className="games-message" role="status">Chargement des jeux...</p>
      ) : error ? (
        <div className="games-error" role="alert">
          <p>{error}</p>
          <button
            className="button button-outline"
            type="button"
            onClick={() => setRetryCount((count) => count + 1)}
          >
            Réessayer
          </button>
        </div>
      ) : filteredGames.length === 0 ? (
        <p className="games-message">Aucun jeu ne correspond à cette recherche.</p>
      ) : (
        <div className="games-grid">
          {filteredGames.map((game) => (
            <Gamecard key={game.id} game={game} onShowDetails={setSelectedGame} />
          ))}
        </div>
      )}

      {selectedGame && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedGame(null);
          }}
        >
          <section
            className="modal game-details-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="game-details-title"
          >
            <div className="modal-heading">
              <div>
                <p className="eyebrow section-eyebrow">FICHE DU JEU</p>
                <h2 id="game-details-title">{selectedGame.title}</h2>
              </div>
              <button
                className="close-button"
                type="button"
                onClick={() => setSelectedGame(null)}
                aria-label="Fermer les détails"
              >
                ×
              </button>
            </div>
            {selectedGame.thumbnail && (
              <img
                className="game-details-image"
                src={selectedGame.thumbnail}
                alt={`Image de ${selectedGame.title}`}
              />
            )}
            <p className="game-details-description">
              {selectedGame.short_description || "Aucune description disponible."}
            </p>
            <dl className="game-details-list">
              <div><dt>Genre</dt><dd>{selectedGame.genre || "Non renseigné"}</dd></div>
              <div><dt>Date de sortie</dt><dd>{selectedGame.release_date || "Non renseignée"}</dd></div>
              <div><dt>Plateforme</dt><dd>{selectedGame.platform || "Non renseignée"}</dd></div>
              <div><dt>Éditeur</dt><dd>{selectedGame.publisher || "Non renseigné"}</dd></div>
              <div><dt>Développeur</dt><dd>{selectedGame.developer || "Non renseigné"}</dd></div>
            </dl>
            {selectedGame.game_url && (
              <a
                className="button button-primary game-details-link"
                href={selectedGame.game_url}
                target="_blank"
                rel="noreferrer"
              >
                Découvrir le jeu <span aria-hidden="true">↗</span>
              </a>
            )}
          </section>
        </div>
      )}
    </section>
  );
}
