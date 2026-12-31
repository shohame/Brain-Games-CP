import { COLUMNS, RED, YELLOW, createInitialState, getLegalActions, applyAction, chooseComputerMove } from "./rules.js";
import { gameTranslations } from "./i18n.js";
import { safeRead, safeWrite, SETTINGS_KEY, getGameKey } from "../../shared/js/storage.js";

const settings = safeRead(SETTINGS_KEY, {});
let language = settings.language === "he" ? "he" : "en";
let mode = "computer";
let difficulty = "medium";
let state = createInitialState();
let aiTimer = null;
const boardElement = document.querySelector(".board");

for (let index = 0; index < 42; index += 1) {
  const cell = document.createElement("button");
  cell.className = "cell";
  cell.type = "button";
  cell.dataset.index = String(index);
  cell.dataset.column = String(index % COLUMNS);
  cell.setAttribute("role", "gridcell");
  cell.addEventListener("click", () => playColumn(Number(cell.dataset.column)));
  boardElement.append(cell);
}

function t(key) {
  return gameTranslations[language][key];
}

function applyTheme(theme) {
  const resolved = theme === "system"
    ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : theme;
  document.documentElement.dataset.theme = resolved;
}

function statusText() {
  if (state.outcome === "win") return t(state.winner === RED ? "winRed" : "winYellow");
  if (state.outcome === "draw") return t("draw");
  return t(state.turn === RED ? "turnRed" : "turnYellow");
}

function render() {
  document.querySelectorAll(".cell").forEach((cell, index) => {
    const value = state.board[index];
    cell.dataset.symbol = value || "";
    const column = index % COLUMNS + 1;
    const row = Math.floor(index / COLUMNS) + 1;
    const label = language === "he"
      ? `שורה ${row}, עמודה ${column}${value ? `, ${value === RED ? "אדום" : "צהוב"}` : ", ריקה"}`
      : `Row ${row}, column ${column}${value ? `, ${value === RED ? "red" : "yellow"}` : ", empty"}`;
    cell.setAttribute("aria-label", label);
    const columnFull = !getLegalActions(state).includes(Number(cell.dataset.column));
    cell.disabled = Boolean(state.outcome) || columnFull || (mode === "computer" && state.turn === YELLOW);
  });
  document.querySelector("#status").textContent = statusText();
  document.querySelector("#difficulty").disabled = mode !== "computer";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelector("#language-select").value = language;
  document.querySelector("#theme-select").value = settings.theme || "system";
  safeWrite(getGameKey("002"), { board: state.board, turn: state.turn, mode, difficulty });
}

function cancelAi() {
  if (aiTimer) clearTimeout(aiTimer);
  aiTimer = null;
}

function scheduleAi() {
  cancelAi();
  if (mode !== "computer" || state.turn !== YELLOW || state.outcome) return;
  aiTimer = setTimeout(() => {
    aiTimer = null;
    const move = chooseComputerMove(state, difficulty);
    if (move !== null) {
      state = applyAction(state, move);
      render();
    }
  }, 320);
}

function playColumn(column) {
  if (!getLegalActions(state).includes(column)) return;
  if (mode === "computer" && state.turn !== RED) return;
  state = applyAction(state, column);
  render();
  scheduleAi();
}

function restart() {
  cancelAi();
  state = createInitialState();
  render();
}

document.querySelector("#restart").addEventListener("click", restart);
document.querySelector("#mode").addEventListener("change", (event) => {
  mode = event.target.value;
  restart();
});
document.querySelector("#difficulty").addEventListener("change", (event) => {
  difficulty = event.target.value;
  render();
});
document.querySelector("#language-select").addEventListener("change", (event) => {
  language = event.target.value;
  settings.language = language;
  safeWrite(SETTINGS_KEY, settings);
  document.documentElement.lang = language;
  document.documentElement.dir = language === "he" ? "rtl" : "ltr";
  render();
});
document.querySelector("#theme-select").addEventListener("change", (event) => {
  settings.theme = event.target.value;
  safeWrite(SETTINGS_KEY, settings);
  applyTheme(settings.theme);
});

document.documentElement.lang = language;
document.documentElement.dir = language === "he" ? "rtl" : "ltr";
applyTheme(settings.theme || "system");
render();
