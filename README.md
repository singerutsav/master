# RailMall Monorepo

This repository contains a simplified scaffold for **RailMall**, a train-centric quick-commerce application. The goal is to provide a production-ready structure with Firebase-based backend, Expo React Native mobile app, Cloud Functions mocks, and seed scripts.

## Contents

- `apps/mobile` – Expo React Native passenger/partner/runner/admin app.
- `packages/ui` – Shared UI components.
- `functions` – Firebase Cloud Functions including a mock PNR service.
- `tools` – Seed scripts for Firestore data.

## Getting Started

1. Install dependencies (monorepo using npm workspaces):

```sh
npm install
```

2. Copy `.env.example` to `.env` and fill in the values.

3. Start the Expo app:

```sh
cd apps/mobile
npm start
```

4. Run Cloud Functions locally:

```sh
cd functions
npm run serve
```

5. Seed Firestore with demo data:

```sh
cd tools
npm run seed
```

## Running Tests

Use the root test command which delegates to workspace tests:

```sh
npm test
```

## Backend Toggle

Set `BACKEND_IMPL=firebase` (default) or `BACKEND_IMPL=nest` to switch implementations.

## TODO

- Integrate real PNR provider `// TODO(real-pnr)`
- Add geo-based ETA calculator `// TODO(geo)`
- Replace mock payments with Razorpay `// TODO(pay)`

