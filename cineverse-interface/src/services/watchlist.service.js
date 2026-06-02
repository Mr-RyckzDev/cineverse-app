import api from "./api";

export const searchMovie = async (
  movieName
) => {
  const response = await api.post(
    "/movies/search",
    { movieName }
  );

  return response.data;
};

export const getTrendingMovies =
  async () => {
    const response =
      await api.get(
        "/movies/trending"
      );

    return response.data;
  };

export const addToWatchlist =
  async (
    userId,
    movieId
  ) => {
    const response =
      await api.post(
        "/watchlist",
        {
          userId,
          movieId,
        }
      );

    return response.data;
  };

export const getUserWatchlist =
  async (userId) => {
    const response =
      await api.get(
        `/watchlist/user/${userId}`
      );

    return response.data;
  };

export const markAsWatched =
  async (id) => {
    const response =
      await api.patch(
        `/watchlist/${id}/watched`
      );

    return response.data;
  };

export const likeMovie =
  async (id) => {
    const response =
      await api.patch(
        `/watchlist/${id}/like`
      );

    return response.data;
  };

export const unlikeMovie =
  async (id) => {
    const response =
      await api.patch(
        `/watchlist/${id}/unlike`
      );

    return response.data;
  };

export const deleteMovie =
  async (id) => {
    const response =
      await api.delete(
        `/watchlist/${id}`
      );

    return response.data;
  };