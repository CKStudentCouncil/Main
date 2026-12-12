import { reactive } from 'vue';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInAnonymously,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, updateDoc, writeBatch } from 'firebase/firestore';
import { auth, db } from 'boot/firebase';
import type { Invite, Role, StaffUser } from 'src/types/models';

// Mirrors roleRank() in firestore.rules.
export const ROLE_RANK: Record<Role, number> = { admin: 1, super_admin: 2, developer: 3 };
export const ROLE_LABEL: Record<Role, string> = { admin: '管理員', super_admin: '超級管理員', developer: '開發者' };
export const ROLES: Role[] = ['admin', 'super_admin', 'developer'];

export function rankOf(role: Role | undefined | null): number {
  return role ? (ROLE_RANK[role] ?? 0) : 0;
}

interface AuthState {
  ready: boolean;
  user: User | null;
  staff: StaffUser | null;
  /** Signed in with Google but holds no staff account and no invite. */
  denied: boolean;
}

export const authState = reactive<AuthState>({ ready: false, user: null, staff: null, denied: false });

/** Roles at or above `min`. The rules enforce the same ladder server-side. */
export function hasRole(min: Role): boolean {
  return rankOf(authState.staff?.role) >= ROLE_RANK[min];
}

/** Whether the current staff member may grant `role` (developer only by a developer). */
export function canGrant(role: Role): boolean {
  if (!hasRole('super_admin')) return false;
  return role !== 'developer' || hasRole('developer');
}

const inflight = new Map<string, Promise<StaffUser | null>>();

async function loadOrActivate(user: User): Promise<StaffUser | null> {
  const ref = doc(db, 'users', user.uid);
  const snap = await getDoc(ref);
  if (snap.exists()) {
    const data = snap.data() as StaffUser;
    const email = (user.email ?? '').toLowerCase();
    const profile = { email, displayName: user.displayName ?? '', photoURL: user.photoURL ?? '' };
    if (data.email !== profile.email || data.displayName !== profile.displayName || data.photoURL !== profile.photoURL) {
      // Keep the Google profile fresh; the rules allow nothing else on one's own doc.
      await updateDoc(ref, { ...profile, updatedAt: serverTimestamp() }).catch(() => undefined);
      Object.assign(data, profile);
    }
    return { ...data, uid: user.uid };
  }

  // First sign-in of an invited staff member: create the account from the
  // invite and consume the invite in one batch (firestore.rules checks both).
  const email = (user.email ?? '').toLowerCase();
  if (!email || !user.emailVerified) return null;
  const inviteRef = doc(db, 'pendingUsers', email);
  const invite = await getDoc(inviteRef).catch(() => null);
  if (!invite?.exists()) return null;
  const inv = invite.data() as Invite;
  const account = {
    uid: user.uid,
    email,
    name: inv.name ?? '',
    displayName: user.displayName ?? '',
    photoURL: user.photoURL ?? '',
    role: inv.role,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  const batch = writeBatch(db);
  batch.set(ref, account);
  batch.delete(inviteRef);
  await batch.commit();
  return { ...account, createdAt: undefined, updatedAt: undefined } as StaffUser;
}

async function refresh(user: User | null): Promise<void> {
  authState.user = user;
  if (!user || user.isAnonymous) {
    authState.staff = null;
    authState.denied = false;
    return;
  }
  let task = inflight.get(user.uid);
  if (!task) {
    task = loadOrActivate(user).finally(() => inflight.delete(user.uid));
    inflight.set(user.uid, task);
  }
  try {
    const staff = await task;
    if (authState.user?.uid !== user.uid) return; // signed out meanwhile
    authState.staff = staff;
    authState.denied = !staff;
  } catch {
    authState.staff = null;
    authState.denied = true;
  }
}

let ready: Promise<void> | null = null;

/** Resolves once Firebase has restored the session and the staff profile. */
export function initAuth(): Promise<void> {
  if (!ready) {
    ready = new Promise((resolve) => {
      onAuthStateChanged(auth, (user) => {
        void refresh(user).finally(() => {
          authState.ready = true;
          resolve();
        });
      });
    });
  }
  return ready;
}

export async function signInWithGoogle(): Promise<void> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(auth, provider);
  await refresh(cred.user);
}

export async function signOut(): Promise<void> {
  await firebaseSignOut(auth);
  authState.staff = null;
  authState.denied = false;
}

/** Complaints need a uid for the rate limit; visitors get an anonymous one. */
export async function ensureVisitor(): Promise<User> {
  await initAuth();
  if (auth.currentUser) return auth.currentUser;
  const cred = await signInAnonymously(auth);
  return cred.user;
}

export function staffName(): string {
  const s = authState.staff;
  return s?.name || s?.displayName || s?.email || '';
}
