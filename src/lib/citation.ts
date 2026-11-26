// Một cách ghi duy nhất cho công bố và giải thưởng, dùng ở trang Kết quả, trang chủ,
// trang dự án và trang hồ sơ.
import type { CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/routes';
import { loc, type Localized } from './content';
import { yearOf } from './dates';

type Output = CollectionEntry<'outputs'>;

/** Tiêu đề, nơi công bố, ghi chú theo ngôn ngữ trang (thiếu bản EN thì dùng bản VI). */
export const outputTitle = (output: Output, lang: Lang): Localized => loc(output.data, 'title', lang);
export const outputVenue = (output: Output, lang: Lang): Localized | undefined =>
  output.data.venue ? loc(output.data, 'venue', lang) : undefined;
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
