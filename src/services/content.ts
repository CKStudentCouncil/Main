import { reactive } from 'vue';
import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getCountFromServer,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  startAfter,
  updateDoc,
  where,
  writeBatch,
  type DocumentData,
  type QueryConstraint,
  type QueryDocumentSnapshot,
  type QuerySnapshot,
} from 'firebase/firestore';
import { auth, db } from 'boot/firebase';
import { DEFAULT_SETTINGS, UNITS } from 'src/data/org';
import { ensureVisitor, staffName } from 'src/services/auth';
import { track } from 'src/services/prerender';
import { newReference } from 'src/utils/reference';
import type {
  Announcement,
  Complaint,
  ComplaintStatus,
  CouncilDocument,
  CouncilEvent,
  Invite,
  Officer,
  Role,
  SiteSettings,
  StaffUser,
  UnitKey,
} from 'src/types/models';

function rows<T>(snap: QuerySnapshot<DocumentData>): T[] {
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T);
}

function currentUid(): string {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('not-signed-in');
  return uid;
}

/** Create (id null) or update a content record, stamping who and when. */
async function saveRecord(col: string, id: string | null, data: Record<string, unknown>): Promise<string> {
  const uid = currentUid();
  if (id) {
    await updateDoc(doc(db, col, id), { ...data, updatedAt: serverTimestamp(), updatedBy: uid });
    return id;
  }
  const ref = doc(collection(db, col));
  await setDoc(ref, {
    ...data,
    createdAt: serverTimestamp(),
    createdBy: uid,
    updatedAt: serverTimestamp(),
    updatedBy: uid,
  });
  return ref.id;
}

export async function removeRecord(col: string, id: string): Promise<void> {
  await deleteDoc(doc(db, col, id));
}

// ---------------------------------------------------------------- settings

// A plain, editable copy. structuredClone cannot copy the reactive proxies
// that the settings' nested arrays and objects become inside `site`.
export function copySettings(s: SiteSettings): SiteSettings {
  return {
    currentTerm: s.currentTerm,
    terms: [...s.terms],
    lead: s.lead,
    email: s.email,
    instagram: { ...s.instagram },
  };
}

export const site = reactive<{ loaded: boolean; settings: SiteSettings }>({
  loaded: false,
  settings: copySettings(DEFAULT_SETTINGS),
});

let settingsTask: Promise<void> | null = null;

export function loadSettings(force = false): Promise<void> {
  if (!settingsTask || force) {
    settingsTask = track(getDoc(doc(db, 'settings', 'site')))
      .then((snap) => {
        if (snap.exists()) {
          const data = snap.data() as Partial<SiteSettings>;
          site.settings = {
            ...DEFAULT_SETTINGS,
            ...data,
            instagram: { ...DEFAULT_SETTINGS.instagram, ...(data.instagram ?? {}) },
            terms: data.terms?.length ? data.terms : DEFAULT_SETTINGS.terms,
          };
        }
      })
      .catch(() => undefined)
      .finally(() => {
        site.loaded = true;
      });
  }
  return settingsTask;
}

export async function saveSettings(settings: SiteSettings): Promise<void> {
  const { updatedAt: _a, updatedBy: _b, ...data } = settings;
  void _a;
  void _b;
  await setDoc(doc(db, 'settings', 'site'), { ...data, updatedAt: serverTimestamp(), updatedBy: currentUid() });
  site.settings = copySettings(settings);
}

// ----------------------------------------------------------- announcements

export interface Page<T> {
  items: T[];
  cursor: QueryDocumentSnapshot<DocumentData> | null;
}

export async function listAnnouncements(opts: {
  unit?: UnitKey | null;
  size?: number;
  after?: QueryDocumentSnapshot<DocumentData> | null;
} = {}): Promise<Page<Announcement>> {
  const size = opts.size ?? 20;
  const constraints: QueryConstraint[] = [where('status', '==', 'published')];
  if (opts.unit) constraints.push(where('unit', '==', opts.unit));
  constraints.push(orderBy('publishedAt', 'desc'));
  if (opts.after) constraints.push(startAfter(opts.after));
  constraints.push(limit(size));
  const snap = await track(getDocs(query(collection(db, 'announcements'), ...constraints)));
  return {
    items: rows<Announcement>(snap),
    cursor: snap.docs.length === size ? (snap.docs[snap.docs.length - 1] ?? null) : null,
  };
}

/** Latest published, pinned ones first (pinning is a display order, not a filter). */
export async function latestAnnouncements(count: number): Promise<Announcement[]> {
  const { items } = await listAnnouncements({ size: 30 });
  const pinned = items.filter((a) => a.pinned);
  const rest = items.filter((a) => !a.pinned);
  return [...pinned, ...rest].slice(0, count);
}

