import { createInitialState, applyAction, evaluateState, getHintMove } from "./rules.js";
import { gameTranslations } from "./i18n.js";
import { safeRead, safeWrite, SETTINGS_KEY, getGameKey } from "../../shared/js/storage.js";

const settings = safeRead(SETTINGS_KEY, {});
let language = settings.language === "he" ? "he" : "en";
let state = createInitialState();
let history = [];
let feedback = "";

function t(key) { return gameTranslations[language][key]; }

function applyTheme(theme) {
  const resolved = theme === "system"
    ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : theme;
  document.documentElement.dataset.theme = resolved;
}

function pieceLabel(piece) {
  const labels = {
    en: { farmer: "Farmer", wolf: "Wolf", sheep: "Sheep", carrot: "Carrot" },
    he: { farmer: "איכר", wolf: "זאב", sheep: "כבש", carrot: "גזר" }
  };
  return labels[language][piece];
}

function render() {
  document.querySelectorAll("[data-i18n]").forEach((node) => node.textContent = t(node.dataset.i18n));
  document.querySelector("#language-select").value = language;
  document.querySelector("#theme-select").value = settings.theme || "system";
  for (const side of ["left", "right"]) {
    const container = document.querySelector(`#${side}-bank`);
    container.replaceChildren();
    for (const piece of ["farmer", "wolf", "sheep", "carrot"]) {
      if (state[piece] === side) {
        const element = document.createElement("span");
        element.className = "piece";
        element.dataset.piece = piece;
        element.textContent = pieceLabel(piece);
        container.append(element);
      }
    }
  }
  const boat = document.querySelector("#boat");
  boat.className = `boat ${state.boatSide}`;
  const status = document.querySelector("#status");
  if (state.outcome) {
    status.textContent = t("solved");
  } else if (feedback) {
    status.textContent = feedback;
  } else {
    status.textContent = `${t("status")}: ${t(state.boatSide)}`;
  }
  document.querySelector("#undo").disabled = history.length === 0;
  safeWrite(getGameKey("004"), state);
}

function reset() {
  state = createInitialState();
  history = [];
  feedback = "";
  document.querySelector("#cargo").value = "";
  render();
}

document.querySelector("#cross").addEventListener("click", () => {
  const cargoValue = document.querySelector("#cargo").value;
  const cargo = cargoValue || null;
  try {
    history.push(state);
    state = applyAction(state, cargo);
    feedback = "";
  } catch (error) {
    history.pop();
    feedback = error.message.includes("dangerous")
      ? t("unsafe")
      : t("wrongSide");
  }
  render();
});
document.querySelector("#undo").addEventListener("click", () => {
  if (!history.length) return;
  state = history.pop();
  feedback = "";
  render();
});
document.querySelector("#hint").addEventListener("click", () => {
  const cargo = getHintMove(state);
  if (cargo === null) return;
  document.querySelector("#cargo").value = cargo || "";
  feedback = cargo ? `${t("hintText")} ${t(cargo)}` : t("hintNone");
  render();
});
document.querySelector("#restart").addEventListener("click", reset);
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
