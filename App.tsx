/**
 * LiveEvents - React Native App
 * Search and explore live events using Ticketmaster Discovery API
 *
 * @format
 */

import React, { useEffect } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import { useAppSelector } from './src/store';
import { PersistGate } from 'redux-persist/integration/react';
import { UnistylesRuntime } from 'react-native-unistyles';
import { store, persistor } from './src/store';
import { AppNavigator } from './src/navigation';
import { LoadingSpinner, NetworkStatusBanner } from './src/components';
import { useNetwork } from './src/hooks/useNetwork';
import './src/theme/unistyles'; // Initialize Unistyles

// Inner component to access Redux store and sync theme
const AppContent: React.FC = () => {
  const systemColorScheme = useColorScheme();
  const themeMode = useAppSelector(state => state.settings.themeMode);

  // Initialize network monitoring
  useNetwork();

  // Determine actual theme based on mode
  const isDarkMode =
    themeMode === 'dark' ||
    (themeMode === 'system' && systemColorScheme === 'dark');

  // Sync Unistyles theme with Redux state
  useEffect(() => {
    if (themeMode === 'system') {
      (UnistylesRuntime.setTheme as any)(systemColorScheme || 'light');
    } else {
      (UnistylesRuntime.setTheme as any)(themeMode);
    }
  }, [themeMode, systemColorScheme]);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NetworkStatusBanner />
      <AppNavigator />
    </SafeAreaProvider>
  );
};

function App(): React.JSX.Element {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <PersistGate loading={<LoadingSpinner />} persistor={persistor}>
          <AppContent />
        </PersistGate>
      </Provider>
    </GestureHandlerRootView>
  );
}

export default App;
