# VA-MedRI Group — ghi chú cho dev và Claude Code

Web của VA-MedRI Group (Vietnam–Australia Medical Research and Innovation Group), nhóm liên ngành giữa SVAU và Hội Sinh viên Việt Nam Trường Đại học Y Hà Nội. Thư mục vẫn tên `Ban KHCN`. Độc lập với web SVAU (thư mục WEB-NEWVERSION bên cạnh): không dùng chung code, tài khoản hay CMS.

## Lệnh

- `npm run dev` → http://localhost:4322 (cổng 4321 dành cho web SVAU). Trong app: preview `khcn-dev` (`.claude/launch.json`).
- `npm run verify` = `astro check` + `scripts/check-content.mjs` + build theo `BASE_PATH=/va-medri-group/` + `scripts/check-dist.mjs` (link nội bộ, h1/title/description, chữ tạm). Chạy trước khi báo xong việc; deploy.yml cũng chạy lệnh này trước khi đăng.
- `npm run og` làm lại ảnh chia sẻ trong `public/og/` (chữ ở `scripts/og/cards.mjs`).

## Kiến trúc

- Astro 7, build tĩnh, không Tailwind: style scoped trong `.astro` + tokens ở `src/styles/tokens.css`. Chỉ dùng màu qua biến (`var(--c-*)`, `var(--accent)`).
- Song ngữ: VI ở gốc, EN ở `/en/` với từ tiếng Anh trong đường dẫn. Web chạy trong thư mục con `/va-medri-group/` (GitHub Pages): mọi đường dẫn nội bộ phải qua `route()`, `withBase()`, `areaUrl()`, `projectUrl()`, `noteUrl()` trong `src/i18n/routes.ts`, hoặc `profileUrl()` trong `src/lib/content.ts`; không viết cứng `href="/..."`. Chữ giao diện từ `src/i18n/ui.ts` (thêm khoá vào cả `vi` và `en`).
- Mỗi loại trang có một view trong `src/views/`; `src/pages/` chỉ là vỏ mỏng truyền `lang`.
- Nội dung: xem quy ước trong README.md. Bản EN của bài dài nằm ở collection `*En` riêng; đọc qua `getProjectText` / `getNoteText` trong `src/lib/content.ts` để có fallback về VI.
- Thành viên: đọc qua `getPeople()` (bỏ hồ sơ mẫu `sample: true`), không gọi thẳng `getCollection('people')`. Chỉ người có `hasProfile()` mới có trang hồ sơ (`PersonView`); link tới hồ sơ luôn dùng `profileUrl()` (trả `undefined` cho người chưa có hồ sơ thì hiện tên không link). Hồ sơ mẫu `ho-so-mau` chỉ sinh trang khi `npm run dev`.
- Trang Dự án (`ProjectsView`, `/du-an/`) gộp cả hướng nghiên cứu: phần Định hướng nghiên cứu ở đầu (nút nhảy tới từng hướng), rồi mỗi hướng một mục có neo `#<slug>` (link qua `areaUrl()`) gồm thẻ dự án và người tham gia (`getAreaDetails()`). Không còn trang Nghiên cứu riêng: `/nghien-cuu/` và `/en/research/` chỉ là trang chuyển hướng (`RedirectView`, giữ neo `#`), không link tới, không vào sitemap (`MOVED` trong `astro.config.mjs`).
- Trang Cơ hội (`OpportunitiesView`): vị trí đang tuyển ở `src/content/opportunities/*.yml` (đọc qua `getOpenOpportunities()`, link qua `opportunityUrl()`), nội dung chung ở `src/content/opportunities-page/{vi,en}.yml`. Danh sách song ngữ (`tasks` / `tasks_en`) đọc qua `locList()`.
- Công bố và giải thưởng của nhóm nằm ở `src/content/outputs/`; hiển thị qua `formatCitation()` / `awardLine()` / `outputTitle()` trong `src/lib/citation.ts` (đã xử lý `_en`). Trang Kết quả (`OutputsView`) dùng `OutputList` (thẻ công bố, tác giả là thành viên nhóm gắn link qua `splitAuthors()`) và `AwardList` (thẻ giải thưởng). Dự án có `leads` (danh sách), không phải `lead`.
- Dữ liệu có cấu trúc (JSON-LD) dựng trong `src/lib/seo.ts`, truyền vào `BaseLayout` qua prop `jsonLd`. Trang nào không truyền `image` thì dùng ảnh chia sẻ `/og/default-<lang>.jpg`.
- Trang quản trị: `public/admin/config.yml` phải khớp schema trong `src/content.config.ts` (tên trường, kiểu, `_en`).

## Quy tắc giao diện

