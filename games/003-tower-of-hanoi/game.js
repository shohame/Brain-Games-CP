import { createInitialState, getMinimumMoves, applyAction, evaluateState, getHintMove } from "./rules.js";
import { gameTranslations } from "./i18n.js";
import { safeRead, safeWrite, SETTINGS_KEY, getGameKey } from "../../shared/js/storage.js";

const settings = safeRead(SETTINGS_KEY, {});
let language = settings.language === "he" ? "he" : "en";
let diskCount = 3;
let state = createInitialState(diskCount);
let selectedPeg = null;
let hintDestination = null;
let feedback = "";
let history = [];

function t(key) {
  return gameTranslations[language][key];
}

function applyTheme(theme) {
  const resolved = theme === "system"
    ? (matchMedia("(prefers-color-scheme: dark").matches ? "dark" : "light")
    : theme;
  document.documentElement.dataset.theme = resolved;
}

function render() {
  document.querySelectorAll("[data-i18n]").forEach((node) => node.textContent = t(node.dataset.i18n));
  document.querySelector("#language-select").value = language;
  document.querySelector("#theme-select").value = settings.theme || "system";
  document.querySelector("#disk-count").value = String(diskCount);
  document.querySelectorAll(".peg").forEach((pegElement, pegIndex) => {
    const stack = pegElement.querySelector(".disk-stack");
    stack.replaceChildren();
    pegElement.classList.toggle("selected", selectedPeg === pegIndex);
    pegElement.classList.toggle("hint-source", hintDestination !== null && selectedPeg === pegIndex);
    const disks = state.pegs[pegIndex];
    disks.forEach((disk) => {
      const diskElement = document.createElement("span");
      diskElement.className = "disk";
      diskElement.style.width = `${28 + ((disk - 1) / Math.max(1, diskCount - 1)) * 58}%`;
      diskElement.style.setProperty("--disk-color", ["#d84a42", "#e58a38", "#f2c94c", "#72ad73", "#50a8b9", "#3157d5", "#7c4dbe", "#a84c79"][disk - 1]);
      diskElement.setAttribute("aria-hidden", "true");
      stack.append(diskElement);
    });
  });
  const status = document.querySelector("#status");
  if (state.outcome) {
    status.textContent = `${t("solved")} ${state.moves} ${t("turnStatus")} (${t("minimum")} ${getMinimumMoves(diskCount)})`;
  } else if (feedback) {
    status.textContent = feedback;
  } else {
    status.textContent = `${t("turnStatus")}: ${state.moves} / ${getMinimumMoves(diskCount)}`;
  }
  document.querySelector("#undo").disabled = history.length === 0 || state.outcome;
  safeWrite(getGameKey("003"), { diskCount, state, selectedPeg });
}

function reset(count = diskCount) {
  diskCount = count;
  state = createInitialState(diskCount);
  selectedPeg = null;
  hintDestination = null;
  feedback = "";
  history = [];
  render();
}

document.querySelectorAll(".peg").forEach((pegElement) => {
  pegElement.addEventListener("click", () => {
    const peg = Number(pegElement.dataset.peg);
    feedback = "";
    if (state.outcome) return;
    if (selectedPeg === null) {
      if (!state.pegs[peg].length) {
        feedback = t("emptyPeg");
      } else {
        selectedPeg = peg;
      }
    } else if (selectedPeg === peg) {
      selectedPeg = null;
      hintDestination = null;
    } else {
      try {
        history.push(state);
        state = applyAction(state, selectedPeg, peg);
        selectedPeg = null;
        hintDestination = null;
        if (evaluateState(state).outcome) feedback = t("solved");
      } catch (error) {
        history.pop();
        feedback = t("illegalMove");
      }
    }
    render();
  });
});

document.querySelector("#restart").addEventListener("click", () => reset());
document.querySelector("#undo").addEventListener("click", () => {
  if (!history.length) return;
  state = history.pop();
  selectedPeg = null;
  hintDestination = null;
  feedback = "";
  render();
});
document.querySelector("#hint").addEventListener("click", () => {
  const move = getHintMove(state);
  if (!move) return;
  selectedPeg = move.from;
  hintDestination = move.to;
  feedback = `${t("hintMove")} ${move.from + 1} ${t("to")} ${move.to + 1}`;
  render();
});
document.querySelector("#disk-count").addEventListener("change", (event) => reset(Number(event.target.value)));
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
