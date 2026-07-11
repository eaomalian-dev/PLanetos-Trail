import fs from "node:fs";
import path from "node:path";
import { projectRoot, readManifest, renderGallery } from "./concepts-lib.mjs";

const validStatuses = new Set(["frozen", "review", "obsolete", "rejected", "planned", "reference"]);
const requiredFields = ["id", "subject", "version", "title", "kind", "status", "date", "description", "statusReason", "frozenCanon", "displayOrder", "artDirectionNotes"];
const errors = [];
let manifest;

try { manifest = readManifest(); } catch (error) { console.error(`Manifesto inválido: ${error.message}`); process.exit(1); }

const ids = new Set();
const versions = new Set();
for (const [index, entry] of manifest.entries.entries()) {
  const label = entry.id || `entrada ${index + 1}`;
  for (const field of requiredFields) if (entry[field] === undefined || entry[field] === "") errors.push(`${label}: campo obrigatório ausente: ${field}.`);
  if (ids.has(entry.id)) errors.push(`${label}: ID duplicado.`); else ids.add(entry.id);
  const versionKey = `${entry.subject}::${entry.version}`.toLocaleLowerCase("pt-BR");
  if (versions.has(versionKey)) errors.push(`${label}: versão duplicada para ${entry.subject} ${entry.version}.`); else versions.add(versionKey);
  if (!validStatuses.has(entry.status)) errors.push(`${label}: status inválido "${entry.status}".`);
  if (entry.imagePath) {
    const assetPath = path.join(projectRoot, "public", ...entry.imagePath.replace(/^\//, "").split("/"));
    if (!fs.existsSync(assetPath)) errors.push(`${label}: asset não encontrado em ${entry.imagePath}.`);
  } else if (entry.status !== "planned") errors.push(`${label}: imagePath é obrigatório para status ${entry.status}.`);
  if (entry.status === "frozen" && (!entry.description.trim() || !entry.artDirectionNotes.trim() || !entry.styleCanon)) errors.push(`${label}: arte congelada exige descrição, notas e style canon.`);
  if (entry.status === "obsolete" && !entry.replacedBy) errors.push(`${label}: versão obsoleta deve informar replacedBy.`);
  if (entry.replacedBy && !manifest.entries.some(candidate => candidate.id === entry.replacedBy)) errors.push(`${label}: replacedBy aponta para ID inexistente.`);
  if (entry.frozenCanon !== (entry.status === "frozen")) errors.push(`${label}: frozenCanon deve corresponder ao status frozen.`);
  if (entry.styleCanon) {
    const canonPath = path.join(projectRoot, "data", "style-canons", `${entry.styleCanon}.json`);
    if (!fs.existsSync(canonPath)) errors.push(`${label}: style canon não encontrado: ${entry.styleCanon}.`);
  }
}

const galleryPath = path.join(projectRoot, "public", "concepts", "index.html");
if (!fs.existsSync(galleryPath)) errors.push("Galeria gerada não encontrada em public/concepts/index.html.");
else if (fs.readFileSync(galleryPath, "utf8") !== renderGallery(manifest)) errors.push("Galeria desatualizada. Execute npm run render:concepts.");

if (errors.length) { console.error(`Validação falhou com ${errors.length} inconsistência(s):\n- ${errors.join("\n- ")}`); process.exit(1); }
console.log(`Manifesto válido: ${manifest.entries.length} entradas, ${ids.size} IDs únicos e todos os assets presentes.`);