export async function getAnnouncement(id: string): Promise<Announcement | null> {
  try {
    const snap = await track(getDoc(doc(db, 'announcements', id)));
    return snap.exists() ? ({ id: snap.id, ...snap.data() } as Announcement) : null;
  } catch {
    // Drafts are unreadable to visitors; treat as not found.
    return null;
  }
}

export type AnnouncementInput = Omit<Announcement, 'id' | 'createdAt' | 'updatedAt' | 'createdBy' | 'updatedBy'>;

export function saveAnnouncement(id: string | null, data: AnnouncementInput): Promise<string> {
  return saveRecord('announcements', id, { ...data, authorName: data.authorName || staffName() });
}

// ------------------------------------------------------------------ events

export async function listEvents(when: 'upcoming' | 'past', size = 50): Promise<CouncilEvent[]> {
  // An event that started today still counts as upcoming until midnight.
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const now = Timestamp.fromDate(startOfToday);
  const q =
    when === 'upcoming'
      ? query(
          collection(db, 'events'),
          where('status', '==', 'published'),
          where('startAt', '>=', now),
          orderBy('startAt', 'asc'),
          limit(size),
        )
      : query(
          collection(db, 'events'),
          where('status', '==', 'published'),
          where('startAt', '<', now),
          orderBy('startAt', 'desc'),
          limit(size),
        );
  return rows<CouncilEvent>(await track(getDocs(q)));
}

export type EventInput = Omit<CouncilEvent, 'id' | 'createdAt' | 'updatedAt' | 'createdBy' | 'updatedBy'>;

export function saveEvent(id: string | null, data: EventInput): Promise<string> {
  return saveRecord('events', id, data);
}

// --------------------------------------------------------------- documents

export async function listDocuments(): Promise<CouncilDocument[]> {
  const q = query(collection(db, 'documents'), where('status', '==', 'published'), orderBy('date', 'desc'), limit(300));
  return rows<CouncilDocument>(await track(getDocs(q)));
}

export type DocumentInput = Omit<CouncilDocument, 'id' | 'createdAt' | 'updatedAt' | 'createdBy' | 'updatedBy'>;

export function saveDocument(id: string | null, data: DocumentInput): Promise<string> {
  return saveRecord('documents', id, data);
}

/** Old-site publications (src/data/archive.ts) whose url is not on the site yet. */
export async function missingArchiveDocuments(existingUrls: Iterable<string>) {
  const { PUBLICATION_ARCHIVE } = await import('src/data/archive');
  const have = new Set(existingUrls);
  return PUBLICATION_ARCHIVE.filter((d) => !have.has(d.url));
}

/** Files the given old-site publications as published 刊物. Returns how many were written. */
export async function importArchiveDocuments(list: Awaited<ReturnType<typeof missingArchiveDocuments>>): Promise<number> {
  for (const d of list) {
    const [y = 0, m = 1, day = 1] = d.date.split('-').map(Number);
    await saveDocument(null, {
      title: d.title,
      kind: 'publication',
      term: d.term,
      unit: d.unit,
      url: d.url,
      date: Timestamp.fromDate(new Date(y, m - 1, day, 12)),
      note: '',
      status: 'published',
    });
  }
  return list.length;
}

// ---------------------------------------------------------------- officers

const UNIT_ORDER = new Map(UNITS.map((u, i) => [u.key, i]));

export function sortOfficers(list: Officer[]): Officer[] {
  return [...list].sort(
    (a, b) =>
      (UNIT_ORDER.get(a.unit) ?? 99) - (UNIT_ORDER.get(b.unit) ?? 99) ||
      a.order - b.order ||
      a.name.localeCompare(b.name, 'zh-Hant'),
  );
}

export async function listOfficers(term: string, unit?: UnitKey): Promise<Officer[]> {
  const constraints: QueryConstraint[] = [where('term', '==', term)];
  if (unit) constraints.push(where('unit', '==', unit));
  return sortOfficers(rows<Officer>(await track(getDocs(query(collection(db, 'officers'), ...constraints)))));
}

export type OfficerInput = Omit<Officer, 'id' | 'createdAt' | 'updatedAt' | 'createdBy' | 'updatedBy'>;

export function saveOfficer(id: string | null, data: OfficerInput): Promise<string> {
  return saveRecord('officers', id, data);
}

// -------------------------------------------------------------- complaints

export type ComplaintInput = Pick<Complaint, 'subject' | 'body' | 'unit' | 'anonymous' | 'name' | 'className' | 'contact'>;

/**
 * Files a complaint. The rate-limit guard and the complaint are written in
 * one batch; firestore.rules refuses a second one within a minute.
 */
