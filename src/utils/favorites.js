export function getFavorites() {
  const favorites = localStorage.getItem("favorites");
  return favorites ? JSON.parse(favorites) : [];
}

export function isFavorite(id) {
  return getFavorites().some((movie) => movie.id === id);
}

export function toggleFavorite(movie) {
  const favorites = getFavorites();

  const exists = favorites.some(
    (favoriteMovie) => favoriteMovie.id === movie.id
  );

  if (exists) {
    const updated = favorites.filter(
      (favoriteMovie) => favoriteMovie.id !== movie.id
    );

    localStorage.setItem(
      "favorites",
      JSON.stringify(updated)
    );
  } else {
    favorites.push(movie);

    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }
}