// Security rules tests. Run with: npm run test:rules (starts the emulator).
import { readFileSync } from 'node:fs';
import { after, before, beforeEach, describe, test } from 'node:test';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';

let env;

const STAFF = {
  dev: { email: 'dev@example.com', role: 'developer' },
  dev2: { email: 'dev2@example.com', role: 'developer' },
  sa: { email: 'sa@example.com', role: 'super_admin' },
  admin: { email: 'admin@example.com', role: 'admin' },
};

function as(uid, email = `${uid}@example.com`) {
  return env.authenticatedContext(uid, { email, email_verified: true }).firestore();
}

const anon = () => env.unauthenticatedContext().firestore();
const visitor = (uid = 'visitor') => env.authenticatedContext(uid, { firebase: { sign_in_provider: 'anonymous' } }).firestore();

function announcement(uid, extra = {}) {
  return {
    title: '公告',
    body: '內容',
    unit: 'chair',
    coverUrl: '',
    pinned: false,
    status: 'published',
    publishedAt: Timestamp.now(),
    authorName: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    createdBy: uid,
    updatedBy: uid,
    ...extra,
  };
}

function complaint(uid, extra = {}) {
  return {
    uid,
    subject: '主旨',
    body: '這是一則測試用的申訴內容。',
    unit: 'other',
    anonymous: true,
    name: '',
    className: '',
    contact: '',
    status: 'new',
    reply: '',
    handledBy: '',
    handledByName: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    ...extra,
  };
}

async function fileComplaint(db, uid, extra = {}) {
  const batch = writeBatch(db);
  batch.set(doc(db, 'complaintGuards', uid), { lastAt: serverTimestamp() });
  const ref = doc(collection(db, 'complaints'));
  batch.set(ref, complaint(uid, extra));
  await batch.commit();
  return ref;
}

before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-cksc-main',
    firestore: { rules: readFileSync('firestore.rules', 'utf8'), host: '127.0.0.1', port: 8080 },
  });
});

after(async () => {
  await env?.cleanup();
});

beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    for (const [uid, s] of Object.entries(STAFF)) {
      await setDoc(doc(db, 'users', uid), { uid, email: s.email, name: uid, displayName: '', photoURL: '', role: s.role });
    }
    await setDoc(doc(db, 'announcements', 'pub'), { ...announcement('admin'), createdAt: Timestamp.now(), updatedAt: Timestamp.now() });
    await setDoc(doc(db, 'announcements', 'draft'), {
      ...announcement('admin', { status: 'draft' }),
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
  });
});

