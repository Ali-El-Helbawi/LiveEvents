import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { storage } from '../storage';
import { STORAGE_KEYS } from '../../helpers/constants';
import { Event } from '../../types/event';

interface FavoritesState {
  favoriteEvents: Event[];
}

// Load initial state from MMKV
const loadFavoritesFromStorage = (): Event[] => {
  try {
    const favoritesJson = storage.getString(STORAGE_KEYS.FAVORITES);
    if (favoritesJson) {
      const parsed = JSON.parse(favoritesJson);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (error) {
    console.error('Error loading favorites from storage:', error);
  }
  return [];
};

const initialState: FavoritesState = {
  favoriteEvents: loadFavoritesFromStorage(),
};

// Save favorites to MMKV
const saveFavoritesToStorage = (favoriteEvents: Event[]) => {
  try {
    storage.set(STORAGE_KEYS.FAVORITES, JSON.stringify(favoriteEvents));
  } catch (error) {
    console.error('Error saving favorites to storage:', error);
  }
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<Event>) => {
      const exists = state.favoriteEvents.some(
        event => event.id === action.payload.id,
      );
      if (!exists) {
        state.favoriteEvents.push(action.payload);
        saveFavoritesToStorage(state.favoriteEvents);
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.favoriteEvents = state.favoriteEvents.filter(
        event => event.id !== action.payload,
      );
      saveFavoritesToStorage(state.favoriteEvents);
    },
    toggleFavorite: (state, action: PayloadAction<Event>) => {
      const index = state.favoriteEvents.findIndex(
        event => event.id === action.payload.id,
      );
      if (index > -1) {
        state.favoriteEvents.splice(index, 1);
      } else {
        state.favoriteEvents.push(action.payload);
      }
      saveFavoritesToStorage(state.favoriteEvents);
    },
    clearFavorites: state => {
      state.favoriteEvents = [];
      saveFavoritesToStorage(state.favoriteEvents);
    },
  },
});

export const { addFavorite, removeFavorite, toggleFavorite, clearFavorites } =
  favoritesSlice.actions;

export default favoritesSlice.reducer;
