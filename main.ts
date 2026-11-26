// News-image entry for 26 November 2026 (Node 22, standard library only).
// The image is the entry.png shipped beside this file; this program copies
// it to the output directory make.fun grades, so both graded runs write
// exactly the same bytes. The copy is deterministic: same input file, same
// output bytes, every run. Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, 'entry.png'), join(outDir, 'entry.png'));
