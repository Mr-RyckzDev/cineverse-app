
import "./style.css";

export default function MovieCard({
  movie,
  onSave,
  onLike,
}) {
  return (
    <div className="movie-card">
      <img
        src={movie.poster}
        alt={movie.title}
      />

      <div className="movie-info">

        <h3>
          {movie.title}
        </h3>

        <p>
          {movie.overview
            ?.slice(0, 120)}
          ...
        </p>

        <div className="movie-actions">

          <button
            onClick={() =>
              onSave?.(
                movie.movieId
              )
            }
          >
            📌 Salvar
          </button>

          <button
            className="favorite-btn"
            onClick={() =>
              onLike?.(
                movie.movieId
              )
            }
          >
            ❤️
          </button>

        </div>

      </div>
    </div>
  );
}