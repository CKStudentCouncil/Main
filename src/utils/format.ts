import { Timestamp } from 'firebase/firestore';

type DateLike = Timestamp | Date | null | undefined;

export function toDate(value: DateLike): Date | null {
  if (!value) return null;
  return value instanceof Timestamp ? value.toDate() : value;
}

const md = new Intl.DateTimeFormat('zh-TW', { month: 'long', day: 'numeric' });
const ymd = new Intl.DateTimeFormat('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' });
const weekday = new Intl.DateTimeFormat('zh-TW', { weekday: 'short' });
const hm = new Intl.DateTimeFormat('zh-TW', { hour: '2-digit', minute: '2-digit', hour12: false });
const ym = new Intl.DateTimeFormat('zh-TW', { year: 'numeric', month: 'long' });

/** "12月10日", or "2025年12月10日" outside the current year. */
export function formatDate(value: DateLike): string {
  const d = toDate(value);
  if (!d) return '';
  return d.getFullYear() === new Date().getFullYear() ? md.format(d) : ymd.format(d);
}

export function formatFullDate(value: DateLike): string {
  const d = toDate(value);
  return d ? ymd.format(d) : '';
}

export function formatWeekday(value: DateLike): string {
  const d = toDate(value);
  return d ? weekday.format(d) : '';
}

export function formatTime(value: DateLike): string {
  const d = toDate(value);
  return d ? hm.format(d) : '';
}

export function formatMonth(value: DateLike): string {
  const d = toDate(value);
  return d ? ym.format(d) : '';
}

/** "剛剛", "3 小時前", then a date. For admin lists. */
export function formatRelative(value: DateLike): string {
  const d = toDate(value);
  if (!d) return '';
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return '剛剛';
  if (diff < 3600) return `${Math.floor(diff / 60)} 分鐘前`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} 小時前`;
  if (diff < 86400 * 7) return `${Math.floor(diff / 86400)} 天前`;
  return formatDate(d);
}

/** Value for <input type="datetime-local"> in the browser's time zone. */
export function toLocalInput(value: DateLike): string {
  const d = toDate(value);
  if (!d) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function toDateInput(value: DateLike): string {
  return toLocalInput(value).slice(0, 10);
}

export function fromLocalInput(value: string): Timestamp | null {
  if (!value) return null;
  const d = new Date(value.length === 10 ? `${value}T00:00` : value);
  return Number.isNaN(d.getTime()) ? null : Timestamp.fromDate(d);
}

export const HTTP_URL = /^https?:\/\/[^\s]+$/i;

export function isHttpUrl(value: string): boolean {
  return HTTP_URL.test(value.trim());
}

export function hostOf(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return '';
  }
}

// ------------------------------------------------- the board's date column
// Dates on the board are written the way they are on a classroom board, in
// Taiwan time whatever the visitor's clock says.

const taipeiParts = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Taipei',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  weekday: 'short',
});
const WEEKDAY_ZH: Record<string, string> = { Sun: '日', Mon: '一', Tue: '二', Wed: '三', Thu: '四', Fri: '五', Sat: '六' };
const DIGITS = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

interface CalendarDay {
  year: number;
  month: number;
  day: number;
  weekday: string;
}

function taipeiDay(d: Date): CalendarDay {
  const parts = Object.fromEntries(taipeiParts.formatToParts(d).map((p) => [p.type, p.value]));
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    weekday: WEEKDAY_ZH[parts.weekday ?? ''] ?? '',
  };
}

/** 1–31 in Chinese numerals: 十二, 二十一, 三十. */
export function zhNumber(n: number): string {
  if (n <= 10) return DIGITS[n] ?? String(n);
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return `${tens === 1 ? '' : DIGITS[tens]}十${ones ? DIGITS[ones] : ''}`;
}

/** "十二月十二日" and "週六" for today on the board. */
export function boardDate(now = new Date()): { date: string; weekday: string } {
  const t = taipeiDay(now);
  return { date: `${zhNumber(t.month)}月${zhNumber(t.day)}日`, weekday: `週${t.weekday}` };
}

/** Whole calendar days from today to the given date in Taiwan time (0 = today). */
export function daysUntil(value: DateLike, now = new Date()): number | null {
  const d = toDate(value);
  if (!d) return null;
  const a = taipeiDay(now);
  const b = taipeiDay(d);
  return Math.round((Date.UTC(b.year, b.month - 1, b.day) - Date.UTC(a.year, a.month - 1, a.day)) / 86400000);
}
