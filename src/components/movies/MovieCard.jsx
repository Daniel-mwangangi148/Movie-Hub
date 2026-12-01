import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import Notification from "../Notification";
import Icon from "../Icon";

import {
  addFavorite,
  removeFavorite,
  getUserFavorites,
} from "../../services/favoritesService";

function MovieCard({ movie, onFavoriteChange, returnContext }) {
  // Prepare the display details and check whether this movie is already saved.
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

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

  const [favorite, setFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [notification, setNotification] = useState("");
  
  // Load the current user's saved list so the heart button starts in the right state.
  useEffect(() => {
    async function checkFavorite() {
      if (!user) {
        setFavorite(false);
        return;
      }

      const favorites = await getUserFavorites();

      setFavorite(
        favorites.some((fav) => fav.id === movie.id)
      );
    }

    checkFavorite();
  }, [movie.id, user]);

  // Link the poster and title to the details page, with a separate favorite action.
  return (
     <>
    <Notification
      message={notification}
      type="error"
    />
    <Link
      to={`/movie/${movie.id}`}
      state={{
        from: location.pathname + location.search,
      }}
      onClick={(event) => {
        // Capture the live scroll offset at click time, before this list unmounts.
        if (event.defaultPrevented) return;

        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }

        event.preventDefault();
        navigate(`/movie/${movie.id}`, {
          state: {
            from: location.pathname + location.search,
            scrollY: window.scrollY,
            homeContext: returnContext,
          },
        });
      }}
    >
      <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-red-500/20 hover:-translate-y-2 transition-all duration-300">

        {/* Poster */}
        <div className="relative">

          <img
            src={poster}
            alt={movie.title}
            className="w-full h-96 object-cover"
          />

          {/* Rating */}
          <div className="absolute top-3 left-3 bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold shadow">
            <span className="inline-flex items-center gap-1"><Icon name="star" size={14} filled /> {rating}</span>
          </div>

          {/* Favorite */}
          <button
            disabled={favoriteLoading}
            onClick={async (e) => {
                e.preventDefault();

                if (!user) {
                    setNotification(
                      "Please login to save your favorite movies."
                    );

                    setTimeout(() => {
                      setNotification("");
                    }, 3000);

                    return;
                }

                try {
                  setFavoriteLoading(true);
                    if (favorite) {
                        await removeFavorite(movie.id);

                        setFavorite(false);

                        if (onFavoriteChange) {
                            onFavoriteChange(movie.id, false);
                        }
                    } else {
                        await addFavorite(movie);

                        setFavorite(true);

                        if (onFavoriteChange) {
                            onFavoriteChange(movie.id, true);
                        }
                    }
                } catch (err) {
                    console.error(err);
                    setNotification(
                      "Something went wrong while updating your favorites."
                    );

                    setTimeout(() => {
                      setNotification("");
                    }, 3000);
                }
                finally {
                    setFavoriteLoading(false);
                }
            }}
            className="
                          absolute
                          top-3
                          right-3
                          text-2xl
                          disabled:cursor-not-allowed
                          disabled:opacity-70
                      "
            aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
            title={favorite ? "Remove from favorites" : "Add to favorites"}
          >
            {favoriteLoading
                ? <Icon name="spinner" className="animate-spin" />
                : <Icon name="heart" filled={favorite} className={favorite ? "text-red-500" : "text-white"} />}
          </button>

        </div>

        {/* Movie Info */}
        <div className="p-4">

          <h2 className="text-xl font-bold text-white line-clamp-2">
            {movie.title}
          </h2>

          <p className="text-gray-400 mt-3">
            <span className="inline-flex items-center gap-2"><Icon name="calendar" size={16} /> {releaseDate}</span>
          </p>

        </div>

      </div>
    </Link>
    </>
  );
}

export default MovieCard;
