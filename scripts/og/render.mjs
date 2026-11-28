// Làm ảnh chia sẻ mạng xã hội (1200×630) cho public/og/ từ cards.mjs.
// Dựng trang HTML (font Montserrat và logo nhúng thẳng vào trang), chụp bằng Chrome không
// giao diện, rồi nén sang JPEG bằng sharp. Chạy tay khi đổi chữ hoặc logo: npm run og
// Chrome mặc định ở đường dẫn macOS; máy khác đặt biến CHROME=/đường/dẫn/tới/chrome.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { cards } from './cards.mjs';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FONTS = 'node_modules/@fontsource-variable/montserrat/files';
const b64 = (file) => readFileSync(file).toString('base64');
const dataUri = (file) => `data:${file.endsWith('.svg') ? 'image/svg+xml' : 'image/png'};base64,${b64(file)}`;

/** Logo đối tác: logo.svg hoặc logo.png trong thư mục đối tác. */
function partnerLogo(id) {
  for (const name of ['logo.svg', 'logo.png']) {
    try {
      return dataUri(`src/content/partners/${id}/${name}`);
    } catch {}
  }
  throw new Error(`Không tìm thấy logo của đối tác "${id}"`);
}

const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Màu theo nhận diện SVAU × HMU trong src/styles/tokens.css: nền xanh Y Hà Nội, vạch "cầu nối"
// (bản nền tối trên nền xanh, bản đầy đủ đỏ thẫm → cam → vàng ở đỉnh dải chân).
function html(card) {
  const fontVi = b64(`${FONTS}/montserrat-vietnamese-wght-normal.woff2`);
  const fontLatin = b64(`${FONTS}/montserrat-latin-wght-normal.woff2`);
  const mark = card.mark ? `<img class="mark" src="${dataUri('public/brand/va-medri-mark-reverse.svg')}" alt="">` : '';
  const logos = card.logos.map((id) => `<img src="${partnerLogo(id)}" alt="">`).join('');
  return `<!doctype html><html lang="${card.lang}"><head><meta charset="utf-8"><style>
@font-face{font-family:M;src:url(data:font/woff2;base64,${fontVi}) format('woff2');font-weight:100 900;unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}
@font-face{font-family:M;src:url(data:font/woff2;base64,${fontLatin}) format('woff2');font-weight:100 900}
*{margin:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden}
body{font-family:M,sans-serif;background:linear-gradient(120deg,#0c5aa8 0%,#0a4785 100%);color:#fff;position:relative}
.rings{position:absolute;right:-160px;top:-160px;width:620px;height:620px;border-radius:50%;border:2px solid rgba(255,255,255,.14)}
.rings::after{content:"";position:absolute;inset:80px;border-radius:50%;border:2px solid rgba(255,255,255,.1)}
.main{position:absolute;left:80px;top:64px;right:80px}
.kicker{font-size:22px;font-weight:700;letter-spacing:.02em;color:#e1edf9}
.title{display:flex;align-items:center;gap:26px;margin-top:20px}
.mark{width:96px;height:96px}
h1{font-size:84px;font-weight:800;line-height:1.1}
.bar{width:120px;height:6px;background:linear-gradient(90deg,#ff8fab 0%,#ffa507 100%);margin:26px 0 24px}
.sub{font-size:34px;font-weight:600;line-height:1.3;max-width:1040px}
.line{margin-top:14px;font-size:23px;line-height:1.45;color:#e1edf9;max-width:1040px}
.foot{position:absolute;left:0;right:0;bottom:0;height:120px;background:#fff;display:flex;align-items:center;gap:34px;padding:0 80px}
.foot::before{content:"";position:absolute;left:0;right:0;top:0;height:6px;background:linear-gradient(90deg,#c61e54 0%,#f04f01 55%,#ffa507 100%)}
.foot span{font-size:20px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#0a4a8a}
.foot img{height:72px;width:auto}
</style></head><body><div class="rings"></div>
<div class="main"><p class="kicker">${esc(card.kicker)}</p><div class="title">${mark}<h1>${esc(card.title)}</h1></div>
<div class="bar"></div><p class="sub">${esc(card.subtitle)}</p><p class="line">${esc(card.line)}</p></div>
<div class="foot"><span>${esc(card.footLabel)}</span>${logos}</div></body></html>`;
}

const dir = mkdtempSync(join(tmpdir(), 'og-'));
for (const card of cards) {
  const page = join(dir, card.file.replace(/\.jpg$/, '.html'));
  const shot = join(dir, card.file.replace(/\.jpg$/, '.png'));
  writeFileSync(page, html(card));
  execFileSync(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--window-size=1200,630',
    '--virtual-time-budget=5000',
    `--screenshot=${shot}`,
    `file://${page}`,
  ], { stdio: 'ignore' });
  await sharp(shot).resize(1200, 630).jpeg({ quality: 86, mozjpeg: true }).toFile(join('public/og', card.file));
  console.log(`✓ public/og/${card.file}`);
}
