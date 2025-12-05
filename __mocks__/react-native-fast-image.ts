import React from 'react';
import { Image, ImageProps } from 'react-native';

/**
 * Mock for @d11/react-native-fast-image
 * Falls back to standard React Native Image component
 */
const FastImage = (props: ImageProps) => {
  return <Image {...props} />;
};

FastImage.priority = {
  low: 'low',
  normal: 'normal',
  high: 'high',
};

FastImage.resizeMode = {
  contain: 'contain',
  cover: 'cover',
  stretch: 'stretch',
  center: 'center',
};

FastImage.cacheControl = {
  immutable: 'immutable',
  web: 'web',
  cacheOnly: 'cacheOnly',
};

FastImage.preload = jest.fn(() => Promise.resolve());

export default FastImage;
