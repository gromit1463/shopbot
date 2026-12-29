# Shopbot

npm workspaces + Turborepo monorepo.

```
apps/
  api/            Express API (ESM): barcode lookup + session tokens
  web/            (add) Next.js web build
  mobile/         (add) React Native / Expo app
packages/
  shared/         @shopbot/shared      types + barcode helpers, used by every app
  api-client/     @shopbot/api-client  typed fetch client for the API, works in web and React Native
```

## Commands

```sh
npm install
npm run build     # builds packages/* first, then apps
npm run dev       # watches packages and runs the API on :4200
npm run typecheck
```

The API reads `apps/api/.env` in dev (copy `apps/api/.env.example`). In production, inject the same variables through your host.

## Adding the apps

Create them from the repo root so they join the workspace:

```sh
npx create-next-app@latest apps/web
npx create-expo-app@latest apps/mobile
```

Then give each one the shared packages (use the `name` from each app's package.json for `--workspace`):

```sh
npm install @shopbot/shared @shopbot/api-client --workspace=<web-package-name>
npm install @shopbot/shared @shopbot/api-client --workspace=<mobile-package-name>
```

```ts
import { createShopbotClient } from '@shopbot/api-client'

const api = createShopbotClient({
	baseUrl: process.env.EXPO_PUBLIC_API_URL!, // NEXT_PUBLIC_API_URL on web
	getAccessToken: () => tokenStore.access,
})

const { access, refresh } = await api.startSession()
const product = await api.lookupBarcode('012345678905')
```

## Adding a new shared package

Copy `packages/shared` (package.json, tsconfig.json, `src/`), rename it to `@shopbot/<name>`, and add it as a dependency wherever it is used. npm links matching workspace packages automatically. Packages build to `dist/` so Node, Next and Metro all consume plain ESM plus type declarations.
