# React Native To-Do App (TypeScript) — Firebase Auth

This is a **React Native CLI** project skeleton for Android with **TypeScript**, **Firebase Authentication**, and a **Tasks Context** persisted to AsyncStorage.

## Features
- Email/password **Register & Login** (Firebase).
- Add, edit, delete, complete tasks.
- Each task: **title, description, date-time (due), priority**.
- List with status + **combined sort**: overdue first, then sooner deadlines, then higher priority.
- Clean file structure + comments.

## Quick Start
1) Create a fresh RN TS project (generates android/ios):
```bash
npx react-native init TodoApp --template react-native-template-typescript
```
2) Copy the **files from this repo** into your project root (overwrite `package.json`, add `/src`, etc.).

3) Install dependencies:
```bash
npm install
cd android && ./gradlew clean && cd ..   # optional first build fix
```

4) Add your Firebase config in `src/services/firebase.ts`:
```ts
const firebaseConfig = {
  apiKey: '...',
  authDomain: '...',
  projectId: '...',
  appId: '...',
};
```

5) Run on Android:
```bash
npm run android
```

## Notes
- Uses **Context + useReducer** for state (easy to reason about).
- Persists per-user tasks using key `tasks:<uid>` in AsyncStorage.
- See `src/utils/sort.ts` for the sort algorithm.
