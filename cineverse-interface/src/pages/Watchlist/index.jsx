import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar";

import {
  getUserWatchlist,
  markAsWatched,
  likeMovie,
  deleteMovie,
} from "../../services/watchlist.service";

import { useAuth } from "../../context/AuthContext";

import "./style.css";

export default function Watchlist() {
  const { user } = useAuth();

  const [movies, setMovies] = useState([]);

  const loadMovies = async () => {
    try {
      const data = await getUserWatchlist(user.id);

      const filtered = data.filter((movie) => !movie.watched);

      setMovies(filtered);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadMovies();
  }, []);

  const handleWatched = async (id) => {
    try {
      await markAsWatched(id);
      loadMovies();
    } catch (error) {
      console.log(error);
    }
  };

  const handleLike = async (id) => {
    try {
      await likeMovie(id);
      loadMovies();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteMovie(id);
      loadMovies();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="watchlist">
      <h1>Minha Watchlist</h1>

      {movies.length === 0 ? (
        <div className="empty-watchlist">
          <div className="empty-icon">🎬</div>

          <h2>Nenhum filme salvo ainda</h2>

          <p>
            Sua watchlist está vazia. Adicione filmes para assistir depois e
            organizar suas recomendações.
          </p>

          <span>Explore a home e descubra novos filmes 🔥</span>
        </div>
      ) : (
        movies.map((movie) => (
          <div className="watchlist-card" key={movie.id}>
            <img src={movie.poster} alt={movie.title} />

            <div className="watchlist-info">
              <h3>{movie.title}</h3>

              <div className="actions">
                <button onClick={() => handleWatched(movie.id)}>
                  🎬 Assistido
                </button>

                <button onClick={() => handleLike(movie.id)}>
                  ❤️ Favoritar
                </button>

                <button onClick={() => handleDelete(movie.id)}>
                  🗑 Remover
                </button>
              </div>
            </div>
          </div>
        ))
      )}

      <Navbar />
    </div>
  );
}