export async function submitComplaint(input: ComplaintInput): Promise<string> {
  const user = await ensureVisitor();
  const ref = doc(db, 'complaints', newReference());
  const batch = writeBatch(db);
  batch.set(doc(db, 'complaintGuards', user.uid), { lastAt: serverTimestamp() });
  batch.set(ref, {
    ...input,
    name: input.anonymous ? '' : input.name,
    className: input.anonymous ? '' : input.className,
    contact: input.anonymous ? '' : input.contact,
    uid: user.uid,
    status: 'new',
    reply: '',
    handledBy: '',
    handledByName: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  await batch.commit();
  return ref.id;
}

/** Complaints filed from this browser (its anonymous or signed-in uid). */
export async function listMyComplaints(): Promise<Complaint[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];
  const list = rows<Complaint>(await getDocs(query(collection(db, 'complaints'), where('uid', '==', uid))));
  return list.sort((a, b) => (b.createdAt?.toMillis() ?? 0) - (a.createdAt?.toMillis() ?? 0));
}

export async function listComplaints(): Promise<Complaint[]> {
  return rows<Complaint>(await getDocs(query(collection(db, 'complaints'), orderBy('createdAt', 'desc'), limit(300))));
}

export async function updateComplaint(id: string, data: { status: ComplaintStatus; reply: string }): Promise<void> {
  await updateDoc(doc(db, 'complaints', id), {
    ...data,
    handledBy: currentUid(),
    handledByName: staffName(),
    updatedAt: serverTimestamp(),
  });
}

// ------------------------------------------------------------ admin lists

// Admin lists sort by the date each row shows, newest first.
const LIST_ORDER = { announcements: 'publishedAt', events: 'startAt', documents: 'date' } as const;

export async function listAll<T>(col: keyof typeof LIST_ORDER): Promise<T[]> {
  return rows<T>(await getDocs(query(collection(db, col), orderBy(LIST_ORDER[col], 'desc'), limit(500))));
}

/** Server-side count: one read per 1000 matches, not one per document. */
export async function countWhere(col: string, field: string, value: string): Promise<number> {
  const snap = await getCountFromServer(query(collection(db, col), where(field, '==', value)));
  return snap.data().count;
}

// ---------------------------------------------------------------- accounts

export async function listStaff(): Promise<StaffUser[]> {
  const snap = await getDocs(collection(db, 'users'));
  return snap.docs.map((d) => ({ ...(d.data() as StaffUser), uid: d.id }));
}

export async function listInvites(): Promise<Invite[]> {
  const snap = await getDocs(collection(db, 'pendingUsers'));
  return snap.docs.map((d) => ({ ...(d.data() as Invite), email: d.id }));
}

export async function inviteStaff(email: string, name: string, role: Role): Promise<void> {
  const key = email.trim().toLowerCase();
  await setDoc(doc(db, 'pendingUsers', key), {
    email: key,
    name: name.trim(),
    role,
    invitedBy: currentUid(),
    invitedByName: staffName(),
    createdAt: serverTimestamp(),
  });
}

export async function revokeInvite(email: string): Promise<void> {
  await deleteDoc(doc(db, 'pendingUsers', email));
}

export async function setStaffRole(uid: string, role: Role): Promise<void> {
  await updateDoc(doc(db, 'users', uid), { role, updatedAt: serverTimestamp() });
}

export async function removeStaff(uid: string): Promise<void> {
  await deleteDoc(doc(db, 'users', uid));
}

// --------------------------------------------------- developer: samples

const SAMPLE_COLLECTIONS = ['announcements', 'events', 'documents', 'officers'] as const;

/** Writes the labelled sample content (src/data/sample.ts). Developer only in the UI. */
export async function seedSampleContent(term: string): Promise<number> {
  const { sampleContent } = await import('src/data/sample');
  const data = sampleContent(term);
  const toTs = (v: unknown) => (v instanceof Date ? Timestamp.fromDate(v) : v);
  let count = 0;
  for (const col of SAMPLE_COLLECTIONS) {
    for (const record of data[col]) {
      const converted = Object.fromEntries(Object.entries(record).map(([k, v]) => [k, toTs(v)]));
      await saveRecord(col, null, converted);
      count++;
    }
  }
  return count;
}

export async function clearSampleContent(): Promise<number> {
  let count = 0;
  for (const col of SAMPLE_COLLECTIONS) {
    const snap = await getDocs(query(collection(db, col), where('sample', '==', true)));
    for (let i = 0; i < snap.docs.length; i += 400) {
      const batch = writeBatch(db);
      snap.docs.slice(i, i + 400).forEach((d) => batch.delete(d.ref));
      await batch.commit();
    }
    count += snap.size;
  }
  return count;
}
