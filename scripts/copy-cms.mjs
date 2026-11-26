// Copy Sveltia CMS (phiên bản ghim trong package.json) vào public/admin/.
// Nâng cấp CMS = nâng phiên bản @sveltia/cms trong package.json, không sửa file này.
import { cp, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src = path.join(root, 'node_modules/@sveltia/cms/dist');
const dest = path.join(root, 'public/admin');

await mkdir(dest, { recursive: true });
await rm(path.join(dest, 'chunks'), { recursive: true, force: true });
await cp(path.join(src, 'sveltia-cms.js'), path.join(dest, 'sveltia-cms.js'));
await cp(path.join(src, 'chunks'), path.join(dest, 'chunks'), {
  recursive: true,
  filter: (file) => !file.endsWith('.map'),
});
console.log('Sveltia CMS → public/admin/');
