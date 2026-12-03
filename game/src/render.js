// Lexicon Isles screens: the island map, the result card, how-to-play and stats.
// The hub is the game's front door: it must read at a glance in a screenshot,
// so every number the game counts lives on it.
import {
  ACHIEVEMENTS, CATEGORIES, ISLAND_COUNT, REGIONS, WORDS,
  islandRegion, islandTrial, islandWord,
} from "./data.js";
import {
  accuracy, achievementList, completedCount, isDailyDone, isUnlocked,
  regionUnlocked, todayDailyIsland, totalStars,
} from "./state.js";

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function refreshTopbar(state) {
  document.getElementById("stat-stars").textContent = String(totalStars(state));
  document.getElementById("stat-gems").textContent = String(state.gems);
  document.getElementById("stat-streak").textContent = String(state.streak);
  document.getElementById("foot-words").textContent =
    `${WORDS.length} words · ${CATEGORIES.length} categories · ${ACHIEVEMENTS.length} achievements`;
}

export function toast(message) {
  const node = document.getElementById("toast");
  node.textContent = message;
  node.classList.add("show");
  window.setTimeout(() => node.classList.remove("show"), 2600);
}

/** The island map: four regions, 24 islands, daily challenge, stats strip. */
export function renderHub(screen, state, onPlay, onHowto, onStats) {
  screen.innerHTML = "";
  const daily = todayDailyIsland();
  const dailyDone = isDailyDone(state);

  const banner = el("div", "daily");
  const bannerText = el("div");
  bannerText.appendChild(el("b", "", `📅 Daily Challenge — Island ${daily} pays double gems`));
  bannerText.appendChild(el("span", "", dailyDone ? " Done today — come back tomorrow for a new island." : " One island, picked by the date. Beat it today for 2× gems."));
  banner.appendChild(bannerText);
  const dailyBtn = el("button", "btn small", dailyDone ? "Done ✓" : "Play daily →");
  dailyBtn.disabled = dailyDone;
  dailyBtn.addEventListener("click", () => onPlay(daily, true));
  banner.appendChild(dailyBtn);
  screen.appendChild(banner);

  const map = el("div", "map");
  REGIONS.forEach((region, regionIndex) => {
    const open = regionUnlocked(state, regionIndex);
    const box = el("div", "region" + (open ? "" : " locked"));
    box.appendChild(el("h3", "", `${regionIndex + 1}. ${region.name}`));
    box.appendChild(el("div", "region-sub", open ? region.sub : `🔒 Unlocks at ${region.need} ⭐ — you have ${totalStars(state)}`));
    const grid = el("div", "islands");
    for (let n = regionIndex * 6 + 1; n <= regionIndex * 6 + 6; n += 1) {
      const trial = islandTrial(n);
      const word = islandWord(n);
      const unlocked = isUnlocked(state, n);
      const stars = state.stars[n] ?? 0;
      const btn = el("button", "isle" + (stars > 0 ? " done" : ""));
      btn.disabled = !unlocked;
      btn.appendChild(el("div", "isle-no", `ISLAND ${n}`));
      btn.appendChild(el("div", "isle-name", `${trial.icon} ${trial.name}`));
      btn.appendChild(el("div", "isle-trial", `${word[0].length} letters · ${word[2]}`));
      btn.appendChild(el("div", "isle-stars", "★".repeat(stars) + "☆".repeat(3 - stars)));
      if (!unlocked) btn.appendChild(el("span", "lock", "🔒"));
      btn.addEventListener("click", () => onPlay(n, false));
      grid.appendChild(btn);
    }
    box.appendChild(grid);
    map.appendChild(box);
  });
  screen.appendChild(map);

  const stats = el("div", "hub-stats");
  const cards = [
    [String(completedCount(state)), `islands solved of ${ISLAND_COUNT}`],
    [`${accuracy(state)}%`, "answer accuracy"],
    [String(state.bestStreak), "best win streak"],
    [String(state.solved), "words found in all"],
  ];
  cards.forEach(([n, label]) => {
    const card = el("div", "stat-card");
    card.appendChild(el("div", "n", n));
    card.appendChild(el("div", "l", label));
    stats.appendChild(card);
  });
  screen.appendChild(stats);

  const row = el("div", "row");
  row.style.marginTop = "12px";
  const howto = el("button", "btn ghost", "📖 How to play");
  howto.addEventListener("click", onHowto);
  const statsBtn = el("button", "btn ghost", "🏆 Achievements & stats");
  statsBtn.addEventListener("click", onStats);
  row.append(howto, statsBtn);
  screen.appendChild(row);
}

