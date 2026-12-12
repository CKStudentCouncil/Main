// The council's structure as the charter (CO001) and the executive organisation
// law (ED001, ED003) define it. Structure changes need a law amendment, so it
// lives in code; per-term people live in Firestore (officers).
import {
  symRoundedAccountBalance,
  symRoundedAssignment,
  symRoundedBalance,
  symRoundedBrush,
  symRoundedCampaign,
  symRoundedCelebration,
  symRoundedCode,
  symRoundedDiversity3,
  symRoundedForum,
  symRoundedGroups,
  symRoundedHowToVote,
  symRoundedMenuBook,
  symRoundedRedeem,
  symRoundedSavings,
  symRoundedSell,
  symRoundedShield,
  symRoundedStorefront,
  symRoundedConfirmationNumber,
} from '@quasar/extras/material-symbols-rounded';
import type { BranchKey, DocKind, DocShelf, InstagramHandles, SiteSettings, UnitKey } from 'src/types/models';

export const COUNCIL_NAME = '臺北市立建國高級中學班聯會';
export const COUNCIL_SHORT = '建中班聯會';
export const LAW_BASE = 'https://law.cksc.tw/legislation';

export interface Unit {
  key: UnitKey;
  name: string;
  /** Short name for chips, tiles and meta lines. */
  short: string;
  branch: BranchKey;
  icon: string;
  /** CSS custom property suffix: --unit-<color> in app.scss. */
  color: string;
  duties: string[];
  /** Position titles offered in the roster editor, in display order. */
  positions: string[];
  instagram?: keyof InstagramHandles;
  /** Where the duties are written down. */
  source: { label: string; url: string };
}

const ED001 = `${LAW_BASE}/ED001`;
const CO001 = `${LAW_BASE}/CO001`;
const SECTION_HEAD = ['股長', '代理股長', '執行'];

