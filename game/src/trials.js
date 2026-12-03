// Lexicon Isles trials: the six word games, one engine each.
// Every trial renders into the screen element it is given and reports back
// through hooks: solved(stars, mistakes, seconds), failed(), guess(ok).
// A trial never touches the network and never leaves this page.
import { LADDER_WORDS, WORDS, RHYME_GROUPS, islandLadder } from "./data.js";

export const WORD_SET = new Set([...WORDS.map((w) => w[0]), ...LADDER_WORDS]);

/** Small deterministic RNG so a seed always shuffles the same way. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(list, seed) {
  const rng = mulberry32(seed);
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

function starsFor(mistakes, seconds, par) {
  if (mistakes === 0 && seconds <= par) return 3;
  if (mistakes <= 1) return 2;
  return 1;
}

/** Shared trial shell: title, timer, feedback line, quit button. */
function shell(screen, island, trial, word, secondsLeft) {
  screen.innerHTML = "";
  const panel = el("div", "panel");
  const head = el("div", "trial-head");
  const left = el("div");
  left.appendChild(el("h1", "trial-title", `${trial.icon} Island ${island} — ${trial.name}`));
  const sub = el("div", "trial-sub", `${trial.blurb}  ·  Category: ${word[2]}`);
  left.appendChild(sub);
  head.appendChild(left);
  const timer = el("div", "timer", "0:00");
  head.appendChild(timer);
  panel.appendChild(head);
  const body = el("div", "trial-body");
  panel.appendChild(body);
  const feedback = el("div", "feedback hint", "Good luck, sailor — your first guess is free.");
  panel.appendChild(feedback);
  const foot = el("div", "row");
  const quit = el("button", "btn ghost small", "⚓ Back to map");
  quit.addEventListener("click", () => window.dispatchEvent(new CustomEvent("isle:quit")));
  foot.appendChild(quit);
  panel.appendChild(foot);
  screen.appendChild(panel);
  return { panel, body, feedback, timer };
}

function startTimer(timerEl, totalSeconds, onTick, onEnd) {
  const started = Date.now();
  const tick = () => {
    const used = Math.floor((Date.now() - started) / 1000);
    const left = Math.max(0, totalSeconds - used);
    timerEl.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
    timerEl.classList.toggle("low", left <= 10);
    onTick(used, left);
    if (left <= 0) onEnd(used);
  };
  tick();
  return window.setInterval(tick, 250);
}

function stopTimer(id) {
  if (id) window.clearInterval(id);
}

