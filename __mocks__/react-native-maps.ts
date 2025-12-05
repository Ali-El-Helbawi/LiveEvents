import React from 'react';
import { View, Text } from 'react-native';

/**
 * Mock for react-native-maps
 * Provides basic mock components for testing
 */

export const MapView = (props: any) => {
  return (
    <View testID="map-view" {...props}>
      {props.children}
    </View>
  );
};

export const Marker = (props: any) => {
  return (
    <View testID="map-marker" {...props}>
      {props.children}
    </View>
  );
};

export const Polyline = (props: any) => {
  return <View testID="map-polyline" {...props} />;
};

export const Polygon = (props: any) => {
  return <View testID="map-polygon" {...props} />;
};

export const Circle = (props: any) => {
  return <View testID="map-circle" {...props} />;
};

export const PROVIDER_GOOGLE = 'google';
export const PROVIDER_DEFAULT = 'default';

export const MAP_TYPES = {
  STANDARD: 'standard',
  SATELLITE: 'satellite',
  HYBRID: 'hybrid',
  TERRAIN: 'terrain',
  NONE: 'none',
};

export default {
  MapView,
  Marker,
  Polyline,
  Polygon,
  Circle,
  PROVIDER_GOOGLE,
  PROVIDER_DEFAULT,
  MAP_TYPES,
};
