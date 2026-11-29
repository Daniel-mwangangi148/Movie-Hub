import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

// Reuse one TMDB connection for every movie request.
const tmdbApi = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

// Load one page of popular movie results.
export const getPopularMovies = async (page = 1) => {
  const response = await tmdbApi.get("/movie/popular", {
    params: {
      api_key: API_KEY,
      page,
    },
  });

  return response.data;
};

// Search the catalog by title and return the requested page.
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

// Load the full information for one movie.
export const getMovieDetails = async (id) => {
  const response = await tmdbApi.get(`/movie/${id}`, {
    params: {
      api_key: API_KEY,
    },
  });

  return response.data;
};

// Find titles TMDB recommends as similar to this movie.
export const getSimilarMovies = async (id) => {
  const response = await tmdbApi.get(`/movie/${id}/similar`, {
    params: {
      api_key: API_KEY,
    },
  });

  return response.data;
};

// Load available videos so the detail page can choose a trailer.
export const getMovieVideos = async (id) => {
  const response = await tmdbApi.get(`/movie/${id}/videos`, {
    params: {
      api_key: API_KEY,
    },
  });

  return response.data;
};

// Load cast and crew information for the detail page.
export const getMovieCredits = async (id) => {
  const response = await tmdbApi.get(`/movie/${id}/credits`, {
    params: {
      api_key: API_KEY,
    },
  });

  return response.data;
};

// Load movies that TMDB marks as trending today.
export const getTrendingMovies = async (page = 1) => {
  const response = await tmdbApi.get("/trending/movie/day", {
    params: {
      api_key: API_KEY,
      page,
    },
  });

  return response.data;
};

// Load the catalog's highest-rated movies.
export const getTopRatedMovies = async (page = 1) => {
  const response = await tmdbApi.get("/movie/top_rated", {
    params: {
      api_key: API_KEY,
      page,
    },
  });

  return response.data;
};

// Load movies that are scheduled to come out soon.
export const getUpcomingMovies = async (page = 1) => {
  const response = await tmdbApi.get("/movie/upcoming", {
    params: {
      api_key: API_KEY,
      page,
    },
  });

  return response.data;
};

// Load TMDB's available movie genres for the filter menu.
export const getGenres = async () => {
  const response = await tmdbApi.get("/genre/movie/list", {
    params: {
      api_key: API_KEY,
    },
  });

  return response.data;
};

// Find movies tagged with the selected genre.
export const discoverMovies = async (genreId, page = 1) => {
  const response = await tmdbApi.get("/discover/movie", {
    params: {
      api_key: API_KEY,
      with_genres: genreId,
      page,
    },
  });

  return response.data;
};

// Load English-language reviews for the selected movie.
export const getMovieReviews = async (id, page = 1) => {
  const response = await tmdbApi.get(`/movie/${id}/reviews`, {
    params: {
      api_key: API_KEY,
      language: "en-US",
      page,
    },
  });

  return response.data;
};
