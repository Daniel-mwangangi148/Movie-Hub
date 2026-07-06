export function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites")) || [];
}

export function isFavorite(id) {
  return getFavorites().some((movie) => movie.id === id);
}

export function toggleFavorite(movie) {
  const favorites = getFavorites();

  const exists = favorites.some((fav) => fav.id === movie.id);

  let updatedFavorites;

  if (exists) {
    updatedFavorites = favorites.filter(
      (fav) => fav.id !== movie.id
    );
  } else {
    updatedFavorites = [...favorites, movie];
  }

  localStorage.setItem(
    "favorites",
    JSON.stringify(updatedFavorites)
  );

  return !exists;
}