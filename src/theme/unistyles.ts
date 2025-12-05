import { StyleSheet } from 'react-native-unistyles';
import { colors } from './colors';
import { typography } from './typography';

// Define the theme structure for Unistyles
const lightTheme = {
  colors: colors.light,
  typography,
};

const darkTheme = {
  colors: colors.dark,
  typography,
};

// Configure Unistyles with themes
StyleSheet.configure({
  themes: {
    light: lightTheme,
    dark: darkTheme,
  },
  settings: {
    adaptiveThemes: false, // We'll handle theme switching manually via Redux
    initialTheme: 'light',
  },
});

// Export type for theme
export type AppTheme = typeof lightTheme;

// TypeScript declaration for better IntelliSense
declare module 'react-native-unistyles' {
  export interface UnistylesThemes {
    light: typeof lightTheme;
    dark: typeof darkTheme;
  }
}