/** The result card after a trial: stars, gems, streak, what is next. */
export function renderResult(screen, state, outcome, onNext, onHub) {
  screen.innerHTML = "";
  const panel = el("div", "panel result");
  const title = outcome.won
    ? el("h1", "", outcome.stars === 3 ? "🏝️ Flawless landing!" : "🏝️ Island claimed!")
    : el("h1", "", "🌊 The tide wins this one");
  panel.appendChild(title);
  if (outcome.won) {
    const stars = el("div", "big-stars");
    for (let i = 0; i < 3; i += 1) {
      const star = el("span", i < outcome.stars ? "" : "off", "★");
      stars.appendChild(star);
    }
    panel.appendChild(stars);
    panel.appendChild(el("p", "lede", `Island ${outcome.island} — ${outcome.trial.name}: ${outcome.stars} star${outcome.stars === 1 ? "" : "s"} in ${outcome.seconds}s with ${outcome.mistakes} mistake${outcome.mistakes === 1 ? "" : "s"}. +${outcome.gems} 💎${outcome.daily ? " (daily double!)" : ""}`));
  } else {
    panel.appendChild(el("p", "lede", `Island ${outcome.island} — ${outcome.trial.name}: no stars this time, and the win streak resets. The word is still there when you are ready.`));
  }
  panel.appendChild(el("p", "lede", `You hold ${totalStars(state)} ⭐ of 72, ${state.gems} 💎, a ${state.streak}-island streak (best ${state.bestStreak}), ${accuracy(state)}% accuracy across ${state.solved} solved islands.`));
  const row = el("div", "row");
  row.style.justifyContent = "center";
  if (outcome.won && outcome.island < ISLAND_COUNT) {
    const next = el("button", "btn", `Sail to Island ${outcome.island + 1} →`);
    next.addEventListener("click", () => onNext(outcome.island + 1));
    row.appendChild(next);
  }
  const hub = el("button", "btn ghost", "⚓ Back to map");
  hub.addEventListener("click", onHub);
  row.appendChild(hub);
  panel.appendChild(row);
  screen.appendChild(panel);
}

/** How to play: the rules, the controls and what makes the wordplay unusual. */
export function renderHowto(screen, onBack) {
  screen.innerHTML = "";
  const panel = el("div", "panel");
  panel.appendChild(el("h1", "", "📖 How to play Lexicon Isles"));
  panel.appendChild(el("p", "lede", "Sail a map of 24 islands. Each island is one word trial: solve it to claim the island, earn stars and gems, and unlock the next shore. The twist is the tide: letters arrive, fall and shift — you never just stare at a blank grid. Finish the map to become Word Master."));
  const grid = el("div", "howto-grid");
  const cards = [
    ["🧩 Anagram Reef", "Unscramble the letters into the hidden word. A wrong guess tells you how many letters sit in the right spot. 3 tries."],
    ["🪜 Ladder Climb", "Climb from one word to another, changing exactly one letter at each rung. Every rung must be a real word in the 192-word bank."],
    ["🔍 Clue Cove", "Read the clue and build the answer from the letter bank — three extra letters are there to mislead you."],
    ["🌧️ Wordfall", "Letters rain down the screen. Catch them in the order of the target word. A wrong catch costs one of 3 lives."],
    ["🎵 Rhyme Rush", "Five rounds, ten seconds each: pick the word that rhymes with the prompt. Three right answers claims the island."],
    ["🔐 Cipher Bay", "Every letter was shifted forward by the same secret number. Decode the word — the clue tells you what it means."],
  ];
  cards.forEach(([name, text]) => {
    const card = el("div", "howto-card");
    card.appendChild(el("b", "", name));
    card.appendChild(el("p", "", text));
    grid.appendChild(card);
  });
  panel.appendChild(grid);
  panel.appendChild(el("h3", "", "Controls"));
  panel.appendChild(el("p", "lede", "Mouse: click tiles, letters and buttons. Keyboard: type answers in the Ladder, Cipher and Rhyme trials, Enter to check. Hints cost 2 💎 and reveal one letter or the cipher shift. Stars: 3 for a flawless, fast solve, 2 for one mistake, 1 for a finish. The daily challenge pays double gems."));
  const back = el("button", "btn", "⚓ Back to map");
  back.addEventListener("click", onBack);
  panel.appendChild(back);
  screen.appendChild(panel);
}

/** Stats and achievements: every number the game counts, and the 12 badges. */
export function renderStats(screen, state, onBack) {
  screen.innerHTML = "";
  const panel = el("div", "panel");
  panel.appendChild(el("h1", "", "🏆 Achievements & stats"));
  panel.appendChild(el("p", "lede", `${completedCount(state)} of ${ISLAND_COUNT} islands solved · ${totalStars(state)} of 72 stars · ${state.gems} gems · best streak ${state.bestStreak} · ${accuracy(state)}% accuracy · ${state.solved} words found.`));
  const grid = el("div", "ach-grid");
  achievementList(state).forEach((ach) => {
    const card = el("div", "ach" + (ach.unlocked ? " unlocked" : ""));
    card.appendChild(el("div", "a-ico", ach.unlocked ? ach.icon : "🔒"));
    card.appendChild(el("b", "", ach.name));
    card.appendChild(el("span", "", ach.unlocked ? ach.text : "Locked — " + ach.text.toLowerCase()));
    grid.appendChild(card);
  });
  panel.appendChild(grid);
  const back = el("button", "btn", "⚓ Back to map");
  back.style.marginTop = "14px";
  back.addEventListener("click", onBack);
  panel.appendChild(back);
  screen.appendChild(panel);
}
