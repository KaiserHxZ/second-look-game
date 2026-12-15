// main.ts — package "Second Look" for grading: copy game/ and
// screenshots/ into the output directory, sanity-check the entry,
// then write dossier.json with the vendored builder.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

// The grader runs this file with an unrelated working directory, so
// resolve every repo-relative path against this file's own directory.
const here = fileURLToPath(new URL('.', import.meta.url));

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The scorer's caps for this bounty.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function fail(message: string): never {
  console.error(`second-look: ${message}`);
  process.exit(1);
}

// --- validate the entry before copying anything ---
if (!existsSync(join(here, 'game/index.html'))) fail('game/index.html is missing');
const shots = readdirSync(join(here, 'screenshots'))
  .filter((name) => /\.(jpe?g|png)$/i.test(name))
  .sort();
if (shots.length < 3 || shots.length > 4) {
  fail(`expected 3-4 screenshots, found ${shots.length}`);
}
for (const name of shots) {
  const bytes = statSync(join(here, 'screenshots', name)).size;
  if (bytes > caps.screenshots!.max_bytes) {
    fail(`screenshots/${name} is ${bytes} bytes, over the ${caps.screenshots!.max_bytes} cap`);
  }
}

// --- copy the payload ---
mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

// --- build and write the dossier ---
const dossier = buildDossier(outDir, caps);
writeFileSync(join(outDir, 'dossier.json'), dossier);

// --- summary: how much of the text budget the source uses ---
function sourceStats(dir: string): { files: number; bytes: number } {
  let files = 0;
  let bytes = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      const sub = sourceStats(path);
      files += sub.files;
      bytes += sub.bytes;
    } else {
      files += 1;
      bytes += statSync(path).size;
    }
  }
  return { files, bytes };
}
const src = sourceStats(join(here, 'game'));
const pct = ((src.bytes / caps.text_max_bytes) * 100).toFixed(1);

console.log(
  `second-look: packaged game/ (${src.files} files, ${src.bytes} source bytes, ` +
  `${pct}% of the ${caps.text_max_bytes} text cap) + ${shots.length} screenshots ` +
  `(${shots.join(', ')}), dossier.json is ${dossier.length} bytes -> ${outDir}`,
);
