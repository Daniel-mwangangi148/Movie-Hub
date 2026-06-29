export function getFavorites() {
  const favorites = localStorage.getItem("favorites");
  return favorites ? JSON.parse(favorites) : [];
}

export function isFavorite(id) {
  const favorites = getFavorites();
  return favorites.includes(id);
}

export function toggleFavorite(id) {
  const favorites = getFavorites();

  if (favorites.includes(id)) {
    const updated = favorites.filter((movieId) => movieId !== id);
    localStorage.setItem("favorites", JSON.stringify(updated));
  } else {
    favorites.push(id);
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }
}