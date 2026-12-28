import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir, rename, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const sourceDir = path.join(root, 'media-source');
const manifest = JSON.parse(await readFile(path.join(sourceDir, 'manifest.json'), 'utf8'));
const output = path.join(root, 'public', 'media', manifest.filename);
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const valid = bytes => bytes.length === manifest.size && digest(bytes) === manifest.sha256;
let existing;
try { existing = await readFile(output); } catch (error) { if (error.code !== 'ENOENT') throw error; }
if (!existing || !valid(existing)) {
  const parts = await Promise.all(manifest.parts.map(part => readFile(path.join(sourceDir, part))));
  const media = Buffer.concat(parts);
  if (!valid(media)) throw new Error('El video no coincide con el tamaño o SHA-256 esperado; revisa los bloques del repositorio.');
  await mkdir(path.dirname(output), { recursive: true });
  const tmp = `${output}.tmp`;
  try { await writeFile(tmp, media); await rename(tmp, output); } finally { await rm(tmp, {force:true}); }
  console.log('Video de presentación reconstruido y verificado.');
} else {
  console.log('Video de presentación verificado.');
}
