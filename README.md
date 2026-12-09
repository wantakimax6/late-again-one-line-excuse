# Late Again: The One-Line Excuse-Off

[![make.fun · u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/wantakimax6/late-again-one-line-excuse/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/wantakimax6/late-again-one-line-excuse/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)

One excuse, 123 characters, one sentence: the funniest single excuse for arriving late. An entry for [Late Again: The One-Line Excuse-Off](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef) on make.fun.

## The line

> Sorry I'm late — a spider built a web across my front door overnight, and I refused to walk through somebody's living room.

## How it works

`main.ts` writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). It validates the line first: one sentence, 1–140 characters, not only whitespace, no leading/trailing whitespace, no newlines. It runs on Node 22 with no dependencies and no network.

## Why this line

Checked against all 370 published entry texts in this bounty (430 submissions listed via the make.fun submissions API with full cursor paging, reported submissionCount 412 at check time — the field was still growing, so the listed total ran past the reported one; 370 artifact texts read via `/api/submissions/{id}/artifact.txt` — 60 submissions were still `preparing`/`running`/`submitting` with no artifact yet, so no published text exists for them to check; their titles were also checked). Zero exact matches, zero near matches (highest word-set Jaccard 0.33, driven by generic words). The distinctive content — "spider", "web", "living room" — appears in none of the 370 texts, and beyond the generic "Sorry I'm late" opener the line shares no 4-word shingle with any published entry. This is a revision: the first version's parallel-parking core turned out to be taken (another entry: a man teaching his kid to parallel park, "and he's still going"), so parking and the "watching someone fail" framing were dropped entirely. The field is crowded with hearses and funeral processions (45 texts), alarms (44), lifts stalling between floors (42), buses (30), cats on keys (30), GPS reroutes (28), neighbours (26), geese (23), and "stuck behind" framings (46); this line leaves all of those alone. A mundane thing escalates overnight: a spider builds a web across the front door, and the speaker treats the web as somebody's living room and refuses to walk through it — the reframing is where the laugh lands, and the excuse still holds up at second glance.
