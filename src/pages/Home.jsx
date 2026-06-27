import { useEffect, useState } from "react";
import { getPopularMovies, searchMovies } from "../services/tmdbApi";
import MovieCard from "../components/movies/MovieCard";
import Navbar from "../components/layout/Navbar";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
  async function loadMovies() {
    try {
      let data;

      if (searchTerm.trim() === "") {
        data = await getPopularMovies();
      } else {
        data = await searchMovies(searchTerm);
      }

      setMovies(data.results);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  loadMovies();
}, [searchTerm]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <h2 className="text-2xl font-semibold">Loading movies...</h2>
      </div>
    );
  }

return (
  <>
   <Navbar
  searchTerm={searchTerm}
  onSearchChange={setSearchTerm}
/>

    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">
        Popular Movies
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}
      </div>
    </div>
  </>
);
}

export default Home;