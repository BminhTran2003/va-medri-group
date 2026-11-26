// Một cách ghi duy nhất cho công bố và giải thưởng, dùng ở trang Kết quả, trang chủ,
// trang dự án và trang hồ sơ.
import type { CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/routes';
import { loc, type Localized } from './content';
import { yearOf } from './dates';

type Output = CollectionEntry<'outputs'>;
type Person = CollectionEntry<'people'>;

/**
 * Tiêu đề bài báo và tên hội nghị thường ghi nguyên tiếng Anh ở trường gốc (không có `_en`).
 * Chữ lấy từ trường gốc mà không có dấu tiếng Việt thì coi là tiếng Anh, để thuộc tính `lang` đúng.
 */
const original = (text: Localized): Localized =>
  text.lang === 'vi' && !/[\u00C0-\u1EF9]/.test(text.text) ? { ...text, lang: 'en' } : text;

/** Tiêu đề, nơi công bố, ghi chú theo ngôn ngữ trang (thiếu bản EN thì dùng bản VI). */
export const outputTitle = (output: Output, lang: Lang): Localized => original(loc(output.data, 'title', lang));
export const outputVenue = (output: Output, lang: Lang): Localized | undefined =>
  output.data.venue ? original(loc(output.data, 'venue', lang)) : undefined;
export const outputNote = (output: Output, lang: Lang): Localized | undefined =>
  output.data.note ? loc(output.data, 'note', lang) : undefined;

/**
 * Trích dẫn một dòng: Tác giả, “Tiêu đề”, Nơi công bố, chi tiết, năm (ghi chú).
 * Tiêu đề giữ nguyên ngôn ngữ gốc trừ khi có title_en.
 */
export function formatCitation(output: Output, lang: Lang): string {
  const d = output.data;
  const note = outputNote(output, lang);
  const parts = [d.authors, `“${outputTitle(output, lang).text}”`, outputVenue(output, lang)?.text, d.details, String(yearOf(d.date))];
  return parts.filter(Boolean).join(', ') + (note ? ` (${note.text})` : '') + '.';
}

/** Dòng giải thưởng: "2026 · Giải Ba, Hội nghị …". */
export const awardLine = (output: Output, lang: Lang): string =>
  `${yearOf(output.data.date)} · ${outputTitle(output, lang).text}`;

const unaccent = (text: string) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Các cách ghi tên một người trong danh sách tác giả: tên đầy đủ, dạng viết tắt suy từ họ tên
 * ("Trần Bình Minh" → "B. M. Tran") và các dạng khai trong citationNames. Dạng dài đứng trước.
 */
export function authorNameForms(person: Person): string[] {
  const [family, ...given] = person.data.name.trim().split(/\s+/);
  const short = given.length > 0 ? [`${given.map((g) => `${unaccent(g)[0]}.`).join(' ')} ${unaccent(family)}`] : [];
  return [...new Set([person.data.name, ...short, ...person.data.citationNames])].sort((a, b) => b.length - a.length);
}

/**
 * Tách chuỗi tác giả thành các đoạn; đoạn nào đúng là tên một người trong `people`
 * (trọn một tên, giữa hai dấu phẩy) thì kèm người đó để gắn link hồ sơ.
 */
export function splitAuthors(authors: string, people: Person[]): { text: string; person?: Person }[] {
  const byForm = new Map<string, Person>();
  for (const person of people) {
    for (const form of authorNameForms(person)) if (!byForm.has(form)) byForm.set(form, person);
  }
  if (byForm.size === 0) return [{ text: authors }];
  const forms = [...byForm.keys()].sort((a, b) => b.length - a.length).map(escapeRegExp);
  const pattern = new RegExp(`(?<=^|, )(${forms.join('|')})(?=[†*]?(?:,|$))`, 'g');
  return authors
    .split(pattern)
    .filter(Boolean)
    .map((text) => ({ text, person: byForm.get(text) }));
}
