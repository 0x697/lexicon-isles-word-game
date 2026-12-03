// Lexicon Isles boot: routing between map, trial, result, how-to and stats,
// the trial lifecycle, and the ?shot= staging hook screenshots use.
// No network, no build step: open game/index.html from any static server.
import { islandTrial, islandWord } from "./data.js";
import { loadState, recordFail, recordSolve, saveState } from "./state.js";
import { refreshTopbar, renderHowto, renderHub, renderResult, renderStats, toast } from "./render.js";
import { startTrial } from "./trials.js";
import { stageShot } from "./shots.js";

const screen = document.getElementById("screen");
const state = loadState();
let cleanupTrial = null;

function stopTrial() {
  if (cleanupTrial) {
    cleanupTrial();
    cleanupTrial = null;
  }
}

function showHub() {
  stopTrial();
  refreshTopbar(state);
  renderHub(screen, state,
    (island, daily) => showTrial(island, daily),
    () => { refreshTopbar(state); renderHowto(screen, showHub); },
    () => { refreshTopbar(state); renderStats(screen, state, showHub); });
}

function showTrial(island, daily) {
  stopTrial();
  state.played[island] = (state.played[island] ?? 0) + 1;
  saveState(state);
  const trial = islandTrial(island);
  const word = islandWord(island);
  refreshTopbar(state);
  const ctx = {
    spendGems(n) {
      if (state.gems < n) return false;
      state.gems -= n;
      saveState(state);
      refreshTopbar(state);
      return true;
    },
    hooks: {
      guess(ok) {
        state.attempts += 1;
        if (ok) state.correct += 1;
        saveState(state);
      },
      solved(stars, mistakes, seconds) {
        const gems = recordSolve(state, island, stars, mistakes, seconds, daily);
        refreshTopbar(state);
        renderResult(screen, state,
          { won: true, island, trial, stars, mistakes, seconds, gems, daily },
          (next) => showTrial(next, false), showHub);
        toast(stars === 3 ? "⭐⭐⭐ Flawless! Island claimed." : "Island claimed!");
      },
      failed() {
        recordFail(state);
        refreshTopbar(state);
        renderResult(screen, state,
          { won: false, island, trial },
          null, showHub);
        toast("The tide wins this one — try again.");
      },
    },
  };
  cleanupTrial = startTrial(screen, island, trial, word, ctx);
}

window.addEventListener("isle:quit", showHub);

// Enter checks the focused trial's submit button, like a click.
window.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  const active = document.activeElement;
  if (active && (active.tagName === "INPUT" || active.tagName === "BUTTON")) return;
  const submit = screen.querySelector(".btn.teal");
  if (submit) submit.click();
});

// ?shot=cover|play|ladder|win stages a fixed frame for screenshots, then
// the game runs normally from that state.
const params = new URLSearchParams(window.location.search);
const shot = params.get("shot");
if (shot) {
  stageShot(shot, screen, state, { showHub, showTrial, refreshTopbar });
} else {
  showHub();
}
