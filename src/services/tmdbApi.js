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

// Get Movie Videos (Trailers)
export const getMovieVideos = async (id) => {
  const response = await tmdbApi.get(`/movie/${id}/videos`, {
    params: {
      api_key: API_KEY,
    },
  });

  return response.data;
};

// Get Movie Credits (Cast)
export const getMovieCredits = async (id) => {
  const response = await tmdbApi.get(`/movie/${id}/credits`, {
    params: {
      api_key: API_KEY,
    },
  });

  return response.data;
};

// Get Trending Movies
export const getTrendingMovies = async (page = 1) => {
  const response = await tmdbApi.get("/trending/movie/day", {
    params: {
      api_key: API_KEY,
      page,
    },
  });

  return response.data;
};

// Get Top Rated Movies
export const getTopRatedMovies = async (page = 1) => {
  const response = await tmdbApi.get("/movie/top_rated", {
    params: {
      api_key: API_KEY,
      page,
    },
  });

  return response.data;
};

// Get Upcoming Movies
export const getUpcomingMovies = async (page = 1) => {
  const response = await tmdbApi.get("/movie/upcoming", {
    params: {
      api_key: API_KEY,
      page,
    },
  });

  return response.data;
};

// Get All Movie Genres
export const getGenres = async () => {
  const response = await tmdbApi.get("/genre/movie/list", {
    params: {
      api_key: API_KEY,
    },
  });

  return response.data;
};

// Discover Movies by Genre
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

// Get Movie Reviews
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