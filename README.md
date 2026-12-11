# Chess Tournament Growth Tracker

A single-file, mobile-first web app for parents to track a young player's chess
tournament performance — **separating the result from the quality of the effort**.

> Results matter, but controllable behaviours matter more.

No backend, no accounts, no AI, no API keys. One `index.html`. All data stays in
the browser it was entered in.

---

## Core idea

Two scores are tracked side by side:

| | What it measures | Who controls it |
|---|---|---|
| **Tournament score** | Wins / draws / losses, out of 6 | Partly outside the player's control |
| **Process score** | Habits, out of 20 | Almost entirely in the player's control |

The tournament score sets the **base** reward or consequence. The process score
**modifies** it. A low result with an excellent process is treated very
differently from a low result with a careless process.

---

## The five process categories (0–4 each, 20 total)

| | Category | Looks at |
|---|---|---|
| A | Notation & Time Recording | Complete, clear notation; clock notes; recovery when incomplete |
| B | Thinking Discipline | Thinking before moving; slowing down in critical positions; checking threats |
| C | Time Management | Using the clock; spending time where it matters; avoiding self-inflicted time pressure |
| D | Responsibility / Recovery | Owning the game; reconstructing it; explaining it; constructive after a loss |
| E | Game Quality / Decisions | Parent/coach review + engine info, read **in context** |

### Round marks

Each round, each category gets one of:

| Mark | Meaning | Credit |
|---|---|---|
| ✓ | Met | 1.00 |
| ★ | **Recovered / took initiative** | **1.25** |
| △ | Partly met | 0.50 |
| ✗ | Not yet | 0.00 |
| *(blank)* | Not applicable — excluded from the maths | — |

**★ deliberately scores above ✓.** Something went wrong and the player fixed it
himself — reconstructed the notation, found the opponent, entered the game while
he still remembered it. The whole system is designed to reward that.

### How a 0–4 is suggested

Credits are summed, scaled to a 6-round basis, then banded:

| Rounds meeting the standard | Suggested |
|---|---|
| 5–6 | 4 |
| 4 | 3 |
| 2–3 | 2 |
| 1 | 1 |
| 0 | 0 |

The parent can override any category. **The suggestion stays on screen** next to
the override, with an optional one-line reason, so the two are always comparable.

Engine statistics never feed this calculation. They are displayed as supporting
context only — a 75-accuracy game against a strong opponent in a sharp position
can be excellent; a 90-accuracy game with one avoidable blunder may not be.

---

## Reward table (6-round basis)

| Score | Outcome |
|---|---|
| 6.0 | **$2,000** — shown as a special achievement, not an expected target |
| 5.5 | $150 |
| 5.0 | $75 |
| 4.5 | $40 |
| 4.0 | $20 |
| 3.5 | $10 |
| 3.0 | $5 |
| 2.5 | No reward, no consequence |
| 2.0 | No games for 1 week |
| 1.5 | No games for 2 weeks |
| 1.0 | No games for 1 month |
| 0.5 | No games for 6 weeks |
| 0.0 | No games for 2 months |

## Reward table (4-round basis)

A four-round event has **its own table, not a converted one.** A short event is
a smaller achievement, so it deliberately pays less at the same percentage —
3 / 4 and 4.5 / 6 are both 75%, and pay **$10** and **$40**.

| Score | Outcome |
|---|---|
| 4.0 | **$100** |
| 3.5 | $20 |
| 3.0 | $10 |
| 2.5 | No reward, no consequence |
| 2.0 | No reward, no consequence |
| 1.5 | No games for 1 week |
| 1.0 | No games for 2 weeks |
| 0.5 | No games for 1 month |
| 0.0 | No games for 6 weeks |

Money starts **above half** — an even 2.0 / 4 neither pays nor costs, and so
does 2.5. The consequences are one step gentler than the six-round ladder
throughout, because four games is a small sample: one bad morning should not
cost what a bad weekend does.

**The $2,000 needs six games actually won.** A clean sweep of a shorter event
tops out at that table's best tier — sweeping four is roughly three times more
likely than sweeping six, and the prize is meant to be a rare achievement, not
the cheap route to it.

