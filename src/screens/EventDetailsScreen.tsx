import React, { useCallback, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Linking,
  TouchableOpacity,
  Alert,
  Platform,
  Pressable,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  FadeIn,
  FadeInDown,
} from 'react-native-reanimated';
import { useRoute } from '@react-navigation/native';
import MapView, { Marker } from 'react-native-maps';
import { StyleSheet } from 'react-native-unistyles';
import { Event } from '../types/event';
import { EventImage, Button } from '../components';
import { useFavorites } from '../hooks/useFavorites';
import {
  formatEventDateTime,
  formatEventDate,
  formatEventTime,
} from '../helpers/dateFormat';

type RouteProp = {
  key: string;
  name: string;
  params: {
    event: Event;
  };
};

export const EventDetailsScreen: React.FC = () => {
  const route = useRoute<RouteProp>();
  const { event } = route.params;
  const { isFavorite, toggleFavorite } = useFavorites();

  const favorite = isFavorite(event.id);

  // Animation values for favorite button
  const favoriteScale = useSharedValue(1);
  const favoriteRotation = useSharedValue(0);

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

  const handleToggleFavorite = useCallback(() => {
    // Smooth pulse animation on press
    favoriteScale.value = withSequence(
      withTiming(1.15, { duration: 80 }),
      withSpring(1, { damping: 15, stiffness: 120, mass: 1 }),
    );
    toggleFavorite(event);
  }, [event, toggleFavorite, favoriteScale]);

  // Animated style for favorite button
  const favoriteAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: favoriteScale.value },
        { rotate: `${favoriteRotation.value}deg` },
      ],
    };
  });
  const venue = event.venue || event._embedded?.venues?.[0];
  const latitude = venue?.location?.latitude
    ? parseFloat(venue.location.latitude)
    : null;
  const longitude = venue?.location?.longitude
    ? parseFloat(venue.location.longitude)
    : null;

  const handleBuyTickets = useCallback(async () => {
    if (!event.url) {
      Alert.alert('No Tickets', 'Ticket information not available');
      return;
    }

    try {
      const url = event.url.trim();

      // Validate URL format
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        Alert.alert('Error', 'Invalid ticket URL format');
        return;
      }

      // On Android, canOpenURL can be unreliable for HTTP/HTTPS URLs
      // So we try to open directly and catch errors instead
      if (Platform.OS === 'android') {
        // For Android, try opening directly - the system will handle it
        await Linking.openURL(url);
      } else {
        // For iOS, check first (more reliable on iOS)
        const canOpen = await Linking.canOpenURL(url);
        if (canOpen) {
          await Linking.openURL(url);
        } else {
          Alert.alert('Error', 'Cannot open ticket URL');
        }
      }
    } catch (error) {
      console.error('Error opening ticket URL:', error);
      Alert.alert('Error', 'Failed to open ticket URL. Please try again.');
    }
  }, [event.url]);

  const handleOpenLocation = useCallback(async () => {
    if (!latitude || !longitude) {
      Alert.alert(
        'Location Unavailable',
        'Location information is not available for this venue.',
      );
      return;
    }

    try {
      // Try to open in Google Maps first (works on both iOS and Android)
      const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

      // Alternative: Use native maps app
      // iOS: maps://maps.apple.com/?q=lat,lon
      // Android: geo:lat,lon
      const nativeMapsUrl =
        Platform.OS === 'ios'
          ? `maps://maps.apple.com/?q=${latitude},${longitude}`
          : `geo:${latitude},${longitude}?q=${latitude},${longitude}`;

      // Try native maps first, fallback to Google Maps
      const canOpenNative = await Linking.canOpenURL(nativeMapsUrl);
      if (canOpenNative) {
        await Linking.openURL(nativeMapsUrl);
      } else {
        const canOpenGoogle = await Linking.canOpenURL(googleMapsUrl);
        if (canOpenGoogle) {
          await Linking.openURL(googleMapsUrl);
        } else {
          Alert.alert('Error', 'Unable to open maps application');
        }
      }
    } catch (error) {
      console.error('Error opening location:', error);
      Alert.alert('Error', 'Failed to open location in maps');
    }
  }, [latitude, longitude]);

  const category =
    event.classifications?.[0]?.genre?.name ||
    event.classifications?.[0]?.segment?.name ||
    'Event';

  const eventDate = event.dates?.start?.localDate;
  // Prefer dateTime (full datetime) over localTime (time only)
  // If only localTime exists, combine it with localDate
  const eventTime =
    event.dates?.start?.dateTime ||
    (event.dates?.start?.localTime && event.dates?.start?.localDate
      ? `${event.dates.start.localDate}T${event.dates.start.localTime}`
      : undefined);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Animated.View
        style={styles.imageContainer}
        entering={FadeIn.duration(400).springify()}
      >
        <EventImage images={event.images || []} style={styles.image} />
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={handleToggleFavorite}
          activeOpacity={1}
        >
          <Animated.Text style={[styles.favoriteIcon, favoriteAnimatedStyle]}>
            {favorite ? '❤️' : '🤍'}
          </Animated.Text>
        </TouchableOpacity>
      </Animated.View>

      <Animated.View
        style={styles.details}
        entering={FadeInDown.delay(150).duration(500).springify()}
      >
        <Text style={styles.title}>{event.name}</Text>

        <View style={styles.infoSection}>
          <Text style={styles.label}>Date & Time</Text>
          <Text style={styles.value}>
            {formatEventDate(eventDate)}{' '}
            {eventTime && `• ${formatEventTime(eventTime)}`}
          </Text>
        </View>

        {venue && (
          <View style={styles.infoSection}>
            <Text style={styles.label}>Venue</Text>
            <Text style={styles.value}>{venue.name}</Text>
            {venue.address && (
              <Pressable onPress={handleOpenLocation}>
                <Text style={[styles.secondaryValue, styles.addressLink]}>
                  📍 {venue.address.line1}
                  {venue.city?.name && `, ${venue.city.name}`}
                  {venue.state?.stateCode && `, ${venue.state.stateCode}`}
                </Text>
              </Pressable>
            )}
          </View>
        )}

        {category && (
          <View style={styles.infoSection}>
            <Text style={styles.label}>Category</Text>
            <Text style={styles.value}>{category}</Text>
          </View>
        )}

        {event.description && (
          <View style={styles.infoSection}>
            <Text style={styles.label}>Description</Text>
            <Text style={styles.description}>{event.description}</Text>
          </View>
        )}

        {latitude && longitude && (
          <View style={styles.infoSection}>
            <Text style={styles.label}>Location</Text>
            <Pressable onPress={handleOpenLocation}>
              <View style={styles.mapContainer}>
                <MapView
                  style={styles.map}
                  initialRegion={{
                    latitude,
                    longitude,
                    latitudeDelta: 0.01,
                    longitudeDelta: 0.01,
                  }}
                  scrollEnabled={false}
                  zoomEnabled={false}
                >
                  <Marker
                    coordinate={{
                      latitude,
                      longitude,
                    }}
                    title={venue?.name}
                  />
                </MapView>
                <View style={styles.mapOverlay}>
                  <Text style={styles.mapOverlayText}>Tap to open in Maps</Text>
                </View>
              </View>
            </Pressable>
          </View>
        )}

        <Button
          title="Buy Tickets"
          onPress={handleBuyTickets}
          variant="primary"
          style={styles.buyButton}
        />
      </Animated.View>
    </ScrollView>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    paddingBottom: 32,
  },
  imageContainer: {
    width: '100%',
    height: 300,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  favoriteButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteIcon: {
    fontSize: 24,
  },
  details: {
    padding: 20,
  },
  title: {
    fontSize: theme.typography.h1.fontSize,
    fontWeight: theme.typography.h1.fontWeight,
    lineHeight: theme.typography.h1.lineHeight,
    color: theme.colors.text,
    marginBottom: 20,
  },
  infoSection: {
    marginBottom: 24,
  },
  label: {
    fontSize: theme.typography.captionBold.fontSize,
    fontWeight: theme.typography.captionBold.fontWeight,
    lineHeight: theme.typography.captionBold.lineHeight,
    color: theme.colors.textSecondary,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    lineHeight: theme.typography.body.lineHeight,
    color: theme.colors.text,
    marginBottom: 4,
  },
  secondaryValue: {
    fontSize: theme.typography.caption.fontSize,
    fontWeight: theme.typography.caption.fontWeight,
    lineHeight: theme.typography.caption.lineHeight,
    color: theme.colors.textSecondary,
  },
  addressLink: {
    marginTop: 4,
    color: theme.colors.primary,
    textDecorationLine: 'underline',
  },
  description: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    lineHeight: 24,
    color: theme.colors.text,
  },
  mapContainer: {
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 8,
    borderWidth: 1,
    borderColor: theme.colors.border,
    position: 'relative',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  mapOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  mapOverlayText: {
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
    lineHeight: theme.typography.caption.lineHeight,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  buyButton: {
    marginTop: 8,
  },
}));