export const UNITS: Unit[] = [
  {
    key: 'chair',
    name: '正副主席',
    short: '正副主席',
    branch: 'executive',
    icon: symRoundedAccountBalance,
    color: 'brick',
    duties: [
      '對外代表本會，對內綜理會務',
      '公布法律、發布命令',
      '依法任免本會職位',
      '由全體會員普選，任期一學期',
    ],
    positions: ['主席', '副主席'],
    instagram: 'council',
    source: { label: '憲章第 11 至 18 條', url: CO001 },
  },
  {
    key: 'rights',
    name: '學生權益及權利股',
    short: '學權股',
    branch: 'executive',
    icon: symRoundedShield,
    color: 'blue',
    duties: [
      '爭取會員權益、維護會員權利',
      '維護會員身心健康與安全',
      '研究與修訂獎懲、服儀等校規',
      '協助學術性活動',
      '研究學生代表參與之校內會議',
    ],
    positions: SECTION_HEAD,
    source: { label: '行政部門組織法第 4 條', url: ED001 },
  },
  {
    key: 'activity',
    name: '活動股',
    short: '活動股',
    branch: 'executive',
    icon: symRoundedCelebration,
    color: 'orange',
    duties: ['規劃與籌辦校內動態、靜態活動', '協助跨社團聯合活動', '協助與籌辦體育競賽'],
    positions: SECTION_HEAD,
    source: { label: '行政部門組織法第 4 條', url: ED001 },
  },
  {
    key: 'general',
    name: '總務股',
    short: '總務股',
    branch: 'executive',
    icon: symRoundedSavings,
    color: 'brown',
    duties: ['編訂預算書、決算書', '監督行政部門經費收支', '考核各部門支出', '保管會產、管理會辦'],
    positions: SECTION_HEAD,
    source: { label: '行政部門組織法第 4 條', url: ED001 },
  },
  {
    key: 'service',
    name: '服務股',
    short: '服務股',
    branch: 'executive',
    icon: symRoundedStorefront,
    color: 'mint',
    duties: ['統籌特約商店', '統籌校慶紀念商品', '協助服務性活動'],
    positions: SECTION_HEAD,
    source: { label: '行政部門組織法第 4 條', url: ED001 },
  },
  {
    key: 'publicity',
    name: '文宣股',
    short: '文宣股',
    branch: 'executive',
    icon: symRoundedBrush,
    color: 'pink',
    duties: ['製作與出版文宣品、出版品', '收納本會文書'],
    positions: SECTION_HEAD,
    source: { label: '行政部門組織法第 4 條', url: ED001 },
  },
  {
    key: 'pr',
    name: '公共關係股',
    short: '公關股',
    branch: 'executive',
    icon: symRoundedCampaign,
    color: 'purple',
    duties: ['對外合作與聯絡', '維護形象與宣傳', '管理社群帳號'],
    positions: SECTION_HEAD,
    source: { label: '行政部門組織法第 4 條', url: ED001 },
  },
  {
    key: 'it',
    name: '資訊股',
    short: '資訊股',
    branch: 'executive',
    icon: symRoundedCode,
    color: 'cyan',
    duties: [
      '維護議事系統與法律公文系統',
      '架設會網、建置與管理資料庫',
      '維護社團管理平台與 CK APP',
      '協助各部門資訊業務',
    ],
    positions: SECTION_HEAD,
    source: { label: '行政部門組織法第 4 條', url: ED001 },
  },
  {
    key: 'secretary',
    name: '行政秘書',
    short: '行政秘書',
    branch: 'executive',
    icon: symRoundedAssignment,
    color: 'gray',
    duties: ['協助主席制定、實施政策', '維護部門內關係', '協助招募、培訓儲備幹部'],
    positions: ['行政秘書'],
    source: { label: '行政部門組織法第 4-1 條', url: ED001 },
  },
  {
    key: 'election',
    name: '選舉委員會',
    short: '選委會',
    branch: 'executive',
    icon: symRoundedHowToVote,
    color: 'green',
    duties: [
      '辦理選舉、罷免與創制複決',
      '審定候選人資格',
      '設置與管理投開票所',
      '審查選舉結果',
      '選務教育與宣導',
    ],
    positions: ['主任委員', '副主任委員', '委員'],
    instagram: 'election',
    source: { label: '選舉委員會組織法第 2 條', url: `${LAW_BASE}/ED003` },
  },
  {
    key: 'assembly',
    name: '班代大會',
    short: '班代大會',
    branch: 'legislative',
    icon: symRoundedGroups,
    color: 'indigo',
    duties: [
      '議決法律案、預算案、決算案',
      '同意行政內閣與評議委員之任命',
      '向行政內閣質詢',
      '彈劾主席、副主席',
    ],
    positions: ['議長', '副議長', '秘書'],
    instagram: 'assembly',
    source: { label: '憲章第 26 至 35 條', url: CO001 },
  },
  {
    key: 'judiciary',
    name: '評議委員會',
    short: '評委會',
    branch: 'judicial',
    icon: symRoundedBalance,
    color: 'graphite',
    duties: ['解釋憲章', '統一解釋法律與命令', '審理本會訴訟案件', '依法獨立審判'],
    positions: ['主任委員', '副主任委員', '評議委員'],
    instagram: 'judiciary',
    source: { label: '憲章第 36 至 41 條', url: CO001 },
  },
];

export const UNIT_MAP = Object.fromEntries(UNITS.map((u) => [u.key, u])) as Record<UnitKey, Unit>;

export function unitOf(key: string | undefined | null): Unit | undefined {
  return key ? UNIT_MAP[key as UnitKey] : undefined;
}

/** The chair heads the whole council, above the three branches (charter art. 11). */
export const CHAIR_FACTS = ['全體會員普選', '任期一學期'];

export interface Branch {
  key: BranchKey;
  name: string;
  role: string;
  /** Two or three short facts from the charter, shown as chips. */
  facts: string[];
  units: UnitKey[];
}

