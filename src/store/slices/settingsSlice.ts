import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { storage } from '../storage';
import { STORAGE_KEYS } from '../../helpers/constants';

export type ThemeMode = 'light' | 'dark' | 'system';

interface SettingsState {
  themeMode: ThemeMode;
}

// Load initial theme from storage
const loadThemeFromStorage = (): ThemeMode => {
  try {
    const theme = storage.getString(STORAGE_KEYS.THEME_MODE);
    if (theme === 'light' || theme === 'dark' || theme === 'system') {
      return theme;
    }
  } catch (error) {
    console.error('Error loading theme from storage:', error);
  }
  return 'system'; // Default to system theme
};

const initialState: SettingsState = {
  themeMode: loadThemeFromStorage(),
};

// Save theme to storage
const saveThemeToStorage = (themeMode: ThemeMode) => {
  try {
    storage.set(STORAGE_KEYS.THEME_MODE, themeMode);
  } catch (error) {
    console.error('Error saving theme to storage:', error);
  }
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setThemeMode: (state, action: PayloadAction<ThemeMode>) => {
      state.themeMode = action.payload;
      saveThemeToStorage(action.payload);
    },
    toggleTheme: state => {
      // Toggle between light and dark (skip system)
      state.themeMode = state.themeMode === 'light' ? 'dark' : 'light';
      saveThemeToStorage(state.themeMode);
    },
  },
});

export const { setThemeMode, toggleTheme } = settingsSlice.actions;
export default settingsSlice.reducer;
