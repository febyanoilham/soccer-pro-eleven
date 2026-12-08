// Soccer Pro Eleven — entry program for the make.fun bounty.
// Run with: node main.ts
// It copies the game page and the screenshots into the output directory,
// then writes dossier.json there using the make.fun dossier library.
// Running it twice over the same inputs produces byte-identical output:
// nothing here depends on the clock or on randomness.

import { chmodSync, copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

// Where this program lives (the repository root), so the source paths below
// work no matter which directory the program is started from.
const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)));

// The grader hands us the output directory through the environment; when
// running locally we fall back to ./out next to this file.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : join(repoRoot, 'out');

// The files this entry hands in: the game page and its four screenshots.
const gamePage = join(repoRoot, 'game', 'index.html');
const screenshotNames = ['1-start.jpg', '2-play.jpg', '3-goal.jpg', '4-win.jpg'];

/**
 * Best-effort chmod. In the grader's sandbox the output directory already
 * exists, is writable, but is owned by root while this program runs as a
 * different user, so chmod on it fails with EPERM even though the files
 * inside are fine. That error (and EACCES) is safe to ignore; anything
 * else is a real problem and must still surface.
 */
function chmodBestEffort(path: string, mode: number): void {
  try {
    chmodSync(path, mode);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === 'EPERM' || code === 'EACCES') return;
    throw err;
  }
}

/** Create a directory (and its parents) when it is missing, then set its mode. */
function ensureDir(path: string): void {
  if (existsSync(path)) return;
  mkdirSync(path, { recursive: true });
  chmodBestEffort(path, 0o755);
}

/** Copy one file into a directory that already exists, then set its mode. */
function copyIntoDir(source: string, destDir: string, mode: number): void {
  const dest = join(destDir, source.split('/').pop() as string);
  copyFileSync(source, dest);
  chmodBestEffort(dest, mode);
}

function main(): void {
  // The output directory itself: only create (and chmod) it when it is
  // not there yet; an existing directory is left exactly as it is.
  ensureDir(outputDir);

  // game/index.html -> <output>/game/index.html
  const outGameDir = join(outputDir, 'game');
  ensureDir(outGameDir);
  copyIntoDir(gamePage, outGameDir, 0o644);

  // screenshots/1-start.jpg ... 4-win.jpg -> <output>/screenshots/
  const outShotDir = join(outputDir, 'screenshots');
  ensureDir(outShotDir);
  for (const name of screenshotNames) {
    copyIntoDir(join(repoRoot, 'screenshots', name), outShotDir, 0o644);
  }

  // Build the dossier from the output directory and write it there.
  const dossier = buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  const dossierPath = join(outputDir, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  chmodBestEffort(dossierPath, 0o644);
}

main();
