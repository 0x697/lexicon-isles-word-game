// Lexicon Isles progress: stars, gems, streaks, stats and achievements.
// Saved in localStorage so a player's map survives a reload; a fresh
// browser starts at island 1 with an empty wallet.
import { ACHIEVEMENTS, ISLAND_COUNT, REGIONS, dailyIsland } from "./data.js";

const KEY = "lexicon-isles-v1";

export function blankState() {
  return {
    stars: {}, // island number -> 0..3
    gems: 0,
    streak: 0,
    bestStreak: 0,
    solved: 0,
    correct: 0,
    attempts: 0,
    achievements: {},
    dailyDone: "", // ISO date of the last daily win
    played: {}, // island number -> times played
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return blankState();
    const parsed = JSON.parse(raw);
    return { ...blankState(), ...parsed };
  } catch {
    return blankState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode or full storage: the game still plays, it just forgets.
  }
}

export function totalStars(state) {
  return Object.values(state.stars).reduce((sum, n) => sum + n, 0);
}

export function completedCount(state) {
  return Object.keys(state.stars).length;
}

export function accuracy(state) {
  if (state.attempts === 0) return 100;
  return Math.round((100 * state.correct) / state.attempts);
}

/** Island n is open when the one before it is solved, or its region's star gate is met. */
export function isUnlocked(state, n) {
  if (n === 1) return true;
  if (state.stars[n - 1]) return true;
  const region = REGIONS[Math.floor((n - 1) / 6)];
  return totalStars(state) >= region.need + 9;
}

export function regionUnlocked(state, regionIndex) {
  return totalStars(state) >= REGIONS[regionIndex].need;
}

/** Record a finished island: stars, gems, streaks, stats, achievements. */
export function recordSolve(state, island, stars, mistakes, seconds, daily) {
  const best = state.stars[island] ?? 0;
  state.stars[island] = Math.max(best, stars);
  const gems = (stars === 3 ? 10 : stars === 2 ? 6 : 3) * (daily ? 2 : 1);
  state.gems += gems;
  state.solved += 1;
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  if (daily) state.dailyDone = new Date().toISOString().slice(0, 10);
  checkAchievements(state, island, mistakes);
  saveState(state);
  return gems;
}

export function recordFail(state) {
  state.streak = 0;
  saveState(state);
}

/** Every achievement is checked here, in one place, after each solve. */
export function checkAchievements(state, island, mistakes) {
  const give = (id) => { state.achievements[id] = true; };
  if (state.solved >= 1) give("first-word");
  if (state.bestStreak >= 5) give("five-streak");
  if (completedCount(state) >= 10) give("ten-islands");
  if (completedCount(state) >= 12) give("half-map");
  if (completedCount(state) >= ISLAND_COUNT) give("word-master");
  if (mistakes === 0) give("no-mistake");
  if (Object.values(state.stars).filter((s) => s === 3).length >= 3) give("perfect-three");
  if (state.gems >= 50) give("gem-hoard");
  if (state.dailyDone) give("daily-hero");
  const anagramDone = [1, 7, 13, 19].every((n) => state.stars[n]);
  if (anagramDone) give("all-anagram");
  if (regionUnlocked(state, 1)) give("region-two");
  if (regionUnlocked(state, 3)) give("region-four");
}

export function achievementList(state) {
  return ACHIEVEMENTS.map(([id, name, text, icon]) => ({
    id, name, text, icon, unlocked: Boolean(state.achievements[id]),
  }));
}

/** A demo state for the cover screenshot: a map already half sailed. */
export function demoState() {
  const state = blankState();
  state.stars = { 1: 3, 2: 3, 3: 2, 4: 3, 5: 2, 6: 3, 7: 2, 8: 1 };
  state.gems = 42;
  state.streak = 5;
  state.bestStreak = 7;
  state.solved = 14;
  state.correct = 41;
  state.attempts = 48;
  state.achievements = { "first-word": true, "five-streak": true, "perfect-three": true };
  return state;
}

export function isDailyDone(state) {
  return state.dailyDone === new Date().toISOString().slice(0, 10);
}

export function todayDailyIsland() {
  return dailyIsland(new Date());
}
