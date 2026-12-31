import { safeRead, safeWrite, SETTINGS_KEY, FAVORITES_KEY } from "./storage.js";
import { t } from "./i18n.js";

const settings = safeRead(SETTINGS_KEY, {});
const preferred = settings.language || (navigator.language.toLowerCase().startsWith("he") ? "he" : "en");
let language = preferred === "he" ? "he" : "en";
let favoritesOnly = false;

function applyTheme(theme) {
  const resolved = theme === "system"
    ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : theme;
  document.documentElement.dataset.theme = resolved;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "he" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(language, node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(language, node.dataset.i18nPlaceholder);
  });
  const languageSelect = document.querySelector("#language-select");
  if (languageSelect) languageSelect.value = language;
}

async function loadCatalog() {
  const response = await fetch("./games.json");
  if (!response.ok) throw new Error("Could not load game registry");
  const games = await response.json();
  const favorites = new Set(Array.isArray(safeRead(FAVORITES_KEY, [])) ? safeRead(FAVORITES_KEY, []) : []);
  const count = document.querySelector("#catalog-count");
  const marker = document.querySelector("#game-search");
  count.textContent = `${games.length} ${t(language, "completed")}`;

  const categorySelect = document.querySelector("#category-filter");
  const categories = [...new Set(games.map((game) => game.category))].sort();
  categorySelect.replaceChildren();
  const all = document.createElement("option");
  all.value = "all";
  all.textContent = t(language, "allCategories");
  categorySelect.append(all);
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categorySelect.append(option);
  });

  function render() {
    const query = marker.value.trim().toLowerCase();
    const category = categorySelect.value;
    const filtered = games.filter((game) => {
      const title = game.title?.[language] || game.title?.en || "";
      const description = game.description?.[language] || game.description?.en || "";
      const matchesText = `${title} ${description}`.toLowerCase().includes(query);
      const matchesCategory = category === "all" || game.category === category;
      const matchesFavorites = !favoritesOnly || favorites.has(game.id);
      return matchesText && matchesCategory && matchesFavorites;
    });

    const catalog = document.querySelector(".game-grid") || document.querySelector(".catalog-empty");
    const cards = filtered.map((game) => {
      const title = escapeHtml(game.title?.[language] || game.title?.en || "");
      const description = escapeHtml(game.description?.[language] || game.description?.en || "");
      const isFavorite = favorites.has(game.id);
      return `<article class="game-card">
        <button class="favorite-button" type="button" data-favorite="${escapeHtml(game.id)}" aria-pressed="${isFavorite}" aria-label="${isFavorite ? "Remove" : "Add"} favorite">${isFavorite ? "★" : "☆"}</button>
        <a class="game-card-link" href="./${escapeHtml(game.path)}">
          <div class="game-card-fallback" aria-hidden="true">${escapeHtml(game.title?.[language]?.[0] || game.title?.en?.[0] || "BG")}</div>
          <div class="game-card-body"><h2>${title}</h2><p>${description}</p><span class="game-card-category">${escapeHtml(game.category)}</span></div>
        </a>
      </article>`;
    }).join("");
    if (games.length === 0) {
      catalog.outerHTML = language === "he"
        ? `<section class="catalog-empty" aria-label="Game catalog"><h2>אין משחקים מפורסמים עדיין</h2><p>המשחק הראשון בפיתוח. חזרו בקרוב.</p></section>`
        : `<section class="catalog-empty" aria-label="Game catalog"><h2>No games published yet</h2><p>The first game is under development. Check back soon.</p></section>`;
    } else {
      catalog.outerHTML = cards ? `<section class="game-grid" aria-label="Games">${cards}</section>` : `<section class="catalog-empty"><h2>${t(language, "search")}</h2></section>`;
    }

    document.querySelectorAll("[data-favorite]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.dataset.favorite;
        if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
        safeWrite(FAVORITES_KEY, [...favorites]);
        render();
      });
    });
  }

  marker.addEventListener("input", render);
  categorySelect.addEventListener("change", render);
  document.querySelector("#favorites-toggle").addEventListener("click", (event) => {
    favoritesOnly = !favoritesOnly;
    event.currentTarget.setAttribute("aria-pressed", String(favoritesOnly));
    render();
  });
  render();
}

applyLanguage();
applyTheme(safeRead(SETTINGS_KEY, {}).theme || "system");

document.querySelector("#language-select").addEventListener("change", (event) => {
  language = event.target.value;
  const next = { ...safeRead(SETTINGS_KEY, {}), language };
  safeWrite(SETTINGS_KEY, next);
  applyLanguage();
  loadCatalog().catch(console.error);
});
document.querySelector("#theme-select").addEventListener("change", (event) => {
  const theme = event.target.value;
  const next = { ...safeRead(SETTINGS_KEY, {}), theme };
  safeWrite(SETTINGS_KEY, next);
  applyTheme(theme);
});
document.querySelector("#theme-select").value = safeRead(SETTINGS_KEY, {}).theme || "system";
loadCatalog().catch((error) => console.error(error));
