import React, { useState } from 'react';
import { View, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StyleSheet } from 'react-native-unistyles';
import { Input, Button } from '../components';
import {
  validateSearchInput,
  sanitizeSearchInput,
} from '../helpers/validation';
import { ROUTES } from '../store/routes';
import { TabParamList, StackParamList } from '../types/navigation';

// Navigation prop that allows navigating to both tabs and nested stack screens
type NavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList>,
  NativeStackNavigationProp<StackParamList>
>;

export const SearchScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState('');

  const handleSearch = () => {
    const sanitized = sanitizeSearchInput(searchQuery);

    if (!validateSearchInput(sanitized)) {
      setError('Please enter a city or keyword to search');
      return;
    }

    setError('');
    // Navigate to EventsTab (which contains the StackNavigator) and then to EventsList
    // Using nested navigation pattern for React Navigation
    navigation.navigate(ROUTES.EVENTS_TAB, {
      screen: ROUTES.EVENTS_LIST,
      params: {
        searchQuery: sanitized,
      },
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          <Input
            label="Search Events"
            placeholder="Enter city or keyword (e.g., 'New York' or 'concert')"
            value={searchQuery}
            onChangeText={text => {
              setSearchQuery(text);
              if (error) setError('');
            }}
            error={error}
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="search"
            onSubmitEditing={handleSearch}
          />

          <Button
            title="Search Events"
            onPress={handleSearch}
            variant="primary"
            style={styles.searchButton}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  content: {
    width: '100%',
  },
  searchButton: {
    marginTop: 8,
  },
}));
