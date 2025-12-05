import React, { useCallback } from 'react';
import { View, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';
import { useUnistyles } from 'react-native-unistyles';
import { useAppSelector } from '../store';
import { EventCard, EmptyState } from '../components';
import { Event } from '../types/event';
import { TabParamList, StackParamList } from '../types/navigation';
import { ROUTES } from '../store/routes';

// Navigation prop that allows navigating to both tabs and nested stack screens
type NavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList>,
  NativeStackNavigationProp<StackParamList>
>;

export const FavoritesScreen: React.FC = () => {
  const { theme } = useUnistyles();
  const navigation = useNavigation<NavigationProp>();
  const favoriteEvents = useAppSelector(
    state => state.favorites.favoriteEvents,
  );

  const handleEventPress = useCallback(
    (event: Event) => {
      // Navigate to EventsTab (which contains the StackNavigator) and then to EventDetails
      navigation.navigate(ROUTES.EVENTS_TAB, {
        screen: ROUTES.EVENT_DETAILS,
        params: { event },
      });
    },
    [navigation],
  );

  const renderEvent = useCallback(
    ({ item }: { item: Event }) => (
      <EventCard event={item} onPress={handleEventPress} />
    ),
    [handleEventPress],
  );

  if (favoriteEvents.length === 0) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: theme.colors.background }]}
        edges={['top']}
      >
        <EmptyState
          title="No Favorites Yet"
          message="Tap the heart icon on any event to add it to your favorites"
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={['top']}
    >
      <FlatList
        data={favoriteEvents}
        renderItem={renderEvent}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
}));
