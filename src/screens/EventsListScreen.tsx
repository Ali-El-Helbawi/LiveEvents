import React, { useCallback, useMemo, useState, useEffect } from 'react';
import {
  View,
  FlatList,
  RefreshControl,
  ActivityIndicator,
  Text,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StyleSheet } from 'react-native-unistyles';
import { useUnistyles } from 'react-native-unistyles';
import { useSearchEventsQuery } from '../store/api/eventsApi';
import {
  EventCard,
  EmptyState,
  ErrorMessage,
  LoadingSpinner,
  Input,
} from '../components';
import { Event } from '../types/event';
import { StackParamList } from '../types/navigation';
import { ROUTES } from '../store/routes';
import { API_CONFIG, ERROR_MESSAGES } from '../helpers/constants';
import {
  validateSearchInput,
  sanitizeSearchInput,
} from '../helpers/validation';
import { useDebounce } from '../hooks/useDebounce';

type NavigationProp = NativeStackNavigationProp<StackParamList>;
type RouteProp = {
  key: string;
  name: string;
  params?: {
    searchQuery?: string;
    city?: string;
  };
};

export const EventsListScreen: React.FC = () => {
  const { theme } = useUnistyles();
  const route = useRoute<RouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const routeParams = route.params || {};

  // Use local state for search input, but allow route params to initialize it
  const [localSearchQuery, setLocalSearchQuery] = useState(
    routeParams.searchQuery || routeParams.city || '',
  );
  const [searchError, setSearchError] = useState('');

  // Debounce the search query (500ms delay)
  const debouncedSearchQuery = useDebounce(localSearchQuery, 500);

  // Use route params if available, otherwise use debounced local state
  const searchQuery =
    routeParams.searchQuery ||
    (routeParams.city ? undefined : debouncedSearchQuery);
  const city = routeParams.city;

  const searchParams = useMemo(() => {
    const params: any = {
      apikey: API_CONFIG.API_KEY,
      page: 0,
      size: API_CONFIG.DEFAULT_PAGE_SIZE,
    };

    if (city) {
      params.city = city;
    } else if (searchQuery) {
      // Determine if it's a city or keyword
      // Simple heuristic: if it contains common city indicators, treat as city
      const cityIndicators = [
        'new york',
        'los angeles',
        'chicago',
        'houston',
        'phoenix',
      ];
      const lowerQuery = searchQuery.toLowerCase();
      if (cityIndicators.some(indicator => lowerQuery.includes(indicator))) {
        params.city = searchQuery;
      } else {
        params.keyword = searchQuery;
      }
    }

    return params;
  }, [searchQuery, city]);

  const [currentPage, setCurrentPage] = useState(0);

  // Sync local search query with route params when they change
  useEffect(() => {
    if (routeParams.searchQuery) {
      setLocalSearchQuery(routeParams.searchQuery);
    } else if (routeParams.city) {
      setLocalSearchQuery(routeParams.city);
    }
  }, [routeParams.searchQuery, routeParams.city]);

  // Auto-search when debounced value changes (if valid and different from current search)
  useEffect(() => {
    // Only auto-search if:
    // 1. No route params (user is typing, not navigating from elsewhere)
    // 2. Debounced value exists and is valid
    // 3. Debounced value is different from current search query
    if (
      !routeParams.searchQuery &&
      !routeParams.city &&
      debouncedSearchQuery &&
      debouncedSearchQuery.trim().length > 0
    ) {
      const sanitized = sanitizeSearchInput(debouncedSearchQuery);
      if (validateSearchInput(sanitized) && sanitized !== searchQuery) {
        setSearchError('');
        // Navigate to trigger search with debounced value
        navigation.navigate(ROUTES.EVENTS_LIST, {
          searchQuery: sanitized,
        });
      }
    }
  }, [
    debouncedSearchQuery,
    routeParams.searchQuery,
    routeParams.city,
    searchQuery,
    navigation,
  ]);

  // Reset page when search params change
  useEffect(() => {
    setCurrentPage(0);
  }, [searchQuery, city]);

  const searchParamsWithPage = useMemo(() => {
    return {
      ...searchParams,
      page: currentPage,
    };
  }, [searchParams, currentPage]);

  const { data, error, isLoading, isFetching, refetch } = useSearchEventsQuery(
    searchParamsWithPage,
    {
      skip: !searchQuery && !city,
      // Force refetch when page changes by ensuring query args are always new
      refetchOnMountOrArgChange: true,
    },
  );

  const handleClearSearch = useCallback(() => {
    setLocalSearchQuery('');
    setSearchError('');
    // Navigate to clear search results
    navigation.navigate(ROUTES.EVENTS_LIST, {});
  }, [navigation]);

  const handleEventPress = useCallback(
    (event: Event) => {
      navigation.navigate(ROUTES.EVENT_DETAILS, { event });
    },
    [navigation],
  );

  const handleLoadMore = useCallback(() => {
    const hasMore = data && data.currentPage < data.totalPages - 1;
    const canLoad = hasMore && !isFetching;

    if (canLoad) {
      setCurrentPage(prev => data.currentPage + 1);
    }
  }, [data, isFetching]);

  const renderEvent = useCallback(
    ({ item }: { item: Event }) => (
      <EventCard event={item} onPress={handleEventPress} />
    ),
    [handleEventPress],
  );

  const renderFooter = () => {
    if (!data) return null;
    const hasMore = data.currentPage < data.totalPages - 1;

    if (isFetching && hasMore) {
      return (
        <View style={styles.footerLoader}>
          <ActivityIndicator size="small" color={theme.colors.primary} />
          <Text style={styles.footerText}>Loading more events...</Text>
        </View>
      );
    }

    if (!hasMore && data.events.length > 0) {
      return (
        <View style={styles.footerLoader}>
          <Text style={styles.footerText}>
            All {data.totalElements} events loaded
          </Text>
        </View>
      );
    }

    return null;
  };

  // Show loading spinner when first searching (isLoading is true and we have a search query)
  const showInitialLoading = isLoading && (searchQuery || city);

  if (!searchQuery && !city) {
    return (
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.searchContainer}>
          <View style={styles.inputWrapper}>
            <Input
              label="Search Events"
              placeholder="Enter city or keyword (e.g., 'New York' or 'concert')"
              textAlignVertical="center"
              value={localSearchQuery}
              onChangeText={text => {
                setLocalSearchQuery(text);
                if (searchError) setSearchError('');
              }}
              error={searchError}
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="search"
              style={[
                styles.searchBarStyle,
                localSearchQuery && localSearchQuery.length > 0
                  ? styles.inputWithClear
                  : undefined,
              ]}
            />
            {localSearchQuery && localSearchQuery.trim().length > 0 && (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={handleClearSearch}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                activeOpacity={0.7}
              >
                <Text style={styles.clearIcon}>✕</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
        <View style={styles.emptyContainer}>
          <EmptyState
            title="Start Searching"
            message="Enter a city or keyword above to find events"
          />
        </View>
      </KeyboardAvoidingView>
    );
  }

  if (showInitialLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.searchContainer}>
          <View style={styles.inputWrapper}>
            <Input
              label="Search Events"
              placeholder="Enter city or keyword (e.g., 'New York' or 'concert')"
              value={localSearchQuery}
              onChangeText={text => {
                setLocalSearchQuery(text);
                if (searchError) setSearchError('');
              }}
              error={searchError}
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="search"
              editable={false}
              style={[
                styles.searchBarStyle,
                localSearchQuery && localSearchQuery.length > 0
                  ? styles.inputWithClear
                  : undefined,
              ]}
            />
            {localSearchQuery && localSearchQuery.trim().length > 0 && (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={handleClearSearch}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                activeOpacity={0.7}
              >
                <Text style={styles.clearIcon}>✕</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
        <View style={styles.loadingContainer}>
          <LoadingSpinner />
        </View>
      </View>
    );
  }

  if (error) {
    // Check if it's a network error
    const isNetworkError =
      'status' in error &&
      error.status === 'CUSTOM_ERROR' &&
      'error' in error &&
      error.error === 'NETWORK_ERROR';

    return (
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.searchContainer}>
          <View style={styles.inputWrapper}>
            <Input
              label="Search Events"
              placeholder="Enter city or keyword (e.g., 'New York' or 'concert')"
              textAlignVertical="center"
              value={localSearchQuery}
              onChangeText={text => {
                setLocalSearchQuery(text);
                if (searchError) setSearchError('');
              }}
              error={searchError}
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="search"
              style={[
                styles.searchBarStyle,
                localSearchQuery && localSearchQuery.length > 0
                  ? styles.inputWithClear
                  : undefined,
              ]}
            />
            {localSearchQuery && localSearchQuery.trim().length > 0 && (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={handleClearSearch}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                activeOpacity={0.7}
              >
                <Text style={styles.clearIcon}>✕</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
        <View style={styles.errorContainer}>
          <ErrorMessage
            message={
              isNetworkError
                ? ERROR_MESSAGES.NETWORK_ERROR
                : ERROR_MESSAGES.API_ERROR
            }
            onRetry={() => refetch()}
          />
        </View>
      </KeyboardAvoidingView>
    );
  }

  if (!data || data.events.length === 0) {
    return (
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.searchContainer}>
          <View style={styles.inputWrapper}>
            <Input
              label="Search Events"
              placeholder="Enter city or keyword (e.g., 'New York' or 'concert')"
              textAlignVertical="center"
              value={localSearchQuery}
              onChangeText={text => {
                setLocalSearchQuery(text);
                if (searchError) setSearchError('');
              }}
              error={searchError}
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="search"
              style={[
                styles.searchBarStyle,
                localSearchQuery && localSearchQuery.length > 0
                  ? styles.inputWithClear
                  : undefined,
              ]}
            />
            {localSearchQuery && localSearchQuery.trim().length > 0 && (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={handleClearSearch}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                activeOpacity={0.7}
              >
                <Text style={styles.clearIcon}>✕</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
        <View style={styles.emptyContainer}>
          <EmptyState
            title={ERROR_MESSAGES.NO_EVENTS}
            message="Try searching with a different city or keyword"
          />
        </View>
      </KeyboardAvoidingView>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.searchContainer}>
        <View style={styles.inputWrapper}>
          <Input
            label="Search Events"
            placeholder="Enter city or keyword (e.g., 'New York' or 'concert')"
            textAlignVertical="center"
            value={localSearchQuery}
            onChangeText={text => {
              setLocalSearchQuery(text);
              if (searchError) setSearchError('');
            }}
            error={searchError}
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="search"
            style={[
              styles.searchBarStyle,
              localSearchQuery && localSearchQuery.length > 0
                ? styles.inputWithClear
                : undefined,
            ]}
          />
          {localSearchQuery && localSearchQuery.trim().length > 0 && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={handleClearSearch}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              activeOpacity={0.7}
            >
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
      <FlatList
        data={data.events}
        renderItem={renderEvent}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        refreshControl={
          <RefreshControl
            refreshing={isFetching && currentPage === 0}
            onRefresh={() => {
              setCurrentPage(0);
              refetch();
            }}
            tintColor={theme.colors.primary}
          />
        }
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  searchContainer: {
    padding: 16,
    paddingBottom: 8,
    backgroundColor: theme.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  inputWrapper: {
    position: 'relative',
  },
  inputWithClear: {
    paddingRight: 40,
  },
  clearButton: {
    position: 'absolute',
    right: 20,
    bottom: 25, // Position from bottom of inputWrapper (accounts for error message space)
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    backgroundColor: theme.colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.colors.border,
    shadowColor: theme.colors.shadow || '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  clearIcon: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    fontWeight: 'bold',
    lineHeight: 16,
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  footerLoader: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    marginTop: 8,
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.textSecondary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  searchBarStyle: {
    height: 50,
    alignContent: 'center',
    alignItems: 'center',
  },
}));
