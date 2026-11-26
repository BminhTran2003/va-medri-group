/** Nền trắng của header và nội dung — màu nhấn (nhãn mục, link "xem thêm") phải đọc được trên nền này. */
export const BASE_BG = '#ffffff';
export const MIN_CONTRAST = 4.5;

const channel = (value: number): number => {
  const s = value / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

/** Độ chói tương đối theo WCAG 2.x, nhận màu dạng #rrggbb. */
export function luminance(hex: string): number {
  const n = hex.replace('#', '');
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** Tỉ lệ tương phản WCAG giữa hai màu #rrggbb (1–21). */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
