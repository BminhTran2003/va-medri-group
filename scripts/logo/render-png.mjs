// Xuất PNG từ SVG cho bộ logo. Gọi từ build_logo.py:
//   node scripts/logo/render-png.mjs <svg>:<bề ngang>[:<file png>] ...
// Không ghi file đích thì PNG nằm cạnh SVG, cùng tên.
import sharp from 'sharp';

for (const job of process.argv.slice(2)) {
  const [src, width, out = src.replace(/\.svg$/, '.png')] = job.split(':');
  await sharp(src, { density: 600 }).resize(Number(width)).png({ compressionLevel: 9 }).toFile(out);
}
