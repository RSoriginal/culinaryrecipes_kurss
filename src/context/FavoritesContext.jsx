import React, { createContext, useContext, useEffect, useState } from 'react';
import { Preferences } from '@capacitor/preferences';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { Toast } from '@capacitor/toast';

const FAVORITES_KEY = 'culinary_recipes_favorites';

const FavoritesContext = createContext({
  favorites: [],
  isFavorite: () => false,
  toggleFavorite: async () => {}
});

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const { value } = await Preferences.get({ key: FAVORITES_KEY });
        if (value) {
          const parsed = JSON.parse(value);
          if (Array.isArray(parsed)) {
            setFavorites(parsed);
          }
        }
      } catch (error) {
        setFavorites([]);
      }
    };
    loadFavorites();
  }, []);

  const persistFavorites = async (items) => {
    await Preferences.set({
      key: FAVORITES_KEY,
      value: JSON.stringify(items)
    });
  };

  const triggerNativeFeedback = async (message) => {
    try {
      await Haptics.impact({ style: ImpactStyle.Light });
    } catch (error) {}
    try {
      await Toast.show({
        text: message,
        duration: 'short',
        position: 'bottom'
      });
    } catch (error) {}
  };

  const isFavorite = (idMeal) => {
    return favorites.some((item) => item.idMeal === idMeal);
  };

  const toggleFavorite = async (meal) => {
    if (!meal || !meal.idMeal) {
      return;
    }
    const exists = isFavorite(meal.idMeal);
    let updated;
    if (exists) {
      updated = favorites.filter((item) => item.idMeal !== meal.idMeal);
    } else {
      const compactMeal = {
        idMeal: meal.idMeal,
        strMeal: meal.strMeal,
        strMealThumb: meal.strMealThumb,
        strCategory: meal.strCategory || '',
        strArea: meal.strArea || ''
      };
      updated = [compactMeal, ...favorites];
    }
    setFavorites(updated);
    await persistFavorites(updated);
    await triggerNativeFeedback(
      exists ? 'Видалено з обраного' : 'Додано до обраного'
    );
  };

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
