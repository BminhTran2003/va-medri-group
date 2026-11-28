import type { Lang } from '../i18n/routes';
import { t } from '../i18n/ui';

/** Mọi ngày giờ hiển thị theo giờ Sydney. */
export const TIME_ZONE = 'Australia/Sydney';

/** Thời điểm build. Site tĩnh chỉ biết "đã qua" tại thời điểm này, nên có build lại mỗi đêm. */
export const BUILD_TIME = new Date();

/** VI: 26.11.2026 · EN: 26 Nov 2026 */
export function formatDate(date: Date, lang: Lang): string {
  if (lang === 'vi') {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: TIME_ZONE,
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).formatToParts(date);
    const part = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
    return `${part('day')}.${part('month')}.${part('year')}`;
  }
  return new Intl.DateTimeFormat('en-AU', {
    timeZone: TIME_ZONE,
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

/** Ô ngày: [ngày, phần còn lại] — VI: ['26', '11.2026'] · EN: ['26', 'Nov 2026']. */
export function dateParts(date: Date, lang: Lang): [string, string] {
  const text = formatDate(date, lang);
  if (lang === 'vi') return [text.slice(0, 2), text.slice(3)];
  const [day, ...rest] = text.split(' ');
  return [day, rest.join(' ')];
}

export const yearOf = (date: Date): number =>
  Number(new Intl.DateTimeFormat('en-AU', { timeZone: TIME_ZONE, year: 'numeric' }).format(date));

export const isoDate = (date: Date): string => date.toISOString().slice(0, 10);

/** Thời gian của dự án theo năm: "2026", "2026–2027" hoặc "2026–nay"; chưa có ngày bắt đầu thì undefined. */
export function projectPeriod(data: { startDate?: Date; endDate?: Date }, lang: Lang): string | undefined {
  if (!data.startDate) return undefined;
  const start = yearOf(data.startDate);
  const end = data.endDate ? yearOf(data.endDate) : undefined;
  if (end === start) return String(start);
  return `${start}–${end ?? t(lang, 'project.now')}`;
}

/** Hạn đã qua chưa — tính hết ngày hạn theo giờ Sydney (cho phép nộp tới 23:59). */
export function isPast(deadline: Date, now: Date = BUILD_TIME): boolean {
  const endOfDay = new Date(deadline.getTime() + 24 * 60 * 60 * 1000 - 1);
  return endOfDay < now;
}
