import React from 'react';
import { View, Text } from 'react-native';

// Mock Unistyles Runtime
export const UnistylesRuntime = {
  init: jest.fn(),
  setTheme: jest.fn(),
  theme: {
    colors: {
      primary: '#007AFF',
      secondary: '#5856D6',
      background: '#FFFFFF',
      surface: '#F2F2F7',
      text: '#000000',
      textSecondary: '#8E8E93',
      border: '#C6C6C8',
      error: '#FF3B30',
      success: '#34C759',
      warning: '#FF9500',
      favorite: '#FF3B30',
      cardBackground: '#FFFFFF',
      shadow: 'rgba(0, 0, 0, 0.1)',
    },
    typography: {
      h1: { fontSize: 32, fontWeight: 'bold', lineHeight: 40 },
      h2: { fontSize: 24, fontWeight: 'bold', lineHeight: 32 },
      h3: { fontSize: 20, fontWeight: '600', lineHeight: 28 },
      body: { fontSize: 16, fontWeight: '400', lineHeight: 24 },
      bodyBold: { fontSize: 16, fontWeight: '600', lineHeight: 24 },
      caption: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
      captionBold: { fontSize: 14, fontWeight: '600', lineHeight: 20 },
      small: { fontSize: 12, fontWeight: '400', lineHeight: 16 },
    },
  },
  breakpoint: {
    xs: 0,
    sm: 375,
    md: 768,
    lg: 1024,
    xl: 1280,
  },
  screen: {
    width: 375,
    height: 812,
  },
  colorScheme: 'light',
  contentSizeCategory: 'medium',
  hasAdaptiveThemes: false,
  enabledPlugins: [],
  plugins: [],
};

// Mock useUnistyles hook
export const useUnistyles = () => {
  return {
    theme: UnistylesRuntime.theme,
    breakpoint: UnistylesRuntime.breakpoint,
    screen: UnistylesRuntime.screen,
    colorScheme: UnistylesRuntime.colorScheme,
    setTheme: jest.fn(),
  };
};

// Mock StyleSheet
export const StyleSheet = {
  create: (styles: any) => styles,
  compose: (...styles: any[]) => styles,
};

// Mock createStyleSheet
export const createStyleSheet = (styles: any) => styles;

// Mock useStyles hook
export const useStyles = (styleSheet: any) => {
  return styleSheet;
};

// Mock UnistylesProvider
export const UnistylesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return React.createElement(React.Fragment, null, children);
};

// Mock UnistylesRegistry
export const UnistylesRegistry = {
  addThemes: jest.fn(),
  addBreakpoints: jest.fn(),
  addTokens: jest.fn(),
};
