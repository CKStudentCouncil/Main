import { defineBoot } from '#q-app';
import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  browserLocalPersistence,
  browserPopupRedirectResolver,
  connectAuthEmulator,
  indexedDBLocalPersistence,
  initializeAuth,
  signInWithCredential,
} from 'firebase/auth';
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore';

// Web config for the cksc-main project. These keys identify the project; they
// are not secrets. Access is enforced by firestore.rules and storage.rules.
export const firebaseApp = initializeApp({
  apiKey: 'AIzaSyCIEwu8HzeQjg9SQFlGaXb5Q9gPn9rEhR4',
  authDomain: 'cksc-main.firebaseapp.com',
  projectId: 'cksc-main',
  storageBucket: 'cksc-main.firebasestorage.app',
  messagingSenderId: '300754736678',
  appId: '1:300754736678:web:8a46703ee08034a7fb78e7',
  measurementId: 'G-2FLX3YV4FF',
});

export const auth = initializeAuth(firebaseApp, {
  persistence: [indexedDBLocalPersistence, browserLocalPersistence],
  popupRedirectResolver: browserPopupRedirectResolver,
});

export const db = getFirestore(firebaseApp);

// Local development against the emulators only. The fake Google credential
// helper lets scripts sign in as a seeded staff e-mail without a popup.
if (import.meta.env.DEV && import.meta.env.USE_EMULATORS === '1') {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
  Object.assign(window, {
    __ckscDev: {
      signIn: (email: string) =>
        signInWithCredential(
          auth,
          GoogleAuthProvider.credential(JSON.stringify({ sub: email, email, email_verified: true, name: email.split('@')[0] })),
        ),
    },
  });
}

export default defineBoot(() => {
  // Analytics only in production builds, loaded after first paint so it never
  // delays the page; it is skipped where the browser does not support it.
  if (import.meta.env.PROD) {
    const start = () => {
      void import('firebase/analytics').then(async ({ getAnalytics, isSupported }) => {
        if (await isSupported()) getAnalytics(firebaseApp);
      });
    };
    if ('requestIdleCallback' in window) window.requestIdleCallback(start);
    else setTimeout(start, 2000);
  }
});
