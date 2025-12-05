import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useAppDispatch, useAppSelector } from '../../store';
import { toggleTheme } from '../../store/slices/settingsSlice';
import { UnistylesRuntime } from 'react-native-unistyles';

export const ThemeToggle: React.FC = () => {
  const dispatch = useAppDispatch();
  const themeMode = useAppSelector(state => state.settings.themeMode);

  const handleToggle = () => {
    dispatch(toggleTheme());
    // Update Unistyles theme immediately
    const newMode = themeMode === 'light' ? 'dark' : 'light';
    (UnistylesRuntime.setTheme as any)(newMode);
  };

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={handleToggle}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      <Text style={styles.icon}>{themeMode === 'dark' ? '☀️' : '🌙'}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create(() => ({
  button: {
    padding: 8,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 20,
  },
}));
