module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['module:@react-native/babel-preset'],
    plugins: [
      'react-native-worklets/plugin', // Used by reanimated v4, must be last
      [
        'react-native-unistyles/plugin',
        {
          root: 'src', // Process all files under src folder
        },
      ],
    ],
  };
};
