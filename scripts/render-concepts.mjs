import fs from "node:fs";
import path from "node:path";
import { projectRoot, readManifest, renderGallery } from "./concepts-lib.mjs";

const outputPath = path.join(projectRoot, "public", "concepts", "index.html");
fs.writeFileSync(outputPath, renderGallery(readManifest()), "utf8");
console.log(`Galeria gerada em ${path.relative(projectRoot, outputPath)}.`);
