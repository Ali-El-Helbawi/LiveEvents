import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { configureStore, Store } from '@reduxjs/toolkit';
import { UnistylesRuntime } from 'react-native-unistyles';
import { RootState } from '../../store';
import favoritesReducer from '../../store/slices/favoritesSlice';
import settingsReducer from '../../store/slices/settingsSlice';
import networkReducer from '../../store/slices/networkSlice';
import { eventsApi } from '../../store/api/eventsApi';

// Initialize Unistyles for testing
UnistylesRuntime.init({
  initialTheme: 'light',
});

interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  preloadedState?: Partial<RootState>;
  store?: Store;
}

/**
 * Create a test store with optional preloaded state
 */
export const createTestStore = (preloadedState?: Partial<RootState>) => {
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
 * Custom render function that includes all necessary providers
 */
const AllTheProviders = ({
  children,
  store,
}: {
  children: React.ReactNode;
  store: Store;
}) => {
  return (
    <Provider store={store}>
      <NavigationContainer>{children}</NavigationContainer>
    </Provider>
  );
};

/**
 * Custom render function with Redux and Navigation providers
 */
export const renderWithProviders = (
  ui: ReactElement,
  {
    preloadedState,
    store = createTestStore(preloadedState),
    ...renderOptions
  }: CustomRenderOptions = {},
) => {
  const Wrapper = ({ children }: { children: React.ReactNode }) => {
    return <AllTheProviders store={store}>{children}</AllTheProviders>;
  };

  return {
    store,
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
  };
};

// Re-export everything from testing-library
export * from '@testing-library/react-native';
export { fireEvent } from '@testing-library/react-native';
