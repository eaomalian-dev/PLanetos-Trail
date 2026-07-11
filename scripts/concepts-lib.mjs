import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const manifestPath = path.join(projectRoot, "data", "concept-arts.json");

export function readManifest() {
  return JSON.parse(fs.readFileSync(manifestPath, "utf8"));
}

const statusLabels = {
  frozen: "Aprovado e congelado",
  review: "Em avaliação",
  obsolete: "Obsoleto",
  rejected: "Rejeitado",
  planned: "Planejado",
  reference: "Referência de produção"
};

const sectionDefinitions = [
  ["frozen", "Cânone aprovado e congelado"],
  ["review", "Aguardando avaliação"],
  ["obsolete", "Versões substituídas ou obsoletas"],
  ["rejected", "Versões rejeitadas"],
  ["planned", "Próximas identidades planejadas"],
  ["reference", "Referências cartográficas e composicionais"]
];

const escapeHtml = (value = "") => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

function renderCard(entry) {
  const canon = entry.styleCanon
    ? `<p class="canon">Cânone associado: <a href="../../data/style-canons/${escapeHtml(entry.styleCanon)}.json">${escapeHtml(entry.styleCanon)}</a></p>`
    : "";
  return `<article class="status-${entry.status}${entry.portrait ? " portrait" : ""}">
    <a class="image-link" href="${escapeHtml(entry.imagePath)}"><img src="${escapeHtml(entry.imagePath)}" alt="${escapeHtml(entry.title)}" loading="lazy" /></a>
    <div class="copy">
      <span class="tag">${statusLabels[entry.status]}</span>
      <h3>${escapeHtml(entry.subject)} <small>${escapeHtml(entry.version)}</small></h3>
      <p>${escapeHtml(entry.description)}</p>
      <p class="reason"><strong>Situação:</strong> ${escapeHtml(entry.statusReason)}</p>
      ${canon}
    </div>
  </article>`;
}

export function renderGallery(manifest) {
  const entries = [...manifest.entries].sort((a, b) => a.displayOrder - b.displayOrder);
  const counts = Object.fromEntries(["frozen", "review", "rejected", "obsolete"].map(status => [status, entries.filter(entry => entry.status === status).length]));
  const sections = sectionDefinitions.map(([status, title]) => {
    const matching = entries.filter(entry => entry.status === status);
    if (!matching.length) return "";
    return `<section class="gallery-section"><h2>${title}</h2><div class="grid">${matching.map(renderCard).join("\n")}</div></section>`;
  }).join("\n");
  const sequence = manifest.productionSequence.map(item => `<li class="sequence-${item.state}"><strong>${escapeHtml(item.subject)}</strong><span>${escapeHtml(item.label)}</span></li>`).join("");

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Planetos Trail — Arquivo de Concept Art</title>
  <style>
    :root{color-scheme:dark;--ink:#eee4ce;--muted:#a49a85;--gold:#c5a15c;--panel:#121818;--line:#283130;--review:#678b91;--reject:#8b554e}
    *{box-sizing:border-box}body{margin:0;background:#080c0d;color:var(--ink);font-family:Georgia,serif}header,.dashboard,main{max-width:1500px;margin:auto;padding-inline:28px}header{padding-top:56px;padding-bottom:32px}header p,h2,.tag,.eyebrow{font-family:Arial,sans-serif;text-transform:uppercase;letter-spacing:.2em}header p{color:var(--gold);font-size:10px}h1{margin:10px 0;font-size:clamp(42px,7vw,92px);font-weight:400;line-height:.9}header>span{color:var(--muted);font-style:italic}.notice{border-block:1px solid #252e2d;color:#b8ae98;font:12px/1.6 Arial,sans-serif;padding:18px 0}.dashboard{padding-top:30px}.summary{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.metric{border:1px solid var(--line);background:var(--panel);padding:18px}.metric strong{display:block;color:var(--gold);font-size:36px;font-weight:400}.metric span{color:var(--muted);font:10px/1.4 Arial,sans-serif;text-transform:uppercase;letter-spacing:.12em}.next-action{margin:18px 0;padding:20px;border-left:3px solid var(--gold);background:#151713;font:15px/1.5 Arial,sans-serif}.eyebrow{display:block;color:var(--gold);font-size:9px;margin-bottom:5px}.sequence{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;padding:0;list-style:none}.sequence li{padding:13px;border-top:2px solid var(--line);background:#0e1314}.sequence strong,.sequence span{display:block}.sequence strong{font-size:16px}.sequence span{margin-top:4px;color:var(--muted);font:9px/1.4 Arial,sans-serif}.sequence-frozen{border-color:var(--gold)!important}.sequence-review{border-color:var(--review)!important}main{padding-bottom:80px}h2{margin:48px 0 18px;color:var(--gold);font-size:11px}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}article{overflow:hidden;border:1px solid var(--line);background:var(--panel)}article.status-frozen{border-color:#745f35}article.status-review{border-color:var(--review)}article.status-rejected{border-color:#4f3431}.image-link{display:block}article img{display:block;width:100%;aspect-ratio:3/2;object-fit:cover;background:#0d1213}article.portrait img{aspect-ratio:2/3;object-fit:contain}.copy{padding:18px 20px 22px}.tag{display:inline-block;color:var(--gold);font-size:8px;border:1px solid currentColor;padding:5px 7px}.status-review .tag{color:#8fb9bf}.status-rejected .tag{color:#b87970}h3{margin:10px 0 8px;font-size:25px;font-weight:400}h3 small{color:var(--muted);font-size:.6em}article p{margin:0;color:var(--muted);font:11px/1.55 Arial,sans-serif}.reason{margin-top:10px!important;color:#c5baa4!important}.canon{margin-top:10px!important}.canon a{color:var(--gold);text-decoration:underline}a{color:inherit;text-decoration:none}.image-link:hover img{filter:brightness(1.08)}
    @media(max-width:900px){.summary{grid-template-columns:repeat(2,1fr)}.sequence{grid-template-columns:repeat(3,1fr)}}@media(max-width:760px){header{padding-top:34px}.grid{grid-template-columns:1fr}main,header,.dashboard{padding-inline:16px}.sequence{grid-template-columns:repeat(2,1fr)}}
  </style>
</head>
<body>
  <header><p>Planetos Trail · arquivo de produção</p><h1>Concept Art<br />e Estudos</h1><span>Histórico completo de identidades, decisões e referências do pipeline artístico.</span><div class="notice">As versões rejeitadas e obsoletas permanecem visíveis como registro. Somente aprovação humana explícita permite congelar uma identidade.</div></header>
  <section class="dashboard" aria-label="Resumo de produção"><div class="summary"><div class="metric"><strong>${counts.frozen}</strong><span>identidades congeladas</span></div><div class="metric"><strong>${counts.review}</strong><span>aguardando avaliação</span></div><div class="metric"><strong>${counts.rejected}</strong><span>versões rejeitadas</span></div><div class="metric"><strong>${counts.obsolete}</strong><span>versões obsoletas</span></div></div><div class="next-action"><span class="eyebrow">Próxima ação oficial</span>${escapeHtml(manifest.officialNextAction)}</div><ol class="sequence">${sequence}</ol></section>
  <main>${sections}</main>
</body>
</html>\n`;
}