/* ---------------- Anagram Reef ---------------- */
function trialAnagram(screen, island, trial, word, ctx) {
  const target = word[0];
  const { body, feedback, timer } = shell(screen, island, trial, word);
  const letters = shuffle(target.split(""), island * 13 + 5);
  const placed = Array(target.length).fill(null);
  let tries = 3;
  let mistakes = 0;
  let hints = 0;
  let done = false;
  const started = Date.now();

  body.appendChild(el("div", "clue-box", `Unscramble these ${target.length} letters. Hint: ${word[1]}`));
  const slots = el("div", "slots");
  const slotNodes = placed.map((_, i) => {
    const slot = el("div", "slot");
    slot.addEventListener("click", () => {
      if (done || placed[i] === null) return;
      const letter = placed[i];
      placed[i] = null;
      slot.textContent = "";
      slot.classList.remove("filled");
      const tile = tileNodes.find((t) => t.dataset.letter === letter && t.classList.contains("used"));
      if (tile) tile.classList.remove("used");
    });
    slots.appendChild(slot);
    return slot;
  });
  body.appendChild(slots);
  const tiles = el("div", "tiles");
  const tileNodes = letters.map((letter) => {
    const tile = el("button", "tile", letter);
    tile.dataset.letter = letter;
    tile.addEventListener("click", () => {
      if (done || tile.classList.contains("used")) return;
      const free = placed.findIndex((p) => p === null);
      if (free === -1) return;
      placed[free] = letter;
      slotNodes[free].textContent = letter;
      slotNodes[free].classList.add("filled");
      tile.classList.add("used");
    });
    tiles.appendChild(tile);
    return tile;
  });
  body.appendChild(tiles);
  const row = el("div", "row");
  const submit = el("button", "btn teal", "Check word");
  const hintBtn = el("button", "btn ghost", "💡 Hint (−2 💎)");
  const clearBtn = el("button", "btn ghost", "Clear");
  row.append(submit, hintBtn, clearBtn);
  body.appendChild(row);

  const finish = (won) => {
    done = true;
    stopTimer(timerId);
    const seconds = Math.floor((Date.now() - started) / 1000);
    if (won) ctx.hooks.solved(starsFor(mistakes, seconds, 90), mistakes, seconds);
    else ctx.hooks.failed();
  };
  const check = () => {
    if (done || placed.includes(null)) {
      feedback.textContent = "Fill every slot first — click the letter tiles.";
      feedback.className = "feedback hint";
      return;
    }
    const guess = placed.join("");
    ctx.hooks.guess(guess === target);
    if (guess === target) {
      slotNodes.forEach((s) => s.classList.add("right"));
      feedback.textContent = `⚓ ${target} — that's the word! The island is yours.`;
      feedback.className = "feedback good";
      window.setTimeout(() => finish(true), 600);
      return;
    }
    mistakes += 1;
    tries -= 1;
    const right = placed.filter((letter, i) => letter === target[i]).length;
    slotNodes.forEach((s, i) => {
      s.classList.add(placed[i] === target[i] ? "right" : "wrong");
      window.setTimeout(() => s.classList.remove("right", "wrong"), 900);
    });
    if (tries <= 0) {
      feedback.textContent = `Out of tries — the word was ${target}. The tide takes this one.`;
      feedback.className = "feedback bad";
      window.setTimeout(() => finish(false), 900);
    } else {
      feedback.textContent = `Not quite — ${right} of ${target.length} letters sit in the right spot. ${tries} ${tries === 1 ? "try" : "tries"} left.`;
      feedback.className = "feedback bad";
    }
  };
  submit.addEventListener("click", check);
  clearBtn.addEventListener("click", () => {
    if (done) return;
    placed.fill(null);
    slotNodes.forEach((s) => { s.textContent = ""; s.classList.remove("filled"); });
    tileNodes.forEach((t) => t.classList.remove("used"));
  });
  hintBtn.addEventListener("click", () => {
    if (done || hints >= 2) return;
    if (!ctx.spendGems(2)) {
      feedback.textContent = "A hint costs 2 gems — earn more by solving islands.";
      feedback.className = "feedback hint";
      return;
    }
    hints += 1;
    const free = placed.findIndex((p, i) => p !== target[i]);
    if (free === -1) return;
    const letter = target[free];
    placed[free] = letter;
    slotNodes[free].textContent = letter;
    slotNodes[free].classList.add("filled");
    const tile = tileNodes.find((t) => t.dataset.letter === letter && !t.classList.contains("used"));
    if (tile) tile.classList.add("used");
    feedback.textContent = `Hint: position ${free + 1} is ${letter}.`;
    feedback.className = "feedback hint";
  });
  const timerId = startTimer(timer, 300, () => {}, () => finish(false));
  return () => { done = true; stopTimer(timerId); };
}

