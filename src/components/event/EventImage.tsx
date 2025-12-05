import React from 'react';
import { View, StyleProp, ImageStyle } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { StyleSheet } from 'react-native-unistyles';
import { EventImage as EventImageType } from '../../types/event';

interface EventImageProps {
  images: EventImageType[];
  style?: StyleProp<ImageStyle>;
  fallbackSource?: number;
}

const EventImageComponent: React.FC<EventImageProps> = ({
  images,
  style,
  fallbackSource,
}) => {
  // Get the best quality image (prefer non-fallback, largest size)
  const getImageUrl = () => {
    if (!images || images.length === 0) {
      return null;
    }

    // Prefer non-fallback images
    const nonFallbackImages = images.filter(img => !img.fallback);
    if (nonFallbackImages.length > 0) {
      // Sort by width (descending) to get largest
      const sorted = [...nonFallbackImages].sort((a, b) => b.width - a.width);
      return sorted[0].url;
    }

    // Fallback to any image
    const sorted = [...images].sort((a, b) => b.width - a.width);
    return sorted[0].url;
  };

  const imageUrl = getImageUrl();

  if (!imageUrl && !fallbackSource) {
    return <View style={[styles.placeholder, style]} />;
  }

  return (
    <FastImage
      source={
        imageUrl
          ? {
              uri: imageUrl,
              cache: FastImage.cacheControl.web,
              priority: FastImage.priority.high,
            }
          : fallbackSource
      }
      // @ts-expect-error - FastImage uses its own ImageStyle type that's incompatible with RN's ImageStyle
      style={[styles.image, style]}
      resizeMode={FastImage.resizeMode.cover}
      defaultSource={fallbackSource}
    />
  );
};

const styles = StyleSheet.create(theme => ({
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    backgroundColor: theme.colors.surface,
    width: '100%',
    height: '100%',
  },
}));

export const EventImage = React.memo(EventImageComponent);
