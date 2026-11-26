# VA-MedRI Lab

Website của VA-MedRI Lab (Vietnam–Australia Medical Research and Innovation Lab) — lab nghiên cứu khoa học và đổi mới sáng tạo liên ngành giữa Hội Sinh viên Việt Nam tại Australia (SVAU) và Hội Sinh viên Việt Nam Trường Đại học Y Hà Nội. Trình bày theo kiểu một research lab: hướng nghiên cứu, dự án, kết quả, con người, ghi chép. Site tĩnh dựng bằng Astro 7, nội dung sửa qua trang quản trị Sveltia CMS, chạy trên Cloudflare Pages.

> Tên lab, dòng trực thuộc và màu nhấn sửa trong `src/content/settings/site.yml` (hoặc trang quản trị → Cài đặt chung). Giao diện bám theo hai web VinUni CEI và VinUni-Illinois Smart Health Center: font Montserrat, header trắng, hero xanh lượn sóng, tiêu đề mục đỏ in hoa có gạch chân, thẻ trắng góc vuông đổ bóng, nút navy, footer navy có dải đỏ ở đáy.

## Chạy trên máy

Cần Node 24 (xem `.node-version`).

```bash
npm install
npm run dev        # http://localhost:4322
npm run verify     # kiểm tra kiểu + nội dung + build, giống CI
```

Các lệnh khác: `npm run check` (kiểu và schema), `npm run check:content` (slug, bản dịch, tham chiếu, màu nhấn), `npm run build` (ra thư mục `dist/`), `npm run preview`.

## Cấu trúc

```
src/content.config.ts     schema của mọi loại nội dung
src/content/              toàn bộ nội dung (trang quản trị ghi vào đây)
src/i18n/routes.ts        bản đồ đường dẫn VI ↔ EN, mục nào đã mở
src/i18n/ui.ts            chữ giao diện hai ngôn ngữ
src/lib/                  hàm đọc nội dung, ngày giờ, tương phản màu, icon
src/styles/tokens.css     màu, chữ, khoảng cách (design tokens)
src/components/           header, footer, thẻ dự án, nhãn trạng thái…
src/views/                bố cục từng loại trang, dùng chung cho VI và EN (PersonView = trang hồ sơ thành viên)
src/pages/                đường dẫn: tiếng Việt ở gốc, tiếng Anh trong en/
public/admin/             trang quản trị (config.yml)
scripts/                  copy CMS, kiểm tra nội dung
```

## Quy ước nội dung

- **Bài dài** (dự án, ghi chép, chương trình, luyện công, trang tĩnh): mỗi mục là một thư mục `<slug>/` gồm `index.vi.md` (bắt buộc, chứa toàn bộ dữ liệu) và `index.en.md` (chỉ cần tiêu đề, tóm tắt, thân bài). Chưa có bản EN thì trang tiếng Anh hiện bản tiếng Việt kèm ghi chú.
- **Dữ liệu ngắn** (hướng nghiên cứu, kết quả, các kỳ chương trình, sự kiện, đề bài): một file `<slug>.yml`; trường tiếng Anh đặt cạnh trường tiếng Việt với hậu tố `_en` (`name` / `name_en`).
- **Thành viên, đối tác**: `<slug>/index.md` chỉ có frontmatter, ảnh đặt cùng thư mục. Ảnh chân dung chỉ hiện khi `photoConsent: true`.
- **Trang hồ sơ thành viên**: mỗi thành viên có trang riêng ở `/thanh-vien/<slug>/` (và `/en/people/<slug>/`). Phần tự điền trong hồ sơ: chức vụ tại đơn vị (`position`), giới thiệu (`bio`), lĩnh vực quan tâm (`interests`), học vấn (`education`), liên kết (`links`), vai trò theo nhiệm kỳ (`roles`). Dự án, công bố, giải thưởng và ghi chép tự gom từ các mục khác khi người đó được gắn tên ở đó. Mục nào trống thì ẩn. Mẫu điền đầy đủ: `src/content/people/ho-so-mau/index.md` (`sample: true`), xem khi chạy trên máy ở `http://localhost:4322/thanh-vien/ho-so-mau/`; hồ sơ mẫu không vào danh sách, số liệu hay bản build thật.
- **Slug**: chữ thường không dấu, nối bằng gạch ngang (`dien-mat-troi`), dùng chung cho hai ngôn ngữ.
- **Số liệu trang chủ** tự đếm từ nội dung; không gõ tay.
- **Hạn nộp**: kỳ chương trình có `status: open` sẽ tự rời trang chủ sau ngày `deadline` (ở lần build kế tiếp; có build lại mỗi đêm).
- **Nội dung mẫu**: toàn bộ nội dung hiện tại là mẫu, có ghi "(mẫu)" / "Nội dung mẫu". Khi thay bằng nội dung thật, tắt `sampleContent` trong cài đặt chung để bỏ dải thông báo.

