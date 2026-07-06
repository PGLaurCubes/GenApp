# Pili App

A React Native / Expo app for the Municipality of Pili, Camarines Sur — phone-based login/registration flow and a services home screen.

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

Scan the QR code with the [Expo Go](https://expo.dev/go) app (Android/iOS) to preview it on your phone.

## Project structure

- `App.tsx` — entry point; a simple state machine that switches between screens (no navigation library)
- `src/screens/` — one component per screen (splash, login, register, OTP, home, etc.)
- `src/components/` — shared UI building blocks (buttons, inputs, modals)
- `src/constants/colors.ts` — shared color palette
- `src/types/` — shared TypeScript types

## Notes

- Built for Expo SDK 57. See [AGENTS.md](./AGENTS.md) for version-specific docs.
- User/auth state is kept in memory only (`App.tsx`) — there is no backend yet.
