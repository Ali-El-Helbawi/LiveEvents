import { configureStore } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import { mmkvStorage } from './storage';
import favoritesReducer from './slices/favoritesSlice';
import settingsReducer from './slices/settingsSlice';
import networkReducer from './slices/networkSlice';
import { eventsApi } from './api/eventsApi';
import type { TypedUseSelectorHook } from 'react-redux';
import { useDispatch, useSelector } from 'react-redux';

// Persist config for favorites
const favoritesPersistConfig = {
  key: 'favorites',
  storage: mmkvStorage,
};

// Persist config for settings
const settingsPersistConfig = {
  key: 'settings',
  storage: mmkvStorage,
};

const persistedFavoritesReducer = persistReducer(
  favoritesPersistConfig,
  favoritesReducer,
);

const persistedSettingsReducer = persistReducer(
  settingsPersistConfig,
  settingsReducer,
);

export const store = configureStore({
  reducer: {
    favorites: persistedFavoritesReducer,
    settings: persistedSettingsReducer,
    network: networkReducer,
    [eventsApi.reducerPath]: eventsApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(eventsApi.middleware),
});

export const persistor = persistStore(store);

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed hooks for use throughout the app
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
