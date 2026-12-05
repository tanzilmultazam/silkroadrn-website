// Download every image listed in src/data/media.ts from the old WordPress
// site into public/. Safe to re-run: files that already exist are skipped.
// Usage: npm run fetch-media
import { mkdir, writeFile, access, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const manifest = await readFile(new URL('../src/data/media.ts', import.meta.url), 'utf8');

// Re-evaluate the manifest without a TS toolchain: pull out local/path pairs.
const OLD = 'https://silkroadrn.org/wp-content/uploads';
const pairs = [];
for (const [, local, path] of manifest.matchAll(/m\(\s*'([^']+)',\s*'([^']+)'/g)) {
  pairs.push({ local, remote: `${OLD}/${path}` });
}
// Gallery arrays are generated in code; rebuild them the same way.
const block = (name) => {
  const match = manifest.match(new RegExp(`const ${name} = \\[([\\s\\S]*?)\\];`));
  return match ? [...match[1].matchAll(/'([^']+)'/g)].map((x) => x[1]) : [];
};
const pad = (n) => String(n).padStart(2, '0');
const ext = (p) => p.slice(p.lastIndexOf('.'));
block('scopusFiles').forEach((p, i) =>
  pairs.push({ local: `/media/events/scopus-camp-2025/${pad(i + 1)}${ext(p)}`, remote: `${OLD}/${p}` }),
);
block('airiFiles').forEach((p, i) =>
  pairs.push({ local: `/media/events/airi-uz-2026/${pad(i + 1)}${ext(p)}`, remote: `${OLD}/${p}` }),
);

// Openly licensed images with full URLs: x('local', 'https://...', ...)
for (const [, local, remote] of manifest.matchAll(/x\(\s*'([^']+)',\s*'(https:[^']+)'/g)) {
  pairs.push({ local, remote });
}

let ok = 0, skipped = 0, failed = 0;
for (const { local, remote } of pairs) {
  const target = join('public', local);
  try {
    await access(target);
    skipped++;
    continue;
  } catch {}
  try {
    const res = await fetch(remote, { headers: { 'User-Agent': 'silkroadrn-website media fetch (https://silkroadrn.org)' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, Buffer.from(await res.arrayBuffer()));
    ok++;
    console.log(`saved  ${local}`);
  } catch (err) {
    failed++;
    console.error(`FAILED ${remote}: ${err.message}`);
  }
}
console.log(`\n${ok} downloaded, ${skipped} already present, ${failed} failed (of ${pairs.length}).`);
if (failed) process.exitCode = 1;
