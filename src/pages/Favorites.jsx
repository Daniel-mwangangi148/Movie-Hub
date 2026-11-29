import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MovieCard from "../components/movies/MovieCard";
import { getUserFavorites } from "../services/favoritesService";
import LoadingScreen from "../components/LoadingScreen";

function Favorites() {
  // Load the signed-in user's saved movies when this page opens.
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch the saved movies once when the favorites page is opened.
    async function loadFavorites() {
      const movies = await getUserFavorites();

      setFavorites(movies);

      setLoading(false);
    }

    loadFavorites();
  }, []);

  if (loading) {
  return <LoadingScreen />;
}

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

        <Link
        to="/"
        className="
            inline-flex
            items-center
            gap-2
            mb-8
            bg-slate-800
            hover:bg-red-600
            px-5
            py-3
            rounded-xl
            transition
            font-semibold
        "
        >
            ← Back to Home
        </Link>

      <h1 className="text-5xl font-bold mb-3 flex items-center gap-3">
        <Icon name="heart" filled className="text-red-500" /> My Favorites
      </h1>

      <p className="text-gray-400 mb-10">
        You have {favorites.length} favorite
        {favorites.length !== 1 ? "s" : ""}.
      </p>

      {favorites.length === 0 ? (
        <div className="text-center py-20">

          <h2 className="text-3xl font-bold text-red-500">
            No Favorites Yet
          </h2>

          <p className="text-gray-400 mt-4">
            Start adding movies to your favorites.
          </p>

        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">

          {favorites.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onFavoriteChange={(movieId, isFavorite) => {
                if (!isFavorite) {
                  setFavorites((currentFavorites) =>
                    currentFavorites.filter(
                      (favoriteMovie) => favoriteMovie.id !== movieId
                    )
                  );
                }
              }}
            />
          ))}

        </div>
      )}

    </div>
  );
}

export default Favorites;
import Icon from "../components/Icon";