Lengths other than 4 and 6 are converted to a 6-round equivalent
(`score / rounds × 6`, snapped to the nearest 0.5) before lookup, and still
cannot reach the $2,000 unless the event is at least six rounds.

## Process modifier

| Process | Label | Effect |
|---|---|---|
| 18–20 | Excellent tournament process | **+$25** (+$15 over 4 rounds) · **consequence waived entirely** |
| 15–17 | Strong process | **+$10** (+$6 over 4 rounds) · consequence halved |
| 12–14 | Developing / acceptable | Normal result rule |
| 9–11 | Needs improvement | Normal result rule + focus areas highlighted |
| 0–8 | Significant improvement needed | Normal result rule + focus areas highlighted |

A weak process **never adds** punishment. It only removes the bonus.

### Why the effort bonus is flat, not a percentage

It used to be +20% / +10%. That made effort almost worthless where the player
actually lives: at a realistic 3.0 / 6, going from careless (8/20) to
near-perfect (19/20) habits moved the reward from **$5 to $6**. One dollar. At
4.0 / 6 it was four dollars. Meanwhile the result swung the payout from $0 to
$2,000 — so roughly **99% of the money was set by the axis the player does not
fully control**, which is the exact opposite of what this app is for.

A percentage of a small reward is worth nothing. A flat amount is worth the same
at every result level:

| Result | Careless (13/20) | Excellent (19/20) |
|---|---|---|
| 5.0 / 6 | $75 | **$100** |
| 4.0 / 6 | $20 | **$45** |
| 3.0 / 6 | $5 | **$30** |
| 2.5 / 6 | $0 | **$25** |

### Effort buys off the break first

If a break still remains after the modifier, the effort credit went into
**shortening it** rather than into cash — the app will not hand over money while
also taking chess away. Once no break remains, the bonus is paid.

- **18–20** waives the break entirely → the bonus **is** paid.
- **15–17** halves a break → no cash that time; but with no break to buy off
  (result 2.5 and up) the $10 is paid normally.

Nothing stacks on the $2,000 perfect score.

**Worked example:** 1.0 / 6 → base consequence "no games for 1 month". Process
20 / 20 → break **waived** *and* **$25 paid**. Previously this paid nothing at
all: the single behaviour the app exists to encourage was rewarded only by the
absence of punishment.

---

## Opponent strength bonus

Enter the player's rating once per tournament and each opponent's rating per
round. Beating — or holding — a stronger player earns a bonus on the tournament
score.

> **Playing up earns a bonus. Playing down never costs anything.**

`gap = opponent rating − player rating`

| Rating gap | Band | Win | Draw | Loss |
|---|---|---|---|---|
| ≥ +200 | Much stronger | **+0.50** | **+0.25** | 0 |
| +76 … +199 | Stronger | **+0.25** | 0 | 0 |
| −75 … +75 | Even | 0 | 0 | 0 |
| −76 … −199 | Weaker | 0 | 0 | 0 |
| ≤ −200 | Much weaker | 0 | 0 | 0 |

The numbers are Elo expectancy at each band midpoint, taken at half weight and
rounded to quarter-points — then **floored to zero on the way down**.

### Why there is no penalty for playing down

The obvious design is symmetric: a draw or loss against a much weaker player
costs you something. It was deliberately rejected.

1. **It puts the opponent's rating in the player's head at the board.** The
   whole coaching instinct is *play the position, not the rating*.
2. **It causes the loss it punishes.** Tense, "must not lose this" play against a
   weaker opponent is the standard way a stronger player drops a point. A rule
   that helps create the result it then penalises is self-defeating.
3. **Scholastic ratings lag.** An underrated, fast-improving junior is the most
   common thing in kids' chess. A published 1300 can be 1550 strength. Punishing
   that loss punishes the player for the rating system being slow — squarely
   outside his control, which is exactly what this app exists to protect.

