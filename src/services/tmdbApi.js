import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const tmdbApi = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

// Get Popular Movies
export const getPopularMovies = async (page = 1) => {
  const response = await tmdbApi.get("/movie/popular", {
    params: {
      api_key: API_KEY,
      page,
    },
  });

  return response.data;
};

// Search Movies
export const searchMovies = async (query, page = 1) => {
  const response = await tmdbApi.get("/search/movie", {
    params: {
      api_key: API_KEY,
      query,
      page,
    },
  });

  return response.data;
};

// Get Movie Details
export const getMovieDetails = async (id) => {
  const response = await tmdbApi.get(`/movie/${id}`, {
    params: {
      api_key: API_KEY,
    },
  });

  return response.data;
};

// Get Similar Movies
export const getSimilarMovies = async (id) => {
  const response = await tmdbApi.get(`/movie/${id}/similar`, {
    params: {
      api_key: API_KEY,
    },
  });

  return response.data;
};