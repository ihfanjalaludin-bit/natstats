// NusaraStats entrypoint: hand the static site in for grading.
//
// Copies the repository's app/ and screenshots/ into the output directory
// (taken from MAKEFUN_OUTPUT_DIR, or /output when that is unset) and writes
// /output/dossier.json with the kit's own dossier library. The output
// directory itself is never removed — only the entries inside it are cleared
// first, so a mounted output folder stays usable.
//
// Run locally with:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { buildDossier } from "./vendor/makefun-frontend.ts";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 3, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function clearContents(dir: string): void {
  // Empty the folder without deleting the folder itself.
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function copyTree(src: string, dest: string): number {
  cpSync(src, dest, { recursive: true });
  let count = 0;
  const walk = (d: string): void => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      if (e.isDirectory()) walk(join(d, e.name));
      else count += 1;
    }
  };
  walk(dest);
  return count;
}

function main(): void {
  const appSrc = join(repoRoot, "app");
  const shotsSrc = join(repoRoot, "screenshots");
  if (!existsSync(appSrc)) throw new Error("main.ts: app/ is missing from " + repoRoot);
  if (!existsSync(shotsSrc)) throw new Error("main.ts: screenshots/ is missing from " + repoRoot);

  mkdirSync(outDir, { recursive: true });
  clearContents(outDir);

  const appFiles = copyTree(appSrc, join(outDir, "app"));
  const shotFiles = copyTree(shotsSrc, join(outDir, "screenshots"));

  const dossier = buildDossier(outDir, dossierCaps);
  writeFileSync(join(outDir, "dossier.json"), dossier);

  console.log(
    "NusaraStats handed in: " + appFiles + " app files, " + shotFiles +
    " screenshots, dossier.json " + dossier.length + " bytes -> " + outDir,
  );
}

main();
