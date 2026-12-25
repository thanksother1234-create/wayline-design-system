import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
const assets = [
  'index.html',
  'gallery.css',
  'gallery.js',
  'mark.svg',
  'tokens/wayline.css',
];

await rm(output, { recursive: true, force: true });
for (const asset of assets) {
  const destination = new URL(asset, output);
  await mkdir(new URL('./', destination), { recursive: true });
  await copyFile(new URL(asset, root), destination);
}

const version = (await readFile(new URL('VERSION', root), 'utf8')).trim();
const revision = process.env.VERCEL_GIT_COMMIT_SHA;
const release = { version };
if (revision && /^[a-f0-9]{40}$/.test(revision)) {
  release.revision = revision;
}
await writeFile(new URL('release.json', output), JSON.stringify(release) + '\n');
