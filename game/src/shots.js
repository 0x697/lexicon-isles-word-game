// Screenshot scenes behind ?shot=cover|play|ladder|win. Each one plays the real
// game forward from a fresh state — the cover renders the hub from a demo
// save, the others click the app's own tiles and buttons — so every frame is
// what a short session really looks like, and the same URL always gives the
// same frame.
import { islandLadder, islandWord } from "./data.js";
import { demoState } from "./state.js";
import { refreshTopbar, renderHub } from "./render.js";

function clickTileWith(letter) {
  const tiles = [...document.querySelectorAll(".tile")];
  const tile = tiles.find((t) => t.textContent === letter && !t.classList.contains("used"));
  if (tile) tile.click();
}

function clickButton(text) {
  const btn = [...document.querySelectorAll("button")].find((b) => b.textContent.includes(text));
  if (btn) btn.click();
}

/** Stage the named scene. The play/ladder/win scenes settle within ~2 seconds. */
export function stageShot(name, screen, state, nav) {
  if (name === "cover") {
    const demo = demoState();
    refreshTopbar(demo);
    renderHub(screen, demo,
      (island, daily) => nav.showTrial(island, daily),
      () => {},
      () => {});
    return;
  }
  if (name === "play") {
    // Island 1, Anagram Reef: place all four letters with two swapped, then
    // check — the frame shows the tiles, the placed word and the feedback
    // that two letters sit in the right spot, with tries left.
    nav.showTrial(1, false);
    const target = islandWord(1)[0];
    const order = [target[0], target[3], target[2], target[1], ...target.slice(4).split("")];
    window.setTimeout(() => {
      order.forEach((letter) => clickTileWith(letter));
      window.setTimeout(() => clickButton("Check word"), 200);
    }, 300);
    return;
  }
  if (name === "ladder") {
    // Island 2, Ladder Climb: fill the first rung correctly and check, so the
    // frame shows a green rung, the goal word and the remaining rungs.
    nav.showTrial(2, false);
    const chain = islandLadder(2);
    window.setTimeout(() => {
      const input = document.querySelector(".ladder-input");
      if (input) {
        input.value = chain[1];
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }
      window.setTimeout(() => clickButton("Check the ladder"), 200);
    }, 300);
    return;
  }
  if (name === "win") {
    // Island 1, played perfectly: every tile in place, then check — the
    // result card with three stars is the frame.
    nav.showTrial(1, false);
    const target = islandWord(1)[0];
    window.setTimeout(() => {
      target.split("").forEach((letter) => clickTileWith(letter));
      window.setTimeout(() => clickButton("Check word"), 200);
    }, 300);
    return;
  }
  if (name === "clue") {
    // Island 3, Clue Cove: build the answer from the letter bank and check.
    nav.showTrial(3, false);
    const target = islandWord(3)[0];
    window.setTimeout(() => {
      target.split("").forEach((letter) => clickTileWith(letter));
      window.setTimeout(() => clickButton("Check word"), 200);
    }, 300);
    return;
  }
  if (name === "wordfall") {
    // Island 4, Wordfall: let the letters rain for a few seconds — the frame
    // shows the falling letters, the progress line and the lives.
    nav.showTrial(4, false);
    return;
  }
  if (name === "rhyme") {
    // Island 5, Rhyme Rush: the first round, four options under the prompt.
    nav.showTrial(5, false);
    return;
  }
  if (name === "cipher") {
    // Island 6, Cipher Bay: the shifted word and the decode box.
    nav.showTrial(6, false);
    return;
  }
  nav.showHub();
}
