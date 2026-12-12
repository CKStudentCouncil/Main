// Sample content for a fresh project and for local emulator screenshots.
// Every record carries sample: true and a 範例 marker so it can never be
// mistaken for a real announcement, and so it can be removed in one action.
// Type-only imports keep this file runnable by Node's type stripping
// (scripts/seed-emulator.ts imports it directly).
import type { DocKind, UnitKey } from '../types/models';

interface SampleAnnouncement {
  title: string;
  body: string;
  unit: UnitKey;
  pinned: boolean;
  daysAgo: number;
}

interface SampleEvent {
  title: string;
  description: string;
  location: string;
  unit: UnitKey;
  inDays: number;
  hour: number | null;
  durationHours: number;
  link: string;
}

interface SampleDocument {
  title: string;
  kind: DocKind;
  unit: UnitKey;
  daysAgo: number;
  note: string;
}

const ANNOUNCEMENTS: SampleAnnouncement[] = [
  {
    title: '【範例】第 81 屆第二期間正副主席選舉公告',
    unit: 'election',
    pinned: true,
    daysAgo: 1,
    body: '這是一則範例公告，用來示範網站的版面請在後台刪除範例內容後再正式上線\n\n## 重要日期\n- 登記參選：範例日期\n- 政見發表會：範例日期\n- 投票：範例日期\n\n詳細規定請見選舉委員會組織法：https://law.cksc.tw/legislation/ED003',
  },
  {
    title: '【範例】服儀規定修訂意見徵集',
    unit: 'rights',
    pinned: false,
    daysAgo: 3,
    body: '範例內容：學生權益及權利股正在整理會員對服儀規定的意見\n\n歡迎透過網站的申訴窗口留下想法',
  },
  {
    title: '【範例】社團聯合博覽會攤位登記開放',
    unit: 'activity',
    pinned: false,
    daysAgo: 5,
    body: '範例內容：社團博覽會的攤位登記資訊會公告在這裡',
  },
  {
    title: '【範例】班代大會第 5 次例會議程',
    unit: 'assembly',
    pinned: false,
    daysAgo: 8,
    body: '範例內容：班代大會的議程會公告在這裡',
  },
  {
    title: '【範例】校慶紀念品預購說明',
    unit: 'service',
    pinned: false,
    daysAgo: 12,
    body: '範例內容：預購請至校慶紀念品訂購系統 https://souvenir.cksc.tw/',
  },
];

const EVENTS: SampleEvent[] = [
  {
    title: '【範例】正副主席政見發表會',
    description: '範例活動說明',
    location: '範例地點',
    unit: 'election',
    inDays: 4,
    hour: 12,
    durationHours: 1,
    link: '',
  },
  {
    title: '【範例】社團聯合博覽會',
    description: '範例活動說明',
    location: '範例地點',
    unit: 'activity',
    inDays: 11,
    hour: null,
    durationHours: 0,
    link: '',
  },
  {
    title: '【範例】班代大會例會',
    description: '範例活動說明',
    location: '範例地點',
    unit: 'assembly',
    inDays: 15,
    hour: 12,
    durationHours: 1,
    link: '',
  },
];

const DOCUMENTS: SampleDocument[] = [
  { title: '【範例】第 81 屆第一期間總預算書', kind: 'budget', unit: 'general', daysAgo: 60, note: '' },
  { title: '【範例】第 80 屆第二期間總決算書', kind: 'accounts', unit: 'general', daysAgo: 90, note: '' },
  { title: '【範例】《建中人》', kind: 'publication', unit: 'publicity', daysAgo: 45, note: '' },
];

const OFFICERS: { unit: UnitKey; position: string }[] = [
  { unit: 'chair', position: '主席' },
  { unit: 'chair', position: '副主席' },
  { unit: 'rights', position: '股長' },
  { unit: 'activity', position: '股長' },
  { unit: 'general', position: '股長' },
  { unit: 'service', position: '股長' },
  { unit: 'publicity', position: '股長' },
  { unit: 'pr', position: '股長' },
  { unit: 'it', position: '股長' },
  { unit: 'election', position: '主任委員' },
  { unit: 'assembly', position: '議長' },
  { unit: 'assembly', position: '副議長' },
  { unit: 'judiciary', position: '主任委員' },
];

const DAY = 86_400_000;

/** Builds the sample records with plain Dates relative to `now`. */
export function sampleContent(term: string, now = new Date()) {
  const at = (offsetDays: number, hour: number) => {
    const d = new Date(now.getTime() + offsetDays * DAY);
    d.setHours(hour, 0, 0, 0);
    return d;
  };
  return {
    announcements: ANNOUNCEMENTS.map((a) => ({
      title: a.title,
      body: a.body,
      unit: a.unit,
      coverUrl: '',
      pinned: a.pinned,
      status: 'published' as const,
      publishedAt: at(-a.daysAgo, 18),
      authorName: '範例',
      sample: true,
    })),
    events: EVENTS.map((e) => ({
      title: e.title,
      description: e.description,
      location: e.location,
      unit: e.unit,
      startAt: at(e.inDays, e.hour ?? 0),
      endAt: e.hour === null ? null : at(e.inDays, e.hour + e.durationHours),
      allDay: e.hour === null,
      link: e.link,
      status: 'published' as const,
      sample: true,
    })),
    documents: DOCUMENTS.map((d) => ({
      title: d.title,
      kind: d.kind,
      term,
      unit: d.unit,
      url: 'https://law.cksc.tw/',
      date: at(-d.daysAgo, 9),
      note: d.note,
      status: 'published' as const,
      sample: true,
    })),
    officers: OFFICERS.map((o, i) => ({
      term,
      unit: o.unit,
      position: o.position,
      name: '範例姓名',
      detail: '',
      order: (i + 1) * 10,
      sample: true,
    })),
  };
}
