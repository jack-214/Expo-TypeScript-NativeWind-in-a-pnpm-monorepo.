# music-app monorepo

A `pnpm` monorepo with:

- `apps/frontend`: Expo + NativeWind (React Native, TypeScript)
- `apps/backend`: Express API (TypeScript)

## Prerequisites

- Node.js 20+
- pnpm 10+

## Install

```bash
pnpm install
```

This repo uses Expo + `pnpm` monorepo workarounds (similar to the linked byCedric setup):

- `node-linker=hoisted`
- `strict-peer-dependencies=false`

If dependencies were previously installed with a different pnpm linker/store setup, clean and reinstall:

```bash
rm -rf node_modules apps/frontend/node_modules
pnpm install
```

## Run

Start both apps in parallel:

```bash
pnpm dev
```

Run only frontend:

```bash
pnpm dev:frontend
```

Run iOS directly:

```bash
pnpm ios
```

Run only backend:

```bash
pnpm dev:backend
```

Backend default URL: `http://localhost:3000`
