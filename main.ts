// STRIKER'S LEDGER: soccer campaign entrypoint for the make.fun bounty,
// with 6 leagues, 18 matches and 3 strikers (Node 22, standard library only).
// The game is plain static files under game/ and plays offline in a browser,
// with 4 staged screenshots under screenshots/. This program hands it in: it
// copies game/ and screenshots/ from beside this file to /output and writes
// /output/dossier.json, the deterministic summary the judge reads, via
// vendor/makefun-game.ts. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The grader runs this program twice from a read-only checkout, with no
// network, 1 CPU and 1024 MB, and both runs must write the same bytes — so
// every path below is resolved from this file's own location, never from
// the working directory, and nothing here reads the clock or the network.

import { cpSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly instead of handing in an empty game: the grader's two runs
// must both see the same complete files, and a missing game/ or
// screenshots/ means the checkout is not the entry that was built.
if (!existsSync(join(here, 'game', 'index.html')))
  throw new Error('main.ts: game/index.html is missing from the checkout');
if (!existsSync(join(here, 'screenshots')))
  throw new Error('main.ts: screenshots/ is missing from the checkout');

// Validate the complete staged set before creating or copying any output.
const shots = JSON.parse(readFileSync(join(here, 'shots.json'), 'utf8'));
for (const shot of shots) {
  const screenshotPath = join(here, 'screenshots', shot.name);
  if (!existsSync(screenshotPath))
    throw new Error(`main.ts: screenshot file is missing: ${shot.name}`);
  if (statSync(screenshotPath).size > 262144)
    throw new Error(`main.ts: screenshot file exceeds 262144 bytes: ${shot.name}`);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots')))
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes
// the bytes; the others refuse an entry the scorer would refuse (more than
// 4 screenshots or one over 256 KiB; more than 993 files in game/ or 48 MiB
// of game files, in all, or a path under game/ over 1000 bytes: game/ counts
// beside /output's own 1000-entry cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  }),
);
