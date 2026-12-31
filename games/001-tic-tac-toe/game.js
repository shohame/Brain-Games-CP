import { X, createInitialState, getLegalActions, applyAction, chooseComputerMove } from "./rules.js";
import { gameTranslations } from "./i18n.js";
import { safeRead, safeWrite, SETTINGS_KEY, getGameKey } from "../../shared/js/storage.js";

const settings = safeRead(SETTINGS_KEY, {});
let language = settings.language === "he" ? "he" : "en";
let mode = "computer";
let difficulty = "medium";
let state = createInitialState();
let aiTimer = null;

function t(key) {
  return gameTranslations[language][key];
}

function applyTheme(theme) {
  const resolved = theme === "system"
    ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : theme;
  document.documentElement.dataset.theme = resolved;
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "he" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll(".cell").forEach((cell, index) => {
    cell.setAttribute("aria-label", language === "he"
      ? `משבצת ${index + 1}${state.board[index] ? `, ${state.board[index]}` : ", ריקה"}`
      : `Square ${index + 1}${state.board[index] ? `, ${state.board[index]}` : ", empty"}`);
  });
  document.querySelector("#language-select").value = language;
  document.querySelector("#theme-select").value = settings.theme || "system";
  render();
}

function statusText() {
  if (state.outcome === "win") return t(state.winner === X ? "winX" : "winO");
  if (state.outcome === "draw") return t("draw");
  return t(state.turn === "X" ? "turnX" : "turnO");
}

function render() {
  document.querySelectorAll(".cell").forEach((cell, index) => {
    const value = state.board[index];
    cell.textContent = value || "";
    cell.dataset.symbol = value || "";
    cell.disabled = Boolean(value) || Boolean(state.outcome) || (mode === "computer" && state.turn === "O");
    const label = language === "he"
      ? `משבצת ${index + 1}${value ? `, ${value}` : ", ריקה"}`
      : `Square ${index + 1}${value ? `, ${value}` : ", empty"}`;
    cell.setAttribute("aria-label", label);
  });
  document.querySelector("#status").textContent = statusText();
  document.querySelector("#difficulty").disabled = mode !== "computer";
  safeWrite(getGameKey("001"), { board: state.board, turn: state.turn, mode, difficulty });
}

function cancelAi() {
  if (aiTimer) clearTimeout(aiTimer);
  aiTimer = null;
}

function scheduleAi() {
  cancelAi();
  if (mode !== "computer" || state.turn !== "O" || state.outcome) return;
  aiTimer = setTimeout(() => {
    aiTimer = null;
    const move = chooseComputerMove(state, difficulty);
    if (move !== null) {
      state = applyAction(state, move);
      render();
    }
  }, 320);
}

function restart() {
  cancelAi();
  state = createInitialState();
  render();
}

document.querySelectorAll(".cell").forEach((cell) => {
  cell.addEventListener("click", () => {
    const index = Number(cell.dataset.index);
    if (!getLegalActions(state).includes(index)) return;
    if (mode === "computer" && state.turn !== "X") return;
    state = applyAction(state, index);
    render();
    scheduleAi();
  });
});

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
  applyLanguage();
});
document.querySelector("#theme-select").addEventListener("change", (event) => {
  settings.theme = event.target.value;
  safeWrite(SETTINGS_KEY, settings);
  applyTheme(settings.theme);
});

applyTheme(settings.theme || "system");
applyLanguage();
