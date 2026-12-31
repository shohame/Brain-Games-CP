import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = process.cwd();
const fail = (message) => { throw new Error(message); };
const games = JSON.parse(fs.readFileSync(path.join(root, "games.json"), "utf8"));
if (!Array.isArray(games)) fail("games.json must be an array");

const ids = new Set();
const slugs = new Set();
const paths = new Set();
for (const game of games) {
  if (!/^\\d{3}$/.test(game.id)) fail(`Invalid game id: ${game.id}`);
  if (ids.has(game.id)) fail(`Duplicate id: ${game.id}`);
  if (slugs.has(game.slug)) fail(`Duplicate slug: ${game.slug}`);
  if (paths.has(game.path)) fail(`Duplicate path: ${game.path}`);
  ids.add(game.id);
  slugs.add(game.slug);
  paths.add(game.path);
  if (!game.title?.en || !game.title?.he || !game.description?.en || !game.description?.he) fail(`Missing localization: ${game.id}`);
  if (game.status !== "complete") fail(`Non-complete registry entry: ${game.id}`);
  if (!Array.isArray(game.difficulty) || !Array.isArray(game.modes) || !game.modes.length) fail(`Invalid arrays: ${game.id}`);
  if (!/^[a-z0-9-]+$/.test(game.slug)) fail(`Unsafe slug: ${game.slug}`);
  if (game.path !== `games/${game.id}-${game.slug}/index.html`) fail(`Incorrect path: ${game.id}`);
  if (game.path.includes("..") || path.isAbsolute(game.path)) fail(`Unsafe path: ${game.path}`);
  for (const required of [game.path, `games/${game.id}-${game.slug}/SPEC.md`]) {
    if (!fs.existsSync(path.join(root, required))) fail(`Missing required file: ${required}`);
  }
  if (!fs.existsSync(path.join(root, "games", `${game.id}-${game.slug}`, "tests"))) fail(`Missing tests: ${game.id}`);
}

execFileSync(process.execPath, ["scripts/build-catalog.js"], { cwd: root, stdio: "pipe" });
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const match = html.match(/<!-- CATALOG:START -->[\s\S]*?<!-- CATALOG:END -->/);
if (!match) fail("Catalog markers missing");
if (!html.includes(`${games.length} completed games`)) fail("Catalog count missing or stale");
for (const game of games) {
  if (!html.includes(`./${game.path}`)) fail(`Catalog link missing: ${game.id}`);
  if ((html.match(new RegExp(game.path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) || []).length < 1) fail(`Catalog path missing: ${game.id}`);
}
console.log(`Validated ${games.length} complete games.`);