/* ---------------- Ladder Climb ---------------- */
function trialLadder(screen, island, trial, word, ctx) {
  const chain = islandLadder(island);
  const { body, feedback, timer } = shell(screen, island, trial, word);
  body.appendChild(el("div", "clue-box", `Climb from ${chain[0]} to ${chain[4]}: change exactly one letter at each rung.`));
  const inputs = [];
  let mistakes = 0;
  let done = false;
  const started = Date.now();
  chain.forEach((step, i) => {
    const row = el("div", "ladder-row");
    row.appendChild(el("span", "ladder-arrow", i === 0 ? "▼ start" : i === chain.length - 1 ? "★ goal" : `rung ${i}`));
    if (i === 0 || i === chain.length - 1) {
      row.appendChild(el("div", "ladder-word fixed", step));
    } else {
      const input = document.createElement("input");
      input.className = "ladder-input";
      input.maxLength = 4;
      input.placeholder = "????";
      input.setAttribute("aria-label", `Rung ${i}`);
      row.appendChild(input);
      inputs.push({ input, index: i });
    }
    body.appendChild(row);
  });
  const checkBtn = el("button", "btn teal", "Check the ladder");
  body.appendChild(el("div", "row", "")).appendChild(checkBtn);

  const finish = (won) => {
    done = true;
    stopTimer(timerId);
    const seconds = Math.floor((Date.now() - started) / 1000);
    if (won) ctx.hooks.solved(starsFor(mistakes, seconds, 120), mistakes, seconds);
    else ctx.hooks.failed();
  };
  const differsByOne = (a, b) => {
    if (a.length !== b.length) return false;
    return a.split("").filter((c, i) => c !== b[i]).length === 1;
  };
  checkBtn.addEventListener("click", () => {
    if (done) return;
    let prev = chain[0];
    let allGood = true;
    let firstBad = -1;
    inputs.forEach(({ input, index }) => {
      const guess = input.value.trim().toUpperCase();
      const ok = guess.length === 4 && WORD_SET.has(guess) && differsByOne(prev, guess);
      input.classList.toggle("good", ok);
      input.classList.toggle("bad", !ok);
      if (!ok) {
        allGood = false;
        if (firstBad === -1) firstBad = index;
      } else {
        prev = guess;
      }
    });
    const last = inputs[inputs.length - 1].input.value.trim().toUpperCase();
    const reachesGoal = last && differsByOne(last, chain[4]);
    if (allGood && reachesGoal) {
      ctx.hooks.guess(true);
      feedback.textContent = `🪜 ${chain.join(" → ")} — a perfect climb!`;
      feedback.className = "feedback good";
      window.setTimeout(() => finish(true), 600);
      return;
    }
    mistakes += 1;
    ctx.hooks.guess(false);
    if (mistakes >= 3) {
      feedback.textContent = `The ladder broke — the climb was ${chain.join(" → ")}. Try again from the map.`;
      feedback.className = "feedback bad";
      window.setTimeout(() => finish(false), 1200);
    } else {
      feedback.textContent = allGood
        ? `The last rung must lead to ${chain[4]} — one letter away. ${3 - mistakes} tries left.`
        : `Rung ${firstBad} is off: it must be a real word, one letter away from the rung above. ${3 - mistakes} tries left.`;
      feedback.className = "feedback bad";
    }
  });
  const timerId = startTimer(timer, 300, () => {}, () => finish(false));
  return () => { done = true; stopTimer(timerId); };
}

/* ---------------- Clue Cove ---------------- */
function trialClue(screen, island, trial, word, ctx) {
  const target = word[0];
  const { body, feedback, timer } = shell(screen, island, trial, word);
  const distractors = shuffle("AEIOU".split("").filter((c) => !target.includes(c)), island * 7 + 3).slice(0, 3);
  const letters = shuffle([...target.split(""), ...distractors], island * 11 + 2);
  const placed = Array(target.length).fill(null);
  let tries = 3;
  let mistakes = 0;
  let done = false;
  const started = Date.now();

  body.appendChild(el("div", "clue-box", `“${word[1]}” — ${target.length} letters, category ${word[2]}.`));
  const slots = el("div", "slots");
  const slotNodes = placed.map((_, i) => {
    const slot = el("div", "slot");
    slot.addEventListener("click", () => {
      if (done || placed[i] === null) return;
      const letter = placed[i];
      placed[i] = null;
      slot.textContent = "";
      slot.classList.remove("filled");
      const tile = tileNodes.find((t) => t.dataset.letter === letter && t.classList.contains("used"));
      if (tile) tile.classList.remove("used");
    });
    slots.appendChild(slot);
    return slot;
  });
  body.appendChild(slots);
  const tiles = el("div", "tiles");
  const tileNodes = letters.map((letter) => {
    const tile = el("button", "tile", letter);
    tile.dataset.letter = letter;
    tile.addEventListener("click", () => {
      if (done || tile.classList.contains("used")) return;
      const free = placed.findIndex((p) => p === null);
      if (free === -1) return;
      placed[free] = letter;
      slotNodes[free].textContent = letter;
      slotNodes[free].classList.add("filled");
      tile.classList.add("used");
    });
    tiles.appendChild(tile);
    return tile;
  });
  body.appendChild(tiles);
  const row = el("div", "row");
  const submit = el("button", "btn teal", "Check word");
  const clearBtn = el("button", "btn ghost", "Clear");
  row.append(submit, clearBtn);
  body.appendChild(row);

  const finish = (won) => {
    done = true;
    stopTimer(timerId);
    const seconds = Math.floor((Date.now() - started) / 1000);
    if (won) ctx.hooks.solved(starsFor(mistakes, seconds, 90), mistakes, seconds);
    else ctx.hooks.failed();
  };
  submit.addEventListener("click", () => {
    if (done || placed.includes(null)) {
      feedback.textContent = "Fill every slot first — the bank holds three extra letters to mislead you.";
      feedback.className = "feedback hint";
      return;
    }
    const guess = placed.join("");
    ctx.hooks.guess(guess === target);
    if (guess === target) {
      slotNodes.forEach((s) => s.classList.add("right"));
      feedback.textContent = `🔍 ${target} — the clue cracks open!`;
      feedback.className = "feedback good";
      window.setTimeout(() => finish(true), 600);
      return;
    }
    mistakes += 1;
    tries -= 1;
    const right = placed.filter((letter, i) => letter === target[i]).length;
    if (tries <= 0) {
      feedback.textContent = `Out of tries — the answer was ${target}.`;
      feedback.className = "feedback bad";
      window.setTimeout(() => finish(false), 900);
    } else {
      feedback.textContent = `Not it — ${right} letters are in the right spot. ${tries} ${tries === 1 ? "try" : "tries"} left.`;
      feedback.className = "feedback bad";
    }
  });
  clearBtn.addEventListener("click", () => {
    if (done) return;
    placed.fill(null);
    slotNodes.forEach((s) => { s.textContent = ""; s.classList.remove("filled"); });
    tileNodes.forEach((t) => t.classList.remove("used"));
  });
  const timerId = startTimer(timer, 300, () => {}, () => finish(false));
  return () => { done = true; stopTimer(timerId); };
}

