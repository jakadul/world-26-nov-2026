// news-image-20261126 entry (Node 22, standard library only): the image is entry.png beside this
// file, a one-page summary of the world's news on Thursday 26 November 2026 rendered from page/
// by tools/render.py. The program copies it to /output/entry.png, the bytes the judge sees.
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(out, 'entry.png'));
console.log(`entry.png written to ${out}`);
