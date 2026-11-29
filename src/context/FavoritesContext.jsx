import {
  createContext,
  useContext,
  useState,
} from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  // Share the current favorites list and its update function between screens.
  const [favorites, setFavorites] = useState([]);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        setFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  // Give components a short way to access the shared favorites state.
  return useContext(FavoritesContext);
}