/* ---------------- Wordfall ---------------- */
function trialWordfall(screen, island, trial, word, ctx) {
  const target = word[0];
  const { body, feedback, timer } = shell(screen, island, trial, word);
  let nextIndex = 0;
  let lives = 3;
  let done = false;
  const started = Date.now();
  const TOTAL = 45;

  body.appendChild(el("div", "clue-box", `Catch the letters of ${target} — in order — as they rain down. Wrong catch costs a life.`));
  const progress = el("div", "fall-progress", "_ ".repeat(target.length).trim());
  body.appendChild(progress);
  const livesEl = el("div", "lives", "❤️❤️❤️");
  body.appendChild(livesEl);
  const field = el("div", "fall-field");
  body.appendChild(field);
  const updateProgress = () => {
    progress.textContent = target.split("").map((c, i) => (i < nextIndex ? c : "_")).join(" ");
  };
  updateProgress();

  const spawnLetter = (letter, needed) => {
    const btn = el("button", "fall-letter" + (needed ? " need" : ""), letter);
    btn.style.left = `${8 + Math.random() * 82}%`;
    btn.style.top = "0px";
    field.appendChild(btn);
    let y = 0;
    const fall = window.setInterval(() => {
      y += 2.2;
      btn.style.top = `${y}px`;
      if (y > 260) {
        window.clearInterval(fall);
        btn.remove();
      }
    }, 30);
    btn.addEventListener("click", () => {
      if (done) return;
      window.clearInterval(fall);
      btn.remove();
      if (letter === target[nextIndex]) {
        nextIndex += 1;
        updateProgress();
        ctx.hooks.guess(true);
        feedback.textContent = `Caught ${letter}! ${target.length - nextIndex} to go.`;
        feedback.className = "feedback good";
        if (nextIndex >= target.length) {
          const seconds = Math.floor((Date.now() - started) / 1000);
          done = true;
          stopTimer(timerId);
          window.clearInterval(spawner);
          ctx.hooks.solved(starsFor(3 - lives, seconds, 45), 3 - lives, seconds);
        }
      } else {
        lives -= 1;
        livesEl.textContent = "❤️".repeat(lives) + "🖤".repeat(3 - lives);
        ctx.hooks.guess(false);
        if (lives <= 0) {
          feedback.textContent = `The tide took your lives — the word was ${target}.`;
          feedback.className = "feedback bad";
          done = true;
          stopTimer(timerId);
          window.clearInterval(spawner);
          window.setTimeout(() => ctx.hooks.failed(), 900);
        } else {
          feedback.textContent = `${letter} is not next — the word needs ${target[nextIndex]}. ${lives} ${lives === 1 ? "life" : "lives"} left.`;
          feedback.className = "feedback bad";
        }
      }
    });
  };
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const spawner = window.setInterval(() => {
    if (done) return;
    const needNext = Math.random() < 0.55 && nextIndex < target.length;
    const letter = needNext ? target[nextIndex] : alphabet[Math.floor(Math.random() * 26)];
    spawnLetter(letter, needNext);
  }, 900);
  const timerId = startTimer(timer, TOTAL, () => {}, () => {
    done = true;
    window.clearInterval(spawner);
    feedback.textContent = `Time! The word was ${target}.`;
    feedback.className = "feedback bad";
    window.setTimeout(() => ctx.hooks.failed(), 600);
  });
  return () => { done = true; stopTimer(timerId); window.clearInterval(spawner); };
}

