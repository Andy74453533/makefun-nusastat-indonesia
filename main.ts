// NusaStat entrypoint (Node 22, standard library only).
//
// The site is plain static files in app/ beside this file: an index page,
// one stylesheet and ES modules, with its figures held in its own files.
// Nothing it runs, styles or shows is fetched from another origin, so it
// opens offline from any static server with app/ at the root.
//
// This program hands the entry in: it copies app/ and screenshots/ from
// beside this file into the output directory and writes dossier.json there
// with the vendored make.fun library, which summarises the site for the
// judge (its screenshots, first-load files and bytes, and its source).
// Leave vendor/makefun-frontend.ts untouched: the scorer rebuilds the
// dossier with its own copy and compares the two byte for byte.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The two runs the grader makes must write identical bytes, so this program
// copies files as they are and lets the library write the dossier; it
// invents nothing time- or order-dependent of its own.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Refuse early, with a plain error, when a required input is missing, so a
// half-written entry never reaches the scorer as a silent partial output.
for (const needed of ['app', 'app/index.html', 'screenshots', 'vendor/makefun-frontend.ts']) {
  if (!existsSync(join(here, needed))) {
    throw new Error(`NusaStat entry is incomplete: missing ${needed}`);
  }
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps, as the kit's reference gate states them: at most 4
// screenshots of 256 KiB each; app/ at most 993 files and directories and
// 16 MiB in all; the dossier text at most 160 KiB. The program refuses
// rather than handing in an entry the scorer would refuse.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