export const BRANCHES: Branch[] = [
  {
    key: 'executive',
    name: '行政部門',
    role: '行政權',
    facts: ['由主席率領', '股長經班代大會同意'],
    units: ['rights', 'activity', 'general', 'service', 'publicity', 'pr', 'it', 'secretary', 'election'],
  },
  {
    key: 'legislative',
    name: '班代大會',
    role: '立法權',
    facts: ['每班一名班代', '議決法律與預算', '隔週例會'],
    units: ['assembly'],
  },
  {
    key: 'judicial',
    name: '評議委員會',
    role: '司法權',
    facts: ['解釋憲章', '審理訴訟', '獨立審判'],
    units: ['judiciary'],
  },
];

export interface ExternalSystem {
  name: string;
  host: string;
  url: string;
  icon: string;
  /** Runs only around the dance or the anniversary sale. */
  seasonal?: boolean;
}

// From the IT department's inventory (IT-Book, reviewed 2026-10-07).
export const SYSTEMS: ExternalSystem[] = [
  {
    name: '舞會購票系統',
    host: 'tickets.cksc.tw',
    url: 'https://tickets.cksc.tw/',
    icon: symRoundedConfirmationNumber,
    seasonal: true,
  },
  { name: '校慶紀念品訂購系統', host: 'souvenir.cksc.tw', url: 'https://souvenir.cksc.tw/', icon: symRoundedRedeem, seasonal: true },
  { name: '建北特約商店', host: 'cktfgpromo.cksc.tw', url: 'https://cktfgpromo.cksc.tw/', icon: symRoundedSell },
  { name: '社團資料庫', host: 'club.cksc.tw', url: 'https://club.cksc.tw/', icon: symRoundedDiversity3 },
  { name: '議事系統', host: 'parliament.cksc.tw', url: 'https://parliament.cksc.tw/', icon: symRoundedForum },
  { name: '法律與公文系統', host: 'law.cksc.tw', url: 'https://law.cksc.tw/', icon: symRoundedMenuBook },
  
];

export const DOC_KINDS: { key: DocKind; label: string }[] = [
  { key: 'budget', label: '預算書' },
  { key: 'accounts', label: '決算書' },
  { key: 'publication', label: '刊物' },
];

export const DOC_SHELVES: Record<DocShelf, { title: string; kinds: DocKind[] }> = {
  finance: { title: '預決算', kinds: ['budget', 'accounts'] },
  publications: { title: '刊物', kinds: ['publication'] },
};

export function docKindLabel(kind: string): string {
  return DOC_KINDS.find((k) => k.key === kind)?.label ?? '';
}

export const INSTAGRAM_LABELS: Record<keyof InstagramHandles, string> = {
  council: '建中班聯',
  assembly: '班代大會',
  judiciary: '評議委員會',
  election: '選舉委員會',
};

// Used until a super admin saves settings/site. Handles are the ones the old
// Google Site linked to.
export const DEFAULT_SETTINGS: SiteSettings = {
  currentTerm: '81-1',
  terms: ['81-1'],
  lead: '代表全體建中學生的學生自治組織',
  email: '',
  // 班代大會: the old site links both @cksc.assembly and @cksc.rep; set it in 網站設定 once confirmed.
  instagram: { council: 'cksc.81th', assembly: '', judiciary: 'cksc_jc', election: 'cksc.ec' },
};

/** "81-1" -> { session: 81, period: 1 }. Period 1 is Aug-Jan, period 2 is Feb-Jul. */
export function parseTerm(term: string): { session: number; period: 1 | 2 } | null {
  const m = /^(\d{2,3})-([12])$/.exec(term.trim());
  return m ? { session: Number(m[1]), period: m[2] === '1' ? 1 : 2 } : null;
}

export function termLabel(term: string): string {
  const t = parseTerm(term);
  return t ? `第 ${t.session} 屆第${t.period === 1 ? '一' : '二'}期間` : term;
}

export const TERM_PATTERN = /^\d{2,3}-[12]$/;