/* ---------------- Rhyme Rush ---------------- */
function trialRhyme(screen, island, trial, word, ctx) {
  const { body, feedback, timer } = shell(screen, island, trial, word);
  const rounds = 5;
  let round = 0;
  let correct = 0;
  let done = false;
  const started = Date.now();
  const dots = el("div", "progress-dots");
  for (let i = 0; i < rounds; i += 1) dots.appendChild(el("span", "dot"));
  body.appendChild(dots);
  const roundBox = el("div");
  body.appendChild(roundBox);

  const nextRound = () => {
    if (done) return;
    if (round >= rounds) {
      done = true;
      stopTimer(timerId);
      const seconds = Math.floor((Date.now() - started) / 1000);
      if (correct >= 3) ctx.hooks.solved(correct === 5 ? 3 : correct === 4 ? 2 : 1, 5 - correct, seconds);
      else ctx.hooks.failed();
      return;
    }
    const group = RHYME_GROUPS[(island + round * 3) % RHYME_GROUPS.length];
    const prompt = group[(island + round) % group.length];
    const answer = group[(island + round + 1) % group.length];
    const others = [];
    const used = new Set([group]);
    while (others.length < 3) {
      const g = RHYME_GROUPS[Math.floor(Math.random() * RHYME_GROUPS.length)];
      if (used.has(g)) continue;
      used.add(g);
      others.push(g[Math.floor(Math.random() * g.length)]);
    }
    const options = shuffle([answer, ...others], island * 31 + round * 7 + 4);
    roundBox.innerHTML = "";
    roundBox.appendChild(el("div", "clue-box", `Round ${round + 1} of ${rounds}: which word rhymes with “${prompt}”?`));
    const grid = el("div", "opts");
    options.forEach((opt) => {
      const btn = el("button", "opt", opt);
      btn.addEventListener("click", () => {
        if (done) return;
        const ok = opt === answer;
        ctx.hooks.guess(ok);
        if (ok) {
          correct += 1;
          btn.classList.add("right");
          feedback.textContent = `🎵 ${opt} rhymes with ${prompt} — nicely heard!`;
          feedback.className = "feedback good";
        } else {
          btn.classList.add("wrong");
          feedback.textContent = `No — ${opt} does not rhyme. The rhyme was ${answer}.`;
          feedback.className = "feedback bad";
        }
        dots.children[round].classList.add("on");
        round += 1;
        window.setTimeout(nextRound, 700);
      });
      grid.appendChild(btn);
    });
    roundBox.appendChild(grid);
    roundEndsAt = Date.now() + 10000;
  };
  let roundEndsAt = Date.now() + 10000;
  const timerId = startTimer(timer, 60, (used) => {
    if (done) return;
    const left = Math.max(0, Math.ceil((roundEndsAt - Date.now()) / 1000));
    timer.textContent = `0:${String(left).padStart(2, "0")}`;
    if (left <= 0 && round < rounds) {
      dots.children[round].classList.add("on");
      feedback.textContent = "Too slow — that round slips away.";
      feedback.className = "feedback bad";
      round += 1;
      roundEndsAt = Date.now() + 10000;
      window.setTimeout(nextRound, 400);
    }
  }, () => {
    done = true;
    if (correct >= 3) {
      const seconds = Math.floor((Date.now() - started) / 1000);
      ctx.hooks.solved(correct === 5 ? 3 : 2, 5 - correct, seconds);
    } else ctx.hooks.failed();
  });
  nextRound();
  return () => { done = true; stopTimer(timerId); };
}

