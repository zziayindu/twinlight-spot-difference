// main.ts — hand Twinlight Atelier in: copy game/ and screenshots/ to the
// output directory and write dossier.json with the kit's buildDossier.
import { chmodSync, copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function makeWritable(path: string): void {
  try { chmodSync(path, 0o755); } catch { /* already writable */ }
  if (existsSync(path) && statSync(path).isDirectory()) {
    for (const entry of readdirSync(path)) makeWritable(join(path, entry));
  }
}

// Clear only what is inside the output directory — never the directory
// itself, which may be a mount point in the grader.
mkdirSync(output, { recursive: true });
for (const entry of readdirSync(output)) {
  const target = join(output, entry);
  makeWritable(target);
  rmSync(target, { recursive: true, force: true });
}

function copyTree(from: string, to: string): number {
  mkdirSync(to, { recursive: true });
  let files = 0;
  for (const entry of readdirSync(from).sort()) {
    const src = join(from, entry);
    const dst = join(to, entry);
    if (statSync(src).isDirectory()) {
      files += copyTree(src, dst);
    } else {
      copyFileSync(src, dst);
      files += 1;
    }
  }
  return files;
}

const gameFiles = copyTree(join(root, "game"), join(output, "game"));
const shotFiles = copyTree(join(root, "screenshots"), join(output, "screenshots"));

const dossier = buildDossier(output, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
});
writeFileSync(join(output, "dossier.json"), dossier);

console.log(`Twinlight Atelier: ${gameFiles} game files, ${shotFiles} screenshots, dossier ${dossier.length} bytes -> ${output}`);
