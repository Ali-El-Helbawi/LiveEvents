import { configureStore, Store } from '@reduxjs/toolkit';
import { RootState } from '../../store';
import favoritesReducer from '../../store/slices/favoritesSlice';
import settingsReducer from '../../store/slices/settingsSlice';
import networkReducer from '../../store/slices/networkSlice';
import { eventsApi } from '../../store/api/eventsApi';

/**
 * Create a mock Redux store for testing
 * @param preloadedState - Optional initial state
 * @returns Configured store instance
 */
export const createMockStore = (preloadedState?: Partial<RootState>): Store => {
  return configureStore({
    reducer: {
      favorites: favoritesReducer,
      settings: settingsReducer,
      network: networkReducer,
      [eventsApi.reducerPath]: eventsApi.reducer,
    },
    preloadedState: preloadedState as any,
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware({
        serializableCheck: false,
      }).concat(eventsApi.middleware),
  });
};

/**
 * Default mock state for testing
 */
export const getDefaultMockState = (): Partial<RootState> => ({
  favorites: {
    favoriteEvents: [],
  },
  settings: {
    themeMode: 'light',
  },
  network: {
    isConnected: true,
    isInternetReachable: true,
  },
});
