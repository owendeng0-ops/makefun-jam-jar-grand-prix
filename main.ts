// Jam Jar Grand Prix — entry program (Node 22, standard library only).
//
// The game itself is the static site under game/ (one self-contained
// index.html: a pseudo-3D sunset kart racer with eight karts, item
// boxes, three laps and a results table, drawn entirely with canvas
// shapes — no assets and no network requests). This program hands the
// entry in: it copies game/ and screenshots/ beside this file into
// /output and writes /output/dossier.json, the summary the judge
// reads, using the vendored make.fun library in vendor/.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// To play: serve game/ with any static server and open index.html.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's caps: at most 4 screenshots of 256 KiB each, game/ at most
// 993 entries and 48 MiB in all. This entry is one HTML file and four
// JPEGs, so it sits far inside every limit; the caps are still passed
// explicitly so the dossier is built exactly as the gate rebuilds it.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(here, name);
  if (!existsSync(from)) throw new Error(`${name}/ is missing beside main.ts`);
  mkdirSync(join(out, name), { recursive: true });
  cpSync(from, join(out, name), { recursive: true });
}

mkdirSync(out, { recursive: true });
copyTree('game');
copyTree('screenshots');

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier.json written to', out);
} catch (err) {
  if (err instanceof DossierError) {
    // The grader keeps a run's output from me, so a local run is where
    // a refusal has to surface: print it plainly and fail the run.
    console.error('main.ts: no dossier.json written:', err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
