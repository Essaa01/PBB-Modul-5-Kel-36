// src/context/FavoriteContext.jsx
import { createContext, useContext, useState, useEffect } from "react";

const FavoriteContext = createContext();

export function useFavorites() {
  const context = useContext(FavoriteContext);
  if (!context) {
    throw new Error("useFavorites must be used within FavoriteProvider");
  }
  return context;
}

export function FavoriteProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  // Load favorites dari memory saat pertama kali
  useEffect(() => {
    const stored = [];
    setFavorites(stored);
  }, []);

  const addFavorite = (recipe) => {
    setFavorites((prev) => {
      const exists = prev.find((fav) => fav.id === recipe.id);
      if (exists) return prev;
      const newFavorites = [...prev, recipe];
      return newFavorites;
    });
  };

  const removeFavorite = (recipeId) => {
    setFavorites((prev) => {
      const newFavorites = prev.filter((fav) => fav.id !== recipeId);
      return newFavorites;
    });
  };

  const isFavorite = (recipeId) => {
    return favorites.some((fav) => fav.id === recipeId);
  };

  const toggleFavorite = (recipe) => {
    if (isFavorite(recipe.id)) {
      removeFavorite(recipe.id);
    } else {
      addFavorite(recipe);
    }
  };

  return (
    <FavoriteContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        toggleFavorite,
      }}
    >
      {children}
    </FavoriteContext.Provider>
  );
}
