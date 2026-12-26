// Static build: copies the site into dist/ (no dependencies needed).
import { rmSync, mkdirSync, cpSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
for (const f of ["index.html", "robots.txt", "css", "js"]) {
  if (!existsSync(join(root, f))) { console.error("Missing required file: " + f); process.exit(1); }
  cpSync(join(root, f), join(dist, f), { recursive: true });
}
cpSync(join(root, "public"), dist, { recursive: true }); // assets/ and catalogue/ end up at the site root
console.log("Build complete: dist/");