describe('public content', () => {
  test('visitors read published announcements, not drafts', async () => {
    await assertSucceeds(getDoc(doc(anon(), 'announcements', 'pub')));
    await assertFails(getDoc(doc(anon(), 'announcements', 'draft')));
    await assertSucceeds(getDocs(query(collection(anon(), 'announcements'), where('status', '==', 'published'))));
    await assertFails(getDocs(collection(anon(), 'announcements')));
  });

  test('admins read drafts and list everything', async () => {
    await assertSucceeds(getDoc(doc(as('admin'), 'announcements', 'draft')));
    await assertSucceeds(getDocs(collection(as('admin'), 'announcements')));
  });

  test('only staff write content, with valid fields and honest stamps', async () => {
    await assertFails(setDoc(doc(as('stranger'), 'announcements', 'x'), announcement('stranger')));
    await assertFails(setDoc(doc(anon(), 'announcements', 'x'), announcement('nobody')));
    await assertSucceeds(setDoc(doc(as('admin'), 'announcements', 'x'), announcement('admin')));
    await assertFails(setDoc(doc(as('admin'), 'announcements', 'y'), announcement('admin', { unit: 'nope' })));
    await assertFails(setDoc(doc(as('admin'), 'announcements', 'y'), announcement('sa')));
    await assertFails(setDoc(doc(as('admin'), 'announcements', 'y'), announcement('admin', { coverUrl: 'javascript:alert(1)' })));
    await assertFails(setDoc(doc(as('admin'), 'announcements', 'y'), announcement('admin', { extra: true })));
  });

  test('updates keep the original creator', async () => {
    const db = as('admin');
    await assertSucceeds(updateDoc(doc(db, 'announcements', 'pub'), { title: '新標題', updatedAt: serverTimestamp(), updatedBy: 'admin' }));
    await assertFails(updateDoc(doc(db, 'announcements', 'pub'), { createdBy: 'sa', updatedAt: serverTimestamp(), updatedBy: 'admin' }));
    await assertFails(updateDoc(doc(db, 'announcements', 'pub'), { createdAt: serverTimestamp(), updatedAt: serverTimestamp(), updatedBy: 'admin' }));
    await assertFails(updateDoc(doc(db, 'announcements', 'pub'), { title: '冒名', updatedAt: serverTimestamp(), updatedBy: 'sa' }));
  });

  test('admins add and edit officers the way the admin page writes them', async () => {
    const db = as('admin');
    const officer = { term: '81-1', unit: 'chair', position: '會長', name: '王小明', detail: '', order: 10 };
    const ref = doc(collection(db, 'officers'));
    await assertSucceeds(setDoc(ref, {
      ...officer,
      createdAt: serverTimestamp(),
      createdBy: 'admin',
      updatedAt: serverTimestamp(),
      updatedBy: 'admin',
    }));
    await assertSucceeds(updateDoc(ref, { ...officer, name: '王大明', updatedAt: serverTimestamp(), updatedBy: 'admin' }));
    await assertFails(setDoc(doc(as('stranger'), 'officers', 'x'), {
      ...officer,
      createdAt: serverTimestamp(),
      createdBy: 'stranger',
      updatedAt: serverTimestamp(),
      updatedBy: 'stranger',
    }));
  });

  test('officers are public; settings only by super admins', async () => {
    await assertSucceeds(getDocs(collection(anon(), 'officers')));
    const settings = {
      currentTerm: '81-1',
      terms: ['81-1'],
      lead: '簡介',
      email: '',
      instagram: { council: 'cksc.81th' },
      updatedAt: serverTimestamp(),
    };
    await assertFails(setDoc(doc(as('admin'), 'settings', 'site'), { ...settings, updatedBy: 'admin' }));
    await assertSucceeds(setDoc(doc(as('sa'), 'settings', 'site'), { ...settings, updatedBy: 'sa' }));
    await assertFails(setDoc(doc(as('sa'), 'settings', 'site'), { ...settings, currentTerm: '82-1', updatedBy: 'sa' }));
    await assertSucceeds(getDoc(doc(anon(), 'settings', 'site')));
  });
});

