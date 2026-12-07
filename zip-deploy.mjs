import { createWriteStream } from 'fs';
import { readdir, readFile, stat } from 'fs/promises';
import { join, relative } from 'path';
import { createGzip } from 'zlib';

// Simple ZIP creator with forward slashes
async function* walkDir(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walkDir(full);
    else yield full;
  }
}

// Use archiver if available, otherwise built-in zip
// archiver v8 has no default export — use the ZipArchive class
const { ZipArchive } = await import('archiver');
const output = createWriteStream('dist-deploy.zip');
const archive = new ZipArchive({ zlib: { level: 9 } });

archive.pipe(output);
archive.directory('dist/', false);

await new Promise((resolve, reject) => {
  output.on('close', resolve);
  archive.on('error', reject);
  archive.finalize();
});

console.log('Created dist-deploy.zip with', archive.pointer(), 'bytes');
