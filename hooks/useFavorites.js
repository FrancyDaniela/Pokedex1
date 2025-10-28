import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

const FAVORITES_KEY = '@PokedexFavorites';

const useFavorites = () => {
  const [favorites, setFavorites] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const storedFavorites = await AsyncStorage.getItem(FAVORITES_KEY);
        if (storedFavorites) {
          setFavorites(JSON.parse(storedFavorites));
        }
      } catch (e) {
        console.error("Failed to load favorites from storage", e);
      } finally {
        setLoading(false);
      }
    };
    loadFavorites();
  }, []);

  const saveFavorites = async (updatedFavorites) => {
    try {
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
    } catch (e) {
      console.error("Failed to save favorites to storage", e);
    }
  };

  const isFavorite = (id) => !!favorites[id];

  const toggleFavorite = (pokemonData) => {
    if (!pokemonData || !pokemonData.id || !pokemonData.name) return;

    const id = pokemonData.id;
    const newFavorites = { ...favorites };

    if (newFavorites[id]) {
      delete newFavorites[id];
      Alert.alert("Eliminado", `${pokemonData.name.toUpperCase()} fue eliminado de tus favoritos.`);
    } else {
      newFavorites[id] = pokemonData;
      Alert.alert("Agregado", `${pokemonData.name.toUpperCase()} fue agregado a tus favoritos.`);
    }

    setFavorites(newFavorites);
    saveFavorites(newFavorites);
  };

  const favoritesArray = Object.values(favorites);

  return { favoritesArray, isFavorite, toggleFavorite, loading };
};

export default useFavorites;
