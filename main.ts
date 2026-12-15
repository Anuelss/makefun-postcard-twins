// Hands the game in: copies game/ and screenshots/ from this repository
// into the output directory and writes dossier.json beside them with the
// kit's buildDossier. Outside the grader, MAKEFUN_OUTPUT_DIR stands in
// for /output, so `MAKEFUN_OUTPUT_DIR=out node main.ts` builds locally.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(name: string): void {
  const from = join(repoRoot, name);
  const to = join(outputDir, name);
  if (!existsSync(from)) throw new Error(`missing ${name}/ in repository`);
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyTree('game');
copyTree('screenshots');

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);

// Read the hand-in back and refuse to call it done if anything is off:
// the dossier on disk must be the bytes just built, and the screenshots
// folder must hold the 3–4 renders the bounty asks for.
const onDisk = readFileSync(join(outputDir, 'dossier.json'));
if (!onDisk.equals(Buffer.from(dossier))) throw new Error('dossier.json read-back mismatch');
const shots = readdirSync(join(outputDir, 'screenshots')).filter((n) => /\.(png|jpe?g)$/i.test(n));
if (shots.length < 3 || shots.length > 4) throw new Error(`expected 3-4 screenshots, found ${shots.length}`);
if (!existsSync(join(outputDir, 'game', 'index.html'))) throw new Error('game/index.html missing from output');
console.log(`dossier.json written (${dossier.length} bytes) to ${outputDir} with ${shots.length} screenshots`);
