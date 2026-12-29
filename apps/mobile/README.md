# Shopbot Mobile

Expo and React Native app with TypeScript, Expo Router, Tamagui, and NativeWind.

## Run

```sh
npm install
npm start
```

Scan the QR code with Expo Go on a compatible device, or use `npm run ios` / `npm run android` with a simulator or emulator installed. Run `npm run typecheck` to check TypeScript.

Tamagui is configured in `tamagui.config.ts` and provided to all routes from `app/_layout.tsx`. NativeWind is configured through `tailwind.config.js`, `global.css`, Babel, and Metro. Its `className` interop is enabled for Tamagui `YStack` and `SafeAreaView`.
