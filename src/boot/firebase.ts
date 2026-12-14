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
import { FIREBASE_CONFIG } from 'src/data/firebase';
import { prerendering } from 'src/services/prerender';

export const firebaseApp = initializeApp(FIREBASE_CONFIG);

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
  // delays the page; it is skipped where the browser does not support it,
  // and while the build pre-renders pages, which are not visits.
  if (import.meta.env.PROD && !prerendering) {
    const start = () => {
      void import('firebase/analytics').then(async ({ getAnalytics, isSupported }) => {
        if (await isSupported()) getAnalytics(firebaseApp);
      });
    };
    if ('requestIdleCallback' in window) window.requestIdleCallback(start);
    else setTimeout(start, 2000);
  }
});