- Bố cục bám theo hai web VinUni CEI và VinUni-Illinois Smart Health Center (màu thì theo SVAU × HMU, xem dưới): font Montserrat cho cả tiêu đề và thân bài; góc vuông (`--radius: 0`); thẻ trắng không viền, đổ bóng mềm (`.surface`); tiêu đề mục dùng `SectionHead` (đỏ thẫm, in hoa, 18px, gạch chân 50×3px bằng dải màu "cầu nối"; trang chủ căn giữa, trang con căn trái); nút "xem tất cả" là nút xanh đậm đặt giữa dưới mục (`.section-more`); link "Xem thêm →" dùng `.arrow-link`; trang con mở bằng `PageHero` (banner xanh + hàng đường dẫn bên dưới).
- Trang chủ theo bố cục Smart Health (hero xanh có địa cầu Việt Nam – Australia → giới thiệu + ô lĩnh vực → con người → dự án → công bố/giải thưởng → dải tham gia → tin tức → đơn vị sáng lập); trang Giới thiệu gồm 7 phần (banner lớn `PageHero feature` → Về chúng tôi + số liệu → Tầm nhìn và sứ mệnh trên dải navy → Giá trị cốt lõi → Định hướng hoạt động → Bối cảnh và định hướng chiến lược → Đơn vị đồng sáng lập và bảo trợ), nội dung ở `src/content/about-page/about.yml` (đọc qua `getAboutPage()`); trang Thành viên theo People của CEI.
- Bảng màu SVAU × HMU, lấy từ logo trong `src/content/partners/` (màu gốc ở đầu `tokens.css`: `--c-hmu-*`, `--c-hsv-sky`, `--c-svau-*`; component chỉ dùng biến vai trò). Header trắng; hero và đầu trang con xanh Y Hà Nội `--c-hero` (cành nguyệt quế trên logo Trường); nút, tiêu đề thẻ, link xanh đậm `--c-primary`; nền nhạt `--c-primary-soft` từ xanh Hội Sinh viên; `--accent` đỏ thẫm Y Hà Nội (viền khiên trên logo Trường) cho nhãn mục và link "xem thêm" (phải đạt 4.5:1 trên nền trắng); footer navy `--c-ink`, dải bản quyền đỏ thẫm. Dải "cầu nối" `--grad-bridge` (đỏ thẫm → cam → vàng SVAU) chỉ để trang trí, không đặt chữ lên: gạch chân tiêu đề mục, vạch đỉnh footer; trên nền tối dùng `--grad-bridge-on-dark`. Trên nền xanh/navy dùng `--c-on-hero*` / `--c-on-ink*`; điểm nhấn là vàng SVAU `--c-highlight` (vạch, chấm) và `--c-highlight-soft` (chữ, icon), không dùng `--accent` làm màu chữ; `--c-highlight*` không dùng trên nền trắng.
- Hero trang chủ: chữ bên trái trên nền xanh, bên phải là địa cầu chấm điểm (`HeroArt.astro`, dữ liệu đất liền và phép chiếu ở `src/lib/globe.ts`) với các cung nối Hà Nội tới các thành phố Australia; đỏ thẫm là đầu Hà Nội, vàng là đầu Australia, như logo. Địa cầu luôn có chấm cho quần đảo Hoàng Sa và Trường Sa (`ISLETS`), không tô màu riêng từng nước. Dưới 1024px địa cầu nhô lên từ mép dưới hero, ẩn nhãn.
- Logo: mọi bản (public/brand/, favicon, apple-touch-icon, `src/components/LogoMark.astro`) sinh từ `scripts/logo/build_logo.py` (cần Python + fonttools + brotli). Sửa hình hay màu trong script rồi chạy lại, không sửa tay `LogoMark.astro`. Cánh dọc đỏ thẫm là Việt Nam (Trường ĐH Y Hà Nội), cánh ngang cam là Australia (SVAU), lõi navy là điểm hội tụ của nhóm. Màu logo là nhóm `--c-brand-*`, cố định, không theo `--accent`; đổi màu thì sửa cả script lẫn `tokens.css`, chạy lại script rồi `npm run og`.
- Tiếng Việt: line-height tiêu đề ≥ 1.15 (dấu chồng), không viết hoa toàn bộ câu dài.
- Trạng thái luôn có chữ kèm icon, không chỉ dựa vào màu. Nhãn và độ tương phản đạt WCAG AA; vùng bấm tối thiểu 44px.
- Chữ đang hiện khác ngôn ngữ trang (bản VI thay cho EN) phải có thuộc tính `lang`.
- Ảnh người chỉ hiện khi `photoConsent: true`; không hiện email cá nhân.
- Mục trống thì ẩn; số liệu tự đếm từ nội dung.
