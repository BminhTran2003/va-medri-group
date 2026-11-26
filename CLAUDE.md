# KHCN Lab — ghi chú cho dev và Claude Code

Web Lab của Ban KHCN – Hội Sinh viên Việt Nam tại Australia. Độc lập với web SVAU (thư mục WEB-NEWVERSION bên cạnh): không dùng chung code, tài khoản hay CMS.

## Lệnh

- `npm run dev` → http://localhost:4322 (cổng 4321 dành cho web SVAU). Trong app: preview `khcn-dev` (`.claude/launch.json`).
- `npm run verify` = `astro check` + `scripts/check-content.mjs` + build. Chạy trước khi báo xong việc.

## Kiến trúc

- Astro 7, build tĩnh, không Tailwind: style scoped trong `.astro` + tokens ở `src/styles/tokens.css`. Chỉ dùng màu qua biến (`var(--c-*)`, `var(--accent)`).
- Song ngữ: VI ở gốc, EN ở `/en/` với từ tiếng Anh trong đường dẫn. Mọi đường dẫn lấy từ `src/i18n/routes.ts`; chữ giao diện từ `src/i18n/ui.ts` (thêm khoá vào cả `vi` và `en`).
- Mỗi loại trang có một view trong `src/views/`; `src/pages/` chỉ là vỏ mỏng truyền `lang`.
- Nội dung: xem quy ước trong README.md. Bản EN của bài dài nằm ở collection `*En` riêng; đọc qua `getProjectText` / `getNoteText` trong `src/lib/content.ts` để có fallback về VI.
- Trang chưa làm là stub (`ready: false` trong routes.ts + `STUB_PATHS` trong astro.config.mjs).
- Trang quản trị: `public/admin/config.yml` phải khớp schema trong `src/content.config.ts` (tên trường, kiểu, `_en`).

## Quy tắc giao diện

- Header, hero, footer nền tối `--c-ink`; nội dung nền sáng. `--accent` chỉ dùng trên nền tối hoặc làm chi tiết trang trí, không dùng làm màu chữ trên nền sáng.
- Tiếng Việt: line-height tiêu đề ≥ 1.15 (dấu chồng), không viết hoa toàn bộ câu dài.
- Trạng thái luôn có chữ kèm icon, không chỉ dựa vào màu. Nhãn và độ tương phản đạt WCAG AA; vùng bấm tối thiểu 44px.
- Chữ đang hiện khác ngôn ngữ trang (bản VI thay cho EN) phải có thuộc tính `lang`.
- Ảnh người chỉ hiện khi `photoConsent: true`; không hiện email cá nhân.
- Mục trống thì ẩn; số liệu tự đếm từ nội dung.
