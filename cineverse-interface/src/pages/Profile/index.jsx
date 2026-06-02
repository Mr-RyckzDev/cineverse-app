import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar";

import { useAuth } from "../../context/AuthContext";
import { getProfile } from "../../services/profile.service";
import { Link, useNavigate } from "react-router-dom";

import "./style.css";

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getProfile(user.id);
        setProfile(data);
      } catch (error) {
        console.log(error);
      }
    };

    loadProfile();
  }, []);

  if (!profile) {
    return (
      <div className="profile">
        <h2>Carregando...</h2>
      </div>
    );
  }

  return (
    <div className="profile">

      <div className="profile-header">
        <div className="avatar">
          {profile.profilePicture ? (
            <img src={profile.profilePicture} alt={profile.name} />
          ) : (
            profile.name?.charAt(0).toUpperCase()
          )}
        </div>

        <h2>{profile.name}</h2>

        <p className="bio">
          {profile.bio || "Sem biografia"}
        </p>

        <Link to="/profile/edit" className="edit-btn">
          Editar Perfil
        </Link>
      </div>

     <div className="quick-actions">
  <button onClick={() => navigate("/watchlist")}>
    📌 Minha Watchlist
  </button>

  <button
    onClick={() => {
      if (!user) {
        navigate("/login");
      } else {
        navigate("/");
      }
    }}
  >
    🔎 Procurar Filmes
  </button>
</div>

      <section>
        <h2>❤️ Favoritos</h2>

        <div className="movies-row">
          {profile.favoriteMovies?.length > 0 ? (
            profile.favoriteMovies.map((movie) => (
              <img
                key={movie.id}
                src={movie.poster}
                alt={movie.title}
                title={movie.title}
              />
            ))
          ) : (
            <p className="empty">Nenhum favorito ainda</p>
          )}
        </div>
      </section>

      <section>
        <h2>🎬 Assistidos</h2>

        <div className="movies-row">
          {profile.watchedMovies?.length > 0 ? (
            profile.watchedMovies.map((movie) => (
              <img
                key={movie.id}
                src={movie.poster}
                alt={movie.title}
                title={movie.title}
              />
            ))
          ) : (
            <p className="empty">Nenhum filme assistido</p>
          )}
        </div>
      </section>

      <Navbar />
    </div>
  );
}