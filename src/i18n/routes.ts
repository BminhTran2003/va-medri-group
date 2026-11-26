export type Lang = 'vi' | 'en';
export const LANGS: Lang[] = ['vi', 'en'];
export const DEFAULT_LANG: Lang = 'vi';
export const otherLang = (lang: Lang): Lang => (lang === 'vi' ? 'en' : 'vi');

export type RouteKey =
  | 'home'
  | 'research'
  | 'projects'
  | 'outputs'
  | 'people'
  | 'notes'
  | 'programs'
  | 'medseed'
  | 'join'
  | 'about'
  | 'partners';

/**
 * Bản đồ đường dẫn hai ngôn ngữ. `ready: false` = trang "đang xây dựng" (noindex).
 * Khi mở một mục thật: tạo trang thật, đổi `ready` thành true,
 * và xoá đường dẫn khỏi STUB_PATHS trong astro.config.mjs.
 */
export const ROUTES: Record<RouteKey, { vi: string; en: string; ready: boolean }> = {
  home: { vi: '/', en: '/en/', ready: true },
  research: { vi: '/nghien-cuu/', en: '/en/research/', ready: false },
  projects: { vi: '/du-an/', en: '/en/projects/', ready: false },
  outputs: { vi: '/ket-qua/', en: '/en/outputs/', ready: false },
  people: { vi: '/thanh-vien/', en: '/en/people/', ready: true },
  notes: { vi: '/ghi-chep/', en: '/en/notes/', ready: false },
  programs: { vi: '/chuong-trinh/', en: '/en/programs/', ready: false },
  medseed: { vi: '/medseed/', en: '/en/medseed/', ready: true },
  join: { vi: '/tham-gia/', en: '/en/join/', ready: false },
  about: { vi: '/gioi-thieu/', en: '/en/about/', ready: true },
  partners: { vi: '/doi-tac/', en: '/en/partners/', ready: false },
};

/** Thư mục gốc của web (GitHub Pages: "/va-medri-lab"; tên miền riêng: ""). */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Thêm thư mục gốc vào đường dẫn tuyệt đối trong site ("/favicon.svg" → "/va-medri-lab/favicon.svg"). */
export const withBase = (path: string): string => (path.startsWith('/') ? `${BASE}${path}` : path);

export const route = (key: RouteKey, lang: Lang): string => withBase(ROUTES[key][lang]);

export const projectUrl = (slug: string, lang: Lang): string =>
  withBase(lang === 'vi' ? `/du-an/${slug}/` : `/en/projects/${slug}/`);

export const noteUrl = (slug: string, lang: Lang): string =>
  withBase(lang === 'vi' ? `/ghi-chep/${slug}/` : `/en/notes/${slug}/`);

export const personUrl = (slug: string, lang: Lang): string =>
  withBase(lang === 'vi' ? `/thanh-vien/${slug}/` : `/en/people/${slug}/`);

/** Các mục chưa mở, dùng để sinh trang "đang xây dựng". */
export const stubRoutes = (lang: Lang) =>
  (Object.keys(ROUTES) as RouteKey[])
    .filter((key) => !ROUTES[key].ready)
    .map((key) => ({
      key,
      section: ROUTES[key][lang].replace(/^\/(en\/)?/, '').replace(/\/$/, ''),
      alternate: withBase(ROUTES[key][otherLang(lang)]),
    }));

/** Menu chính, theo thứ tự trên header. */
export const NAV: RouteKey[] = ['research', 'projects', 'outputs', 'people', 'notes', 'medseed'];
