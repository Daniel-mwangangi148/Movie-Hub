import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  isFavorite,
  toggleFavorite,
} from "../../utils/favorites";

function MovieCard({ movie, onFavoriteChange }) {
  const location = useLocation();

  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  const rating = movie.vote_average.toFixed(1);

  const releaseDate = movie.release_date
    ? new Date(movie.release_date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "Unknown";

  const [favorite, setFavorite] = useState(
    isFavorite(movie.id)
  );

  return (
    <Link
      to={`/movie/${movie.id}`}
      state={{
        from: location.pathname + location.search,
      }}
    >
      <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-red-500/20 hover:-translate-y-2 transition-all duration-300">

        {/* Poster */}
        <div className="relative">

          <img
            src={poster}
            alt={movie.title}
            className="w-full h-[105] object-cover"
          />

          {/* Rating */}
          <div className="absolute top-3 left-3 bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold shadow">
            ⭐ {rating}
          </div>

          {/* Favorite */}
          <button
            onClick={(e) => {
              e.preventDefault();

              const newStatus = toggleFavorite(movie);
              setFavorite(newStatus);

              if (onFavoriteChange) {
                onFavoriteChange(movie.id, newStatus);
              }
            }}
            className="absolute top-3 right-3 text-2xl"
          >
            {favorite ? "❤️" : "🤍"}
          </button>

        </div>

        {/* Movie Info */}
        <div className="p-4">

          <h2 className="text-xl font-bold text-white line-clamp-2">
            {movie.title}
          </h2>

          <p className="text-gray-400 mt-3">
            📅 {releaseDate}
          </p>

        </div>

      </div>
    </Link>
  );
}

export default MovieCard;