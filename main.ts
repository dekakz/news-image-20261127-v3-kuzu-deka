// news-image-20261127 v3 — entrypoint ("The World in One Day").
// Copies entry.png (the rendered front page, 40 stories / 10 regions /
// 23 fields / 13 scenes) into the grader output directory. Node 22,
// standard library only, no network, deterministic: the same input
// bytes always produce the same output bytes, because the program is
// a pure copy — it never generates, timestamps, or alters the image.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576; // 1 MiB gate from the kit rules
const HERE = dirname(fileURLToPath(import.meta.url));
const INPUT = join(HERE, "entry.png");
const OUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "output");
const OUTPUT = join(OUT_DIR, "entry.png");

function sha256(path) {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

if (!existsSync(INPUT)) {
  console.error(`missing input: ${INPUT}`);
  process.exit(1);
}

const inSize = statSync(INPUT).size;
if (inSize > MAX_BYTES) {
  console.error(`entry.png is ${inSize} bytes, over the ${MAX_BYTES} byte gate`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(INPUT, OUTPUT);

const outSize = statSync(OUTPUT).size;
const inHash = sha256(INPUT);
const outHash = sha256(OUTPUT);
if (inSize !== outSize || inHash !== outHash) {
  console.error(`copy mismatch: input ${inSize} bytes ${inHash}, output ${outSize} bytes ${outHash}`);
  process.exit(1);
}

console.log(`entry.png: ${inSize} bytes, sha256 ${inHash}`);
console.log(`wrote ${OUTPUT} (identical bytes, verified)`);
