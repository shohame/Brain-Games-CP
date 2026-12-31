import { createInitialState, getLegalActions, applyAction, chooseComputerMove } from "./rules.js";
import { gameTranslations } from "./i18n.js";
import { safeRead, safeWrite, SETTINGS_KEY, getGameKey } from "../../shared/js/storage.js";

const settings = safeRead(SETTINGS_KEY, {});
let language = settings.language === "he" ? "he" : "en";
let mode = "computer";
let difficulty = "medium";
let state = createInitialState();
let selected = null;
let aiTimer = null;

function t(key) { return gameTranslations[language][key]; }
function applyTheme(theme) {
  const resolved = theme === "system"
    ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : theme;
  document.documentElement.dataset.theme = resolved;
}

function statusText() {
  if (state.outcome === "win") return t(state.winner === "b" ? "winBlack" : "winRed");
  if (state.outcome === "draw") return t("draw");
  return t(state.turn === "b" ? "turnBlack" : "turnRed");
}

const boardElement = document.querySelector(".board");
for (let index = 0; index < 64; index += 1) {
  const square = document.createElement("button");
  square.className = "square";
  square.type = "button";
  square.dataset.index = String(index);
  square.setAttribute("role", "gridcell");
  boardElement.append(square);
}

function render() {
  document.querySelectorAll("[data-i18n]").forEach((node) => node.textContent = t(node.dataset.i18n));
  document.querySelector("#language-select").value = language;
  document.querySelector("#theme-select").value = settings.theme || "system";
  document.querySelector("#difficulty").disabled = mode !== "computer";
  const legal = getLegalActions(state);
  document.querySelectorAll(".square").forEach((square, index) => {
    const row = Math.floor(index / 8);
    const column = index % 8;
    square.className = `square ${(row + column) % 2 ? "dark" : "light"}${selected === index ? " selected" : ""}`;
    square.replaceChildren();
    const piece = state.board[index];
    if (piece) {
      const pieceElement = document.createElement("span");
      pieceElement.className = `piece ${piece.toLowerCase()}`;
      pieceElement.textContent = piece === "B" || piece === "R" ? "K" : "";
      square.append(pieceElement);
    }
    const isLegalDestination = selected !== null && legal.some((action) => action.from === selected && action.to === index);
    square.classList.toggle("legal", isLegalDestination);
  });
  document.querySelector("#status").textContent = statusText();
  safeWrite(getGameKey("005"), state);
}

function cancelAi() {
  if (aiTimer) clearTimeout(aiTimer);
  aiTimer = null;
}
function scheduleAi() {
  cancelAi();
  if (mode !== "computer" || state.turn !== "b" || state.outcome) return;
  aiTimer = setTimeout(() => {
    aiTimer = null;
    const action = chooseComputerMove(state, difficulty);
    if (action) {
      state = applyAction(state, action);
      selected = null;
      render();
    }
  }, 320);
}
function restart() {
  cancelAi();
  state = createInitialState();
  selected = null;
  render();
  scheduleAi();
}

document.querySelectorAll(".square").forEach((square) => {
  square.addEventListener("click", () => {
    const index = Number(square.dataset.index);
    if (state.outcome) return;
    if (mode === "computer" && state.turn !== "r") return;
    if (selected === null) {
      const piece = state.board[index];
      if (piece?.toLowerCase() === state.turn) selected = index;
      render();
      return;
    }
    const action = getLegalActions(state).find((candidate) => candidate.from === selected && candidate.to === index);
    if (action) {
      state = applyAction(state, action);
      selected = null;
      render();
      scheduleAi();
    } else if (state.board[index]?.toLowerCase() === state.turn) {
      selected = index;
      render();
    }
  });
});

document.querySelector("#restart").addEventListener("click", restart);
document.querySelector("#mode").addEventListener("change", (event) => { mode = event.target.value; restart(); });
document.querySelector("#difficulty").addEventListener("change", (event) => { difficulty = event.target.value; });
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
