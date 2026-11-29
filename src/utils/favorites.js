export function getFavorites() {
  // Read the locally saved list, or start with an empty one.
  return JSON.parse(localStorage.getItem("favorites")) || [];
}

export function isFavorite(id) {
  // Check whether the movie's ID is already in that list.
  return getFavorites().some((movie) => movie.id === id);
}

export function toggleFavorite(movie) {
  // Add the movie when it is missing, or remove it when it is already saved.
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
