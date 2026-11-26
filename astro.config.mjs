// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Địa chỉ chính thức đặt bằng biến môi trường SITE_URL
// (Cloudflare Pages → Settings → Environment variables). Giá trị dưới chỉ là tạm.
const site = process.env.SITE_URL ?? 'https://khcn-lab.pages.dev';

// Các mục đang là trang "đang xây dựng" (noindex) — xoá khỏi danh sách khi mục đó mở thật.
// Giữ đồng bộ với `ready: false` trong src/i18n/routes.ts.
const STUB_PATHS = [
  '/nghien-cuu/', '/du-an/', '/ket-qua/', '/ghi-chep/',
  '/chuong-trinh/', '/tham-gia/', '/gioi-thieu/', '/doi-tac/',
  '/en/research/', '/en/projects/', '/en/outputs/', '/en/notes/',
  '/en/programs/', '/en/join/', '/en/about/', '/en/partners/',
];

export default defineConfig({
  site,
  trailingSlash: 'always',
  server: { port: 4322 },
  i18n: {
    defaultLocale: 'vi',
    locales: ['vi', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return !path.startsWith('/admin/') && !STUB_PATHS.includes(path);
      },
    }),
  ],
});
