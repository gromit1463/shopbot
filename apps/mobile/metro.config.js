const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');
const { withTamagui } = require('@tamagui/cli/metro');

const config = withNativeWind(getDefaultConfig(__dirname), {
  input: './global.css',
});

module.exports = withTamagui(config);