/* ---------------- Cipher Bay ---------------- */
function trialCipher(screen, island, trial, word, ctx) {
  const target = word[0];
  const shift = 2 + ((island * 5) % 6);
  const encode = (text) => text.split("").map((c) => {
    const code = c.charCodeAt(0) - 65;
    return String.fromCharCode(65 + ((code + shift) % 26));
  }).join("");
  const encoded = encode(target);
  const { body, feedback, timer } = shell(screen, island, trial, word);
  let tries = 3;
  let mistakes = 0;
  let done = false;
  const started = Date.now();

  body.appendChild(el("div", "clue-box", `A tide-cipher shifted every letter forward by the same secret number. Decode the word — it means: ${word[1]}`));
  body.appendChild(el("div", "cipher-word", encoded));
  body.appendChild(el("div", "cipher-note", "Each letter moved the same number of steps through the alphabet."));
  const row = el("div", "row");
  row.style.justifyContent = "center";
  const input = document.createElement("input");
  input.className = "guess-input";
  input.maxLength = target.length;
  input.placeholder = "TYPE THE DECODED WORD";
  input.setAttribute("aria-label", "Decoded word");
  row.appendChild(input);
  body.appendChild(row);
  const row2 = el("div", "row");
  row2.style.justifyContent = "center";
  const submit = el("button", "btn teal", "Decode it");
  const hintBtn = el("button", "btn ghost", "💡 Reveal the shift (−2 💎)");
  row2.append(submit, hintBtn);
  body.appendChild(row2);

  const finish = (won) => {
    done = true;
    stopTimer(timerId);
    const seconds = Math.floor((Date.now() - started) / 1000);
    if (won) ctx.hooks.solved(starsFor(mistakes, seconds, 90), mistakes, seconds);
    else ctx.hooks.failed();
  };
  submit.addEventListener("click", () => {
    if (done) return;
    const guess = input.value.trim().toUpperCase();
    if (guess.length !== target.length) {
      feedback.textContent = `The word has ${target.length} letters — yours has ${guess.length || 0}.`;
      feedback.className = "feedback hint";
      return;
    }
    ctx.hooks.guess(guess === target);
    if (guess === target) {
      feedback.textContent = `🔐 ${target} — the cipher breaks! The shift was ${shift}.`;
      feedback.className = "feedback good";
      window.setTimeout(() => finish(true), 600);
      return;
    }
    mistakes += 1;
    tries -= 1;
    if (tries <= 0) {
      feedback.textContent = `Out of tries — the word was ${target} (shift ${shift}).`;
      feedback.className = "feedback bad";
      window.setTimeout(() => finish(false), 900);
    } else {
      feedback.textContent = `Wrong key — that decodes to something else. ${tries} ${tries === 1 ? "try" : "tries"} left.`;
      feedback.className = "feedback bad";
    }
  });
  hintBtn.addEventListener("click", () => {
    if (done) return;
    if (!ctx.spendGems(2)) {
      feedback.textContent = "A hint costs 2 gems — earn more by solving islands.";
      feedback.className = "feedback hint";
      return;
    }
    feedback.textContent = `The shift is ${shift} — every letter moved ${shift} steps forward.`;
    feedback.className = "feedback hint";
  });
  const timerId = startTimer(timer, 300, () => {}, () => finish(false));
  return () => { done = true; stopTimer(timerId); };
}

const TRIAL_RUNNERS = {
  anagram: trialAnagram,
  ladder: trialLadder,
  clue: trialClue,
  wordfall: trialWordfall,
  rhyme: trialRhyme,
  cipher: trialCipher,
};

/** Start the trial for island n in the given screen element. Returns a cleanup function. */
export function startTrial(screen, island, trial, word, ctx) {
  return TRIAL_RUNNERS[trial.id](screen, island, trial, word, ctx);
}
