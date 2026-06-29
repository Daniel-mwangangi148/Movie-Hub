import { useEffect, useState } from "react";
import {
  getPopularMovies,
  searchMovies,
} from "../services/tmdbApi";

import MovieCard from "../components/movies/MovieCard";
import Navbar from "../components/layout/Navbar";
import Pagination from "../components/Pagination";
import LoadingSpinner from "../components/LoadingSpinner";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Debounce Search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);
 
  // Fetch Movies
  useEffect(() => {
    async function loadMovies() {
      setLoading(true);
      try {
        let data;

        if (debouncedSearchTerm.trim() === "") {
          data = await getPopularMovies(page);
        } else {
          data = await searchMovies(debouncedSearchTerm, page);
        }

        setMovies(data.results);
        setTotalPages(data.total_pages);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, [debouncedSearchTerm, page]);

  if (loading) {
  return <LoadingSpinner />;
}

  return (
    <>
      <Navbar
        searchTerm={searchTerm}
        onSearchChange={(value) => {
          setSearchTerm(value);
          setPage(1);
        }}
/>

      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="mb-10">
          <h1 className="text-5xl font-bold text-white">
            🔥 Popular Movies
          </h1>

          <p className="text-gray-400 mt-3 text-lg">
            Discover trending movies from around the world.
          </p>
        </div>

        {movies.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-3xl font-bold text-red-500">
              No Movies Found
            </h2>

            <p className="text-gray-400 mt-4">
              Try searching for a different movie title.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                />
              ))}
            </div>

            <Pagination
            page={page}
            totalPages={totalPages}
            setPage={setPage}
            />
          </>
        )}

      </div>
    </>
  );
}

export default Home;