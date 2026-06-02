import { useState, useEffect } from "react";

import Navbar from "../../components/Navbar";
import SearchBar from "../../components/SearchBar";
import MovieCard from "../../components/MovieCard";

import {
  searchMovie,
  addToWatchlist,
  getTrendingMovies,
} from "../../services/watchlist.service";

import { useAuth } from "../../context/AuthContext";

import "./style.css";

export default function Home() {
  const { user } = useAuth();

  const [movieName, setMovieName] = useState("");
  const [movies, setMovies] = useState([]);
  const [trending, setTrending] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    loadTrending();

    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  const loadTrending = async () => {
    try {
      const result = await getTrendingMovies();
      setTrending(result);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearch = async () => {
    try {
      const result = await searchMovie(movieName);
      setMovies(result);
    } catch (error) {
      alert(error.response?.data?.api || "Erro ao buscar filme");
    }
  };

  const handleSave = async (movieId) => {
    try {
      await addToWatchlist(user.id, movieId);
      alert("Filme salvo com sucesso!");
    } catch (error) {
      alert(error.response?.data?.api || "Erro ao salvar");
    }
  };

  const handleLike = async (movieId) => {
    try {
      await addToWatchlist(user.id, movieId);
      alert("Adicionado à watchlist!");
    } catch (error) {
      alert(error.response?.data?.api || "Erro ao curtir");
    }
  };

  const openMovie = (movie) => {
    setSelectedMovie(movie);
  };

  const closeMovie = () => {
    setSelectedMovie(null);
  };

  return (
    <div className="home">

      {/* 🎬 INTRO BRANDING */}
      {showIntro && (
        <div className="intro">
          <h1 className="logo-brand">CineVerse</h1>
        </div>
      )}

      {/* HEADER */}
      <div className="header-brand">
        <span className="brand-glow">CineVerse</span>
      </div>

      {/* MOVIE VIEW */}
      {selectedMovie ? (
        <div className="movie-view">
          <button className="back-btn" onClick={closeMovie}>
            ← Voltar
          </button>

          <div className="movie-view-content">
            <img
              src={selectedMovie.poster}
              className="movie-view-poster"
              alt={selectedMovie.title}
            />

            <div className="movie-view-info">
              <h1>{selectedMovie.title}</h1>

              <p>
                {selectedMovie.description ||
                  "Sem descrição disponível."}
              </p>

              <div className="movie-view-actions">
                <button onClick={() => handleSave(selectedMovie.movieId)}>
                  📌 Watchlist
                </button>

                <button onClick={() => handleLike(selectedMovie.movieId)}>
                  ❤️ Curtir
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* SEARCH */}
          <SearchBar
            value={movieName}
            onChange={(e) => setMovieName(e.target.value)}
            onSearch={handleSearch}
          />

          {/* SEARCH RESULTS */}
          {movies.length > 0 && (
            <>
              <h2 className="section-title">Resultado da Pesquisa</h2>

              <div className="movies-grid">
                {movies.map((movie) => (
                  <div
                    key={movie.movieId}
                    onClick={() => openMovie(movie)}
                  >
                    <MovieCard
                      movie={movie}
                      onSave={handleSave}
                      onLike={handleLike}
                    />
                  </div>
                ))}
              </div>
            </>
          )}

          {/* TRENDING */}
          <h2 className="section-title">🔥 Em Alta Hoje</h2>

          <div className="trending-grid">
            {trending.slice(0, 10).map((movie) => (
              <div
                key={movie.movieId}
                className="trending-card"
                onClick={() => openMovie(movie)}
              >
                <img src={movie.poster} alt={movie.title} />
                <h3>{movie.title}</h3>
              </div>
            ))}
          </div>

          <Navbar />
        </>
      )}
    </div>
  );
}