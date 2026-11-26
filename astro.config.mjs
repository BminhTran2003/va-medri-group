// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Địa chỉ web và thư mục gốc đặt bằng biến môi trường lúc build:
// - GitHub Pages (.github/workflows/deploy.yml): SITE_URL=https://bminhtran2003.github.io, BASE_PATH=/va-medri-lab/
// - Tên miền riêng hoặc Cloudflare Pages: chỉ cần SITE_URL, BASE_PATH để trống.
// Chạy trên máy (npm run dev) không cần đặt gì.
const site = process.env.SITE_URL ?? 'https://bminhtran2003.github.io';
const base = process.env.BASE_PATH ?? '/';
const baseNoSlash = base.replace(/\/$/, '');

// Các mục đang là trang "đang xây dựng" (noindex) — xoá khỏi danh sách khi mục đó mở thật.
// Giữ đồng bộ với `ready: false` trong src/i18n/routes.ts.
const STUB_PATHS = [
  '/nghien-cuu/', '/du-an/', '/ket-qua/', '/ghi-chep/',
  '/chuong-trinh/', '/tham-gia/', '/doi-tac/',
  '/en/research/', '/en/projects/', '/en/outputs/', '/en/notes/',
  '/en/programs/', '/en/join/', '/en/partners/',
];

export default defineConfig({
  site,
  base,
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
        const path = new URL(page).pathname.slice(baseNoSlash.length) || '/';
        return !path.startsWith('/admin/') && !STUB_PATHS.includes(path);
      },
    }),
  ],
});
