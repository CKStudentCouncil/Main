// Seeds the local Firestore emulator with labelled sample content, two staff
// invites and two complaints, so every page can be viewed without touching
// production. Run while `firebase emulators:start --project cksc-main` is up:
//   node scripts/seed-emulator.ts
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment } from '@firebase/rules-unit-testing';
import { Timestamp, collection, doc, setDoc, type Firestore } from 'firebase/firestore';
import { sampleContent } from '../src/data/sample.ts';

const TERM = '81-1';

const env = await initializeTestEnvironment({
  projectId: 'cksc-main',
  firestore: { host: '127.0.0.1', port: 8080, rules: readFileSync('firestore.rules', 'utf8') },
});

await env.clearFirestore();

await env.withSecurityRulesDisabled(async (ctx) => {
  // The test SDK types this as the compat Firestore; it works with the modular API.
  const db = ctx.firestore() as unknown as Firestore;
  const now = Timestamp.now();
  const stamp = { createdAt: now, updatedAt: now, createdBy: 'seed', updatedBy: 'seed' };
  const toTs = (v: unknown) => (v instanceof Date ? Timestamp.fromDate(v) : v);

  await setDoc(doc(db, 'settings', 'site'), {
    currentTerm: TERM,
    terms: ['81-1', '80-2', '80-1'],
    lead: '代表全體建中學生的學生自治組織。',
    email: '',
    instagram: { council: 'cksc.81th', assembly: '', judiciary: 'cksc_jc', election: 'cksc.ec' },
    updatedAt: now,
    updatedBy: 'seed',
  });

  const data = sampleContent(TERM);
  for (const col of ['announcements', 'events', 'documents', 'officers'] as const) {
    for (const record of data[col]) {
      const converted = Object.fromEntries(Object.entries(record).map(([k, v]) => [k, toTs(v)]));
      await setDoc(doc(collection(db, col)), { ...converted, ...stamp });
    }
  }

  for (const [email, role, name] of [
    ['dev@example.com', 'developer', '範例開發者'],
    ['admin@example.com', 'admin', '範例管理員'],
  ] as const) {
    await setDoc(doc(db, 'pendingUsers', email), {
      email,
      name,
      role,
      invitedBy: 'seed',
      invitedByName: 'seed',
      createdAt: now,
    });
  }

  const complaint = (subject: string, body: string, status: string, unit: string) => ({
    uid: 'seed-visitor',
    subject,
    body,
    unit,
    anonymous: true,
    name: '',
    className: '',
    contact: '',
    status,
    reply: status === 'new' ? '' : '範例回覆：已轉交相關單位處理。',
    handledBy: '',
    handledByName: status === 'new' ? '' : '範例管理員',
    createdAt: now,
    updatedAt: now,
  });
  await setDoc(doc(collection(db, 'complaints')), complaint('【範例】午休時間廣播音量', '範例內容：這是一則用來展示後台的範例申訴。', 'new', 'rights'));
  await setDoc(doc(collection(db, 'complaints')), complaint('【範例】福利社結帳動線', '範例內容：這是一則用來展示後台的範例申訴。', 'processing', 'service'));
});

await env.cleanup();
console.log('seeded emulator: settings, sample content, invites for dev@example.com (developer) and admin@example.com (admin)');