It also keeps the rule consistent with the process modifier: **a weak result
never adds punishment, it only removes the discount.** A soft field simply earns
no bonus; it never takes anything away. The signal for a careless loss to a
weaker player lives where it belongs — in categories **B** (Thinking Discipline)
and **D** (Responsibility / Recovery), which are controllable.

### Guards

- The bonus across a whole tournament is **capped at +1.0 over six rounds**,
  scaled to the actual length and snapped to quarter-points so it stays the same
  share of any event: 4 rounds → **+0.75**, 6 → **+1.00**, 8 → **+1.25**.
- **Byes and unrated opponents are skipped** — no bonus, no penalty.
- A bonus can never **manufacture** a 6 / 6. The $2,000 prize requires every game
  actually won; an adjusted score that would land on the top tier is held at 5.5.
- The **raw score stays the headline** everywhere. The bonus is shown beneath it
  as `Raw 3.0 · bonus +0.75 · counts as 3.75`, so the two are always comparable —
  the same pattern as suggested-vs-override on the process side.

**Worked example:** player rated 1560. Beats an 1800 (+0.50), draws an 1810 (+0.25),
then loses three and draws one against an even field. Raw **3.0 / 6 → $5**;
bonus **+0.75** → counts as **3.75 → snaps to 4.0 → $20**.

The bonus reaches the consequence half of the table too — raw 1.5 / 6 against a
field of 1900s earns +0.75, lands on 2.5, and the two-week break is lifted. Same
in a short event: 1.5 / 4 alone is a one-week break, but +0.75 lands it on 2.5
and the break goes away.

---

## Screens

- **Tournaments** — in-progress card + history
- **Rounds** — one tap per round; result, opponent, opponent rating, colour, five
  category marks, optional engine stats, notes. The rating gap and the bonus it
  earns are shown live as you type. Designed for ~30–60 seconds per round.
- **Process** — suggested vs final 0–4 per category, with override
- **Summary** — raw score, strength bonus and what it counts as,
  reward/consequence, process breakdown, what went well, next-tournament focus
  (1–3 items), copy-as-text
- **Progress** — trend per category across tournaments, result vs process
- **More** — the full rule tables (reward, process modifier, strength bonus,
  category banding), player name, export/import, erase

## Privacy

The player's name is **entered on first run and stored in the browser only**. It
is not in the app file. A copy of this app, published anywhere, is completely
generic until someone enters a name on their own device.

All tournament data lives in `localStorage`. Nothing is uploaded. Use
**More → Export backup** before clearing site data or moving to another phone.

---

## Development

Open `index.html` in a browser. That's the whole build step.

Run the jsdom suite (**236 assertions** covering the scoring engine, both worked
examples from the spec, byes, pluralisation, prorating, every strength band and
its boundaries, the scaled bonus cap, the 4-round table, the clean-sweep guard,
and a render smoke test):

```sh
node test.js        # needs jsdom
```

Run the real-browser click-through suite (**101 assertions** — first run, creating
a tournament, entering rounds by clicking, overrides, persistence across reload,
theme, import/export, the strength bonus end to end, a four-round event end to
end, the effort bonus on a losing tournament, and layout at three widths). It drives Chrome over CDP, because the extension cannot reach
`localhost` and `--headless --window-size` is ignored:

```sh
python3 -m http.server 8899 --bind 127.0.0.1 &
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --remote-debugging-port=9222 --user-data-dir=/tmp/ecprof \
  "http://127.0.0.1:8899/index.html"
node live_test.js "http://127.0.0.1:8899/index.html"   # needs ws
```

The suite clears `localStorage` on start, so it is safely re-runnable against the
same profile. Add `?v=$RANDOM` when checking a fix by hand — a cached page once
made a verified fix look missing.

Verified on real Chrome at 320 / 390 / 430 px: no horizontal scroll, no
overflowing elements, bottom nav intact.

## AI 成长小结

右下角 ✨ AI：根据最近的比赛记录写阶段总结、点评最近一次比赛、写给孩子的鼓励。不分析具体着法；不发对手姓名。只有点 AI 时才会把记录摘要发给 AI（经 Cloudflare Worker 转到 NVIDIA），网页里没有任何 API 钥匙。
