import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const registryPath = path.join(root, "games.json");
const indexPath = path.join(root, "index.html");
const games = JSON.parse(fs.readFileSync(registryPath, "utf8"));

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

const cards = games.map((game) => {
  const titleEn = escapeHtml(game.title.en);
  const titleHe = escapeHtml(game.title.he);
  const descEn = escapeHtml(game.description.en);
  const descHe = escapeHtml(game.description.he);
  const pathName = escapeHtml(game.path);
  return `    <article class="game-card">
      <a class="game-card-link" lang="en" href="./${pathName}">
        <div class="game-card-fallback" aria-hidden="true">${escapeHtml(game.title.en[0])}</div>
        <div class="game-card-body">
          <h2>${titleEn}<span lang="he" dir="rtl"> / ${titleHe}</span></h2>
          <p>${descEn}</p>
          <p lang="he" dir="rtl">${descHe}</p>
          <span class="game-card-category">${escapeHtml(game.category)}</span>
        </div>
      </a>
    </article>`;
}).join("\n");

const countLabel = `${games.length} completed games / ${games.length} משחקים מושלמים`;
const section = games.length
  ? `    <section class="game-grid" aria-label="Game catalog">\n${cards}\n    </section>`
  : `    <section class="catalog-empty" aria-label="Game catalog">\n      <h2>No games published yet</h2>\n      <p>The first game is under development. Check back soon.</p>\n      <p lang="he" dir="rtl">אין משחקים מפורסמים עדיין. המשחק הראשון בפיתוח.</p>\n    </section>`;

let html = fs.readFileSync(indexPath, "utf8");
html = html.replace(/    <p id="catalog-count"[^>]*>[\s\S]*?<\/p>/, `    <p id="catalog-count" class="catalog-count">${countLabel}</p>`);
html = html.replace(/<!-- CATALOG:START -->[\s\S]*?<!-- CATALOG:END -->/, `<!-- CATALOG:START -->\n${section}\n    <!-- CATALOG:END -->`);
fs.writeFileSync(indexPath, html);
