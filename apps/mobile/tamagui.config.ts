import { defaultConfig } from '@tamagui/config/v6';
import { animations } from '@tamagui/config/animations-reanimated';
import { createTamagui } from 'tamagui';

export const config = createTamagui({ ...defaultConfig, animations });
export default config;

type AppConfig = typeof config;

declare module 'tamagui' {
  interface TamaguiCustomConfig extends AppConfig {}
}
