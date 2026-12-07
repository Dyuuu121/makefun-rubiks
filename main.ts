// Entry point: read every scrambled cube under the input directory and write
// one solution file per cube under the output directory.
// Search budget is counted in nodes (25M per cube), so reruns are identical.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const inputRoot = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputRoot = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const NODE_BUDGET = 25_000_000; // per cube; tuned on the practice set
const LENGTH_CAP = 22;

initTables();
for (const cubeId of readdirSync(inputRoot).sort()) {
  const facelets = readFileSync(join(inputRoot, cubeId, 'cube.txt'), 'utf8').trim();
  const cube = Cube.fromFacelets(facelets);
  if (cube === null) throw new Error(`invalid cube in ${cubeId}/cube.txt`);
  let result = solve(cube, { maxLength: LENGTH_CAP, nodes: NODE_BUDGET });
  if (!result.moves) {
    result = solve(cube, { maxLength: LENGTH_CAP, first: true });
  }
  const moves = result.moves ?? [];
  mkdirSync(join(outputRoot, cubeId), { recursive: true });
  writeFileSync(join(outputRoot, cubeId, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}
