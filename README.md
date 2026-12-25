# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Firebase configuration

Copy `.env.example` to `.env.local` and replace the placeholder values with your Firebase web app configuration from the Firebase console. `.env.local` is ignored by Git.

The `VITE_FIREBASE_*` values are used by the browser and are included in the built app; they are not secrets. Do not put service-account credentials, private keys, or other server secrets in Vite environment variables. Protect Firestore data with `firestore.rules`.

Configure the same variables in your hosting provider's build environment before building or deploying the app.

## Admin project tracker

The admin dashboard stores client projects in the Firestore `projects` collection. Project records contain a client name, project name, status, next milestone, optional target date, and update timestamp. The Firestore rules restrict project reads and writes to the configured admin UID and validate these fields.

Publish the updated `firestore.rules` in Firebase before using the tracker on the deployed site. Until then, project access will remain denied.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
