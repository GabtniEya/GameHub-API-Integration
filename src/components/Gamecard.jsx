function formatReleaseDate(releaseDate) {
  if (!releaseDate) return "Date inconnue";

  const date = new Date(`${releaseDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return releaseDate;

  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function Gamecard({ game, onShowDetails }) {
  return (
    <article className="game-card api-game-card">
      <div className="game-image-wrap">
        <img
          className="game-image"
          src={game.thumbnail}
          alt={`Image de ${game.title}`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
        <div className="image-placeholder" aria-hidden="true">🎮</div>
        <span className="genre-pill">{game.genre || "Genre inconnu"}</span>
      </div>
      <div className="game-card-content">
        <h3 className="api-game-title">{game.title}</h3>
        <p className="game-platform">
          <span className="platform-icon" aria-hidden="true">▣</span>
          {game.platform || "Plateforme inconnue"}
        </p>
        <p className="game-release-date">
          <span aria-hidden="true">◷</span> {formatReleaseDate(game.release_date)}
        </p>
        <button
          className="button button-outline game-details-button"
          type="button"
          onClick={() => onShowDetails(game)}
          aria-label={`Voir les détails de ${game.title}`}
        >
          Voir les détails <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}
