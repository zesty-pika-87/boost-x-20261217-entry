// Boost X entry for the 17 December 2026 edition.
// The four public posts are listed in POSTS.json; this program copies
// that list into the output folder exactly as written, twice-safe.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(sourceDir, "POSTS.json"), join(outputDir, "POSTS.json"));
console.log("boost-x posts list copied");
