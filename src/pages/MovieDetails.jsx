import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMovieDetails } from "../services/tmdbApi";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadMovie() {
      try {
        const data = await getMovieDetails(id);
        setMovie(data);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      } finally {
        setLoading(false);
      }
    }

    loadMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <h2 className="text-2xl font-semibold">
          Loading movie...
        </h2>
      </div>
    );
  }

  const poster = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <Link
        to="/"
        className="inline-block mb-6 text-red-500 font-semibold hover:underline"
      >
        ← Back to Movies
      </Link>

      <div className="grid md:grid-cols-3 gap-10">
        {/* Poster */}
        <div>
          <img
            src={poster}
            alt={movie.title}
            className="rounded-xl shadow-lg w-full"
          />
        </div>

        {/* Movie Information */}
        <div className="md:col-span-2">
          <h1 className="text-5xl font-bold mb-4">
            {movie.title}
          </h1>

          <p className="text-yellow-500 text-xl mb-4">
            ⭐ {movie.vote_average.toFixed(1)}
          </p>

          <p className="text-gray-400 mb-2">
            <strong>Release Date:</strong> {movie.release_date}
          </p>

          <p className="text-gray-400 mb-2">
            <strong>Runtime:</strong> {movie.runtime} minutes
          </p>

          <p className="text-gray-400 mb-6">
            <strong>Language:</strong>{" "}
            {movie.original_language.toUpperCase()}
          </p>

          {/* Genres */}
          <div className="flex flex-wrap gap-3 mb-6">
            {movie.genres.map((genre) => (
              <span
                key={genre.id}
                className="bg-red-500 text-white px-4 py-2 rounded-full text-sm"
              >
                {genre.name}
              </span>
            ))}
          </div>

          <h2 className="text-2xl font-semibold mb-3">
            Overview
          </h2>

          <p className="leading-8 text-gray-300 text-lg">
            {movie.overview}
          </p>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;