import type { Timestamp } from 'firebase/firestore';

/** Staff roles, lowest to highest. Mirrors roleRank() in firestore.rules. */
export type Role = 'admin' | 'super_admin' | 'developer';

export type UnitKey =
  | 'chair'
  | 'rights'
  | 'activity'
  | 'general'
  | 'service'
  | 'publicity'
  | 'pr'
  | 'it'
  | 'secretary'
  | 'election'
  | 'assembly'
  | 'judiciary';

export type BranchKey = 'executive' | 'legislative' | 'judicial';

export type PublishStatus = 'draft' | 'published';

export interface StaffUser {
  uid: string;
  email: string;
  name: string;
  displayName: string;
  photoURL: string;
  role: Role;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface Invite {
  email: string;
  name: string;
  role: Role;
  invitedBy: string;
  invitedByName: string;
  createdAt?: Timestamp;
}

interface Stamped {
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  createdBy?: string;
  updatedBy?: string;
  /** Set on records created by the developer's sample-content tool. */
  sample?: boolean;
}

export interface Announcement extends Stamped {
  id: string;
  title: string;
  body: string;
  unit: UnitKey;
  coverUrl: string;
  pinned: boolean;
  status: PublishStatus;
  publishedAt: Timestamp;
  authorName: string;
}

export interface CouncilEvent extends Stamped {
  id: string;
  title: string;
  description: string;
  location: string;
  unit: UnitKey;
  startAt: Timestamp;
  endAt: Timestamp | null;
  allDay: boolean;
  link: string;
  status: PublishStatus;
}

export type DocKind = 'budget' | 'accounts' | 'publication';

/** Public shelves documents are filed on: 預決算 (budget, accounts) and 刊物. */
export type DocShelf = 'finance' | 'publications';

export interface CouncilDocument extends Stamped {
  id: string;
  title: string;
  kind: DocKind;
  term: string;
  unit: UnitKey;
  url: string;
  date: Timestamp;
  note: string;
  status: PublishStatus;
}

export interface Officer extends Stamped {
  id: string;
  term: string;
  unit: UnitKey;
  position: string;
  name: string;
  /** Free text shown after the name, such as a class number. */
  detail: string;
  order: number;
}

export type ComplaintStatus = 'new' | 'processing' | 'closed';

export interface Complaint {
  id: string;
  uid: string;
  subject: string;
  body: string;
  unit: UnitKey | 'other';
  anonymous: boolean;
  name: string;
  className: string;
  contact: string;
  status: ComplaintStatus;
  /** Staff reply. The submitter can read it, so it never holds internal notes. */
  reply: string;
  handledBy: string;
  handledByName: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface InstagramHandles {
  council: string;
  assembly: string;
  judiciary: string;
  election: string;
}

export interface SiteSettings {
  currentTerm: string;
  terms: string[];
  lead: string;
  email: string;
  instagram: InstagramHandles;
  updatedAt?: Timestamp;
  updatedBy?: string;
}