describe('role ladder', () => {
  test('admins cannot see or manage accounts', async () => {
    await assertFails(getDocs(collection(as('admin'), 'users')));
    await assertFails(setDoc(doc(as('admin'), 'pendingUsers', 'new@example.com'), {
      email: 'new@example.com', name: '', role: 'admin', invitedBy: 'admin', invitedByName: '', createdAt: serverTimestamp(),
    }));
  });

  test('super admins invite admins and super admins, never developers', async () => {
    const db = as('sa');
    const invite = (email, role) => setDoc(doc(db, 'pendingUsers', email), {
      email, name: '', role, invitedBy: 'sa', invitedByName: '', createdAt: serverTimestamp(),
    });
    await assertSucceeds(invite('a@example.com', 'admin'));
    await assertSucceeds(invite('b@example.com', 'super_admin'));
    await assertFails(invite('c@example.com', 'developer'));
    await assertFails(invite('Mixed@example.com', 'admin'));
  });

  test('developers invite developers', async () => {
    await assertSucceeds(setDoc(doc(as('dev'), 'pendingUsers', 'c@example.com'), {
      email: 'c@example.com', name: '', role: 'developer', invitedBy: 'dev', invitedByName: '', createdAt: serverTimestamp(),
    }));
  });

  test('super admins cannot demote or remove a developer', async () => {
    const db = as('sa');
    await assertFails(updateDoc(doc(db, 'users', 'dev'), { role: 'admin', updatedAt: serverTimestamp() }));
    await assertFails(deleteDoc(doc(db, 'users', 'dev')));
    await assertSucceeds(updateDoc(doc(db, 'users', 'admin'), { role: 'super_admin', updatedAt: serverTimestamp() }));
    await assertFails(updateDoc(doc(db, 'users', 'admin'), { role: 'developer', updatedAt: serverTimestamp() }));
  });

  test('a developer can manage another developer', async () => {
    await assertSucceeds(updateDoc(doc(as('dev'), 'users', 'dev2'), { role: 'admin', updatedAt: serverTimestamp() }));
  });

  test('nobody changes their own role or deletes themselves', async () => {
    await assertFails(updateDoc(doc(as('admin'), 'users', 'admin'), { role: 'developer', updatedAt: serverTimestamp() }));
    await assertFails(updateDoc(doc(as('sa'), 'users', 'sa'), { role: 'developer', updatedAt: serverTimestamp() }));
    await assertFails(updateDoc(doc(as('dev'), 'users', 'dev'), { role: 'admin', updatedAt: serverTimestamp() }));
    await assertFails(deleteDoc(doc(as('dev'), 'users', 'dev')));
    await assertSucceeds(updateDoc(doc(as('admin', STAFF.admin.email), 'users', 'admin'), { photoURL: 'x', updatedAt: serverTimestamp(), email: STAFF.admin.email }));
  });

  test('an invitee activates once, with exactly the invited role', async () => {
    await env.withSecurityRulesDisabled(async (ctx) => {
      await setDoc(doc(ctx.firestore(), 'pendingUsers', 'new@example.com'), {
        email: 'new@example.com', name: '新幹部', role: 'admin', invitedBy: 'sa', invitedByName: '', createdAt: Timestamp.now(),
      });
    });
    const db = as('newbie', 'new@example.com');
    const activate = (role) => {
      const batch = writeBatch(db);
      batch.set(doc(db, 'users', 'newbie'), {
        uid: 'newbie', email: 'new@example.com', name: '新幹部', displayName: '', photoURL: '', role,
        createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
      });
      batch.delete(doc(db, 'pendingUsers', 'new@example.com'));
      return batch.commit();
    };
    await assertFails(activate('developer'));
    await assertSucceeds(activate('admin'));
    await assertSucceeds(getDoc(doc(db, 'users', 'newbie')));
  });

  test('no account without an invite', async () => {
    const db = as('random', 'random@example.com');
    await assertFails(setDoc(doc(db, 'users', 'random'), {
      uid: 'random', email: 'random@example.com', name: '', displayName: '', photoURL: '', role: 'admin',
      createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
    }));
  });
});

describe('complaints', () => {
  test('a visitor files one, reads their own, and is rate limited', async () => {
    const db = visitor('v1');
    const ref = await assertSucceeds(fileComplaint(db, 'v1'));
    await assertSucceeds(getDoc(ref));
    await assertSucceeds(getDocs(query(collection(db, 'complaints'), where('uid', '==', 'v1'))));
    await assertFails(fileComplaint(db, 'v1'));
  });

  test('no complaint without moving the guard, and no impersonation', async () => {
    const db = visitor('v2');
    await assertFails(setDoc(doc(collection(db, 'complaints')), complaint('v2')));
    await assertFails(fileComplaint(db, 'v2', { uid: 'someone-else' }));
    await assertFails(fileComplaint(db, 'v2', { status: 'closed' }));
    await assertFails(fileComplaint(db, 'v2', { anonymous: true, name: '王小明' }));
  });

  test('others cannot read it; staff can answer but not rewrite it', async () => {
    const ref = await fileComplaint(visitor('v3'), 'v3');
    await assertFails(getDoc(doc(visitor('v4'), 'complaints', ref.id)));
    await assertFails(getDocs(collection(visitor('v4'), 'complaints')));
    const admin = as('admin');
    await assertSucceeds(getDocs(collection(admin, 'complaints')));
    await assertSucceeds(updateDoc(doc(admin, 'complaints', ref.id), {
      status: 'processing', reply: '已收到', handledBy: 'admin', handledByName: 'admin', updatedAt: serverTimestamp(),
    }));
    await assertFails(updateDoc(doc(admin, 'complaints', ref.id), { body: '改寫內容的申訴', updatedAt: serverTimestamp() }));
    await assertFails(deleteDoc(doc(admin, 'complaints', ref.id)));
    await assertSucceeds(deleteDoc(doc(as('sa'), 'complaints', ref.id)));
  });
});