## Mục Quỹ MEDSEED

Trang `/medseed/` (và `/en/medseed/`) lấy nội dung từ `src/content/medseed/vi.yml` và `en.yml`, tóm tắt từ Quy chế tổ chức và hoạt động của Quỹ. Hai file có cùng cấu trúc; sửa qua trang quản trị → Quỹ MEDSEED. Nội dung đang theo Dự thảo lần 4 (11/2026):

- `statusNote` báo Quy chế đang được hoàn thiện. Khi Quy chế ban hành: đối chiếu lại nội dung, rồi xoá dòng này.
- `registerNote` hiện ở cuối trang khi chưa mở đăng ký. Khi có link, điền `registerUrl`: nút "Đăng ký đề tài" sẽ thay cho dòng ghi chú.
- `description` là mô tả ngắn cho Google và khi chia sẻ link (≤ 160 ký tự).
- Ảnh chia sẻ mạng xã hội (1200×630) nằm ở `public/og/medseed-vi.jpg` và `medseed-en.jpg`. Đổi tên Quỹ hay logo thì làm lại hai ảnh này.
- Trang MEDSEED không hiện dải "Bản dựng thử" (`sampleBanner={false}`), vì nội dung không phải nội dung mẫu.

## Mở một mục mới

Các mục chưa làm (Nghiên cứu, Kết quả, Thành viên…) đang là trang "đang xây dựng" (noindex). Khi làm xong một mục:

1. Tạo trang thật trong `src/pages/` (và `src/pages/en/`), dùng chung một view trong `src/views/`.
2. Đổi `ready` của mục đó thành `true` trong `src/i18n/routes.ts`.
3. Xoá đường dẫn của mục khỏi `STUB_PATHS` trong `astro.config.mjs`.

## Trang quản trị

Địa chỉ: `/admin/`. Khi chạy trên máy: `http://localhost:4322/admin/index.html`, chọn **Work with Local Repository** (Chrome hoặc Edge) rồi chọn thư mục dự án để sửa nội dung trực tiếp mà chưa cần đăng nhập.

Trên web thật: repo là `BminhTran2003/va-medri-lab` (riêng tư). Người sửa nội dung:

1. Được mời vào repo (Settings → Collaborators) với quyền Write.
2. Tạo một fine-grained token trên GitHub (Settings → Developer settings → Personal access tokens): chỉ chọn repo `va-medri-lab`, quyền **Contents** và **Pull requests** là Read and write.
3. Mở `/admin/`, chọn **Sign In Using Access Token** và dán token.

Muốn có nút "Sign In with GitHub" (không cần token): dựng [Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth) trên Cloudflare Workers rồi thêm `base_url` vào `backend` trong `public/admin/config.yml`. Khi chuyển repo sang GitHub organization của Ban, sửa `repo` trong file đó.

Mỗi lần biên tập viên lưu, CMS tạo một nhánh và PR có bản xem trước; trưởng nhóm duyệt PR rồi bấm Publish.

Phiên bản Sveltia được ghim trong `package.json` (`@sveltia/cms`) và copy vào `public/admin/` mỗi lần `dev`/`build`. Nâng cấp CMS = nâng phiên bản trong `package.json`, thử trên bản xem trước rồi mới merge.

## Deploy (GitHub Pages)

Web chạy ở **https://bminhtran2003.github.io/va-medri-lab/**, build và đăng bằng workflow `.github/workflows/deploy.yml`:

- Tự chạy mỗi khi nhánh `main` thay đổi, mỗi đêm (để mục quá hạn rời trang chủ), hoặc bấm tay ở tab Actions → Deploy GitHub Pages → Run workflow.
- Vì web nằm trong thư mục con `/va-medri-lab/`, workflow build với `BASE_PATH=/va-medri-lab/`. Trong code, mọi đường dẫn nội bộ đi qua `route()` / `withBase()` trong `src/i18n/routes.ts`; không viết cứng `href="/..."`.
- Repo phải để công khai (GitHub Pages miễn phí chỉ chạy với repo công khai).
- CI (`.github/workflows/ci.yml`) chạy kiểm tra kiểu, kiểm tra nội dung và build cho mỗi PR.

Chuyển sang tên miền riêng hoặc Cloudflare Pages sau này: build với `SITE_URL` là địa chỉ mới và bỏ `BASE_PATH`; sửa `site_url`/`display_url` trong `public/admin/config.yml`. (`public/_headers` và `nightly.yml` dành cho Cloudflare Pages; trên GitHub Pages chúng không có tác dụng.)
