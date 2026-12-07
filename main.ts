// main.ts — entrypoint for the make.fun bounty entry.
//
// Copies the playable game (game/) and its staged screenshots
// (screenshots/) into the grader's output directory, then writes the
// entry dossier (dossier.json) exactly as the kit's buildDossier
// produces it. No network, no clock, no randomness: the same input
// always produces the same bytes.
//
// Usage:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// Without MAKEFUN_OUTPUT_DIR it writes to /output when that directory
// exists, and to ./out otherwise.

import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

// The scorer's caps for this bounty, from the kit.
const CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const SCREENSHOT_MIN = 3;
const SCREENSHOT_MAX = 4;

const repoRoot = dirname(fileURLToPath(import.meta.url));

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== '') return resolve(fromEnv);
  if (existsSync('/output')) return '/output';
  return resolve(repoRoot, 'out');
}

function chmodBestEffort(path: string, mode: number): void {
  // Best-effort only: in the grader sandbox /output already exists,
  // is writable but owned by root, and the program runs as user 65534.
  // Writing into such a directory works, but chmod on it throws EPERM
  // (chmod needs ownership). Never let that kill the run.
  try {
    chmodSync(path, mode);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException)?.code;
    if (code !== 'EPERM' && code !== 'EACCES') throw error;
  }
}

function ensureDir(path: string): void {
  try {
    mkdirSync(path, { mode: 0o755, recursive: true });
  } catch (error) {
    /* mkdir on an already-existing directory owned by root throws
       EACCES when the parent is not writable (the kernel checks the
       parent's write permission before the existence check) — but if
       the directory is already there, there is nothing to create.
       Only a real failure (the directory is missing and cannot be
       created) kills the run. */
    const code = (error as NodeJS.ErrnoException)?.code;
    if (code !== 'EEXIST' && !(code === 'EACCES' && existsSync(path))) throw error;
  }
  chmodBestEffort(path, 0o755);
}

function listFilesSorted(dir: string): string[] {
  const found: string[] = [];
  const walk = (current: string): void => {
    const entries = readdirSync(current).sort();
    for (const name of entries) {
      const full = join(current, name);
      const info = statSync(full);
      if (info.isDirectory()) walk(full);
      else if (info.isFile()) found.push(full);
    }
  };
  walk(dir);
  return found.sort();
}

function copyTree(sourceDir: string, targetDir: string): string[] {
  const files = listFilesSorted(sourceDir);
  for (const source of files) {
    const relative = source.slice(sourceDir.length + 1);
    const target = join(targetDir, relative);
    ensureDir(dirname(target));
    copyFileSync(source, target);
    chmodBestEffort(target, 0o644);
  }
  return files;
}

function checkScreenshots(dir: string): void {
  const names = readdirSync(dir)
    .filter((name) => name.toLowerCase().endsWith('.jpg'))
    .sort();
  if (names.length < SCREENSHOT_MIN || names.length > SCREENSHOT_MAX) {
    throw new Error(
      `screenshots: expected ${SCREENSHOT_MIN}-${SCREENSHOT_MAX} JPEG files, found ${names.length}`,
    );
  }
  for (const name of names) {
    const size = statSync(join(dir, name)).size;
    const limit = CAPS.screenshots?.max_bytes ?? 262144;
    if (size > limit) {
      throw new Error(`screenshots/${name}: ${size} bytes, over the ${limit} byte cap`);
    }
  }
}

function main(): void {
  const outDir = pickOutputDir();
  const gameDir = join(repoRoot, 'game');
  const shotsDir = join(repoRoot, 'screenshots');
  if (!existsSync(gameDir) || !statSync(gameDir).isDirectory()) {
    throw new Error(`game/ directory not found next to main.ts (${gameDir})`);
  }
  if (!existsSync(shotsDir) || !statSync(shotsDir).isDirectory()) {
    throw new Error(`screenshots/ directory not found next to main.ts (${shotsDir})`);
  }
  checkScreenshots(shotsDir);

  ensureDir(outDir);
  const gameFiles = copyTree(gameDir, join(outDir, 'game'));
  const shotFiles = copyTree(shotsDir, join(outDir, 'screenshots'));

  let dossier: Uint8Array;
  try {
    dossier = buildDossier(outDir, CAPS);
  } catch (error) {
    if (error instanceof DossierError) {
      console.error(`dossier refused: ${error.message}`);
      process.exit(1);
    }
    throw error;
  }
  const dossierPath = join(outDir, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  chmodBestEffort(dossierPath, 0o644);

  const total = gameFiles.length + shotFiles.length;
  console.log(
    `wrote ${total} files (${gameFiles.length} game, ${shotFiles.length} screenshots) and dossier.json to ${outDir}`,
  );
}

main();
