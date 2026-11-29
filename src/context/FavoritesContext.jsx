import { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('favorites', []);

  const isFavorite = (id) => favorites.some((p) => p.id === id);

  const toggleFavorite = (p) =>
    setFavorites((prev) =>
      prev.some((x) => x.id === p.id)
        ? prev.filter((x) => x.id !== p.id)
        : [
            ...prev,
            {
              id: p.id,
              title: p.title,
              thumbnail: p.thumbnail,
              price: p.price,
              category: p.category,
              rating: p.rating,
              discountPercentage: p.discountPercentage,
            },
          ]
    );

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);