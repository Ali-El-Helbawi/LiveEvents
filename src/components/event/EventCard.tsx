import React, { useEffect } from 'react';
import { View, Text, Pressable, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { Event } from '../../types/event';
import { EventImage } from './EventImage';
import { formatEventDate, formatEventTime } from '../../helpers/dateFormat';
import { StyleSheet } from 'react-native-unistyles';
import { useFavorites } from '../../hooks/useFavorites';

interface EventCardProps {
  event: Event;
  onPress: (event: Event) => void;
}

const EventCardComponent: React.FC<EventCardProps> = ({ event, onPress }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(event.id);

  // Animation values
  const favoriteScale = useSharedValue(1);
  const favoriteRotation = useSharedValue(0);
  const cardScale = useSharedValue(1);

  // Animate favorite button when favorite state changes
  useEffect(() => {
    if (favorite) {
      // Smooth scale up and rotate when favorited
      favoriteScale.value = withSequence(
        withSpring(1.4, { damping: 12, stiffness: 150, mass: 0.8 }),
        withSpring(1, { damping: 15, stiffness: 120, mass: 1 }),
      );
      favoriteRotation.value = withSpring(360, {
        damping: 15,
        stiffness: 100,
        mass: 1,
      });
    } else {
      // Smooth reset when unfavorited
      favoriteScale.value = withSpring(1, {
        damping: 15,
        stiffness: 120,
        mass: 1,
      });
      favoriteRotation.value = withSpring(0, {
        damping: 15,
        stiffness: 100,
        mass: 1,
      });
    }
  }, [favorite, favoriteScale, favoriteRotation]);

  const handleFavoritePress = (e: any) => {
    e?.stopPropagation?.();
    // Smooth pulse animation on press
    favoriteScale.value = withSequence(
      withTiming(1.15, { duration: 80 }),
      withSpring(1, { damping: 15, stiffness: 120, mass: 1 }),
    );
    toggleFavorite(event);
  };

  const handleCardPress = () => {
    // Smooth scale animation on card press
    cardScale.value = withSequence(
      withTiming(0.97, { duration: 80 }),
      withSpring(1, { damping: 18, stiffness: 200, mass: 1 }),
    );
    onPress(event);
  };

  // Animated styles
  const favoriteAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: favoriteScale.value },
        { rotate: `${favoriteRotation.value}deg` },
      ],
    };
  });

  const cardAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: cardScale.value }],
    };
  });

  const category =
    event.classifications?.[0]?.genre?.name ||
    event.classifications?.[0]?.segment?.name ||
    'Event';

  const venueName =
    event.venue?.name || event._embedded?.venues?.[0]?.name || 'Venue TBA';
  const eventDate = event.dates?.start?.localDate;
  // Prefer dateTime (full datetime) over localTime (time only)
  // If only localTime exists, combine it with localDate
  const eventTime =
    event.dates?.start?.dateTime ||
    (event.dates?.start?.localTime && event.dates?.start?.localDate
      ? `${event.dates.start.localDate}T${event.dates.start.localTime}`
      : undefined);

  return (
    <Animated.View style={cardAnimatedStyle}>
      <Pressable
        style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        onPress={handleCardPress}
      >
        <View style={styles.imageContainer}>
          <EventImage images={event.images || []} style={styles.image} />
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={handleFavoritePress}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            activeOpacity={1}
          >
            <Animated.Text style={[styles.favoriteIcon, favoriteAnimatedStyle]}>
              {favorite ? '❤️' : '🤍'}
            </Animated.Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={2}>
            {event.name}
          </Text>

          <View style={styles.infoRow}>
            <Text style={styles.date}>
              {formatEventDate(eventDate)}{' '}
              {eventTime && `• ${formatEventTime(eventTime)}`}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.venue} numberOfLines={1}>
              📍 {venueName}
            </Text>
          </View>

          <View style={styles.categoryContainer}>
            <Text style={styles.category}>{category}</Text>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
};

export const EventCard = React.memo(EventCardComponent);

const styles = StyleSheet.create(theme => ({
  card: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardPressed: {
    opacity: 0.9,
  },
  imageContainer: {
    width: '100%',
    height: 200,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteIcon: {
    fontSize: 20,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    lineHeight: theme.typography.h3.lineHeight,
    color: theme.colors.text,
    marginBottom: 8,
  },
  infoRow: {
    marginBottom: 6,
  },
  date: {
    fontSize: theme.typography.caption.fontSize,
    fontWeight: theme.typography.caption.fontWeight,
    lineHeight: theme.typography.caption.lineHeight,
    color: theme.colors.textSecondary,
  },
  venue: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    lineHeight: theme.typography.body.lineHeight,
    color: theme.colors.text,
  },
  categoryContainer: {
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  category: {
    fontSize: theme.typography.caption.fontSize,
    fontWeight: theme.typography.caption.fontWeight,
    lineHeight: theme.typography.caption.lineHeight,
    color: theme.colors.primary,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    overflow: 'hidden',
  },
}));
