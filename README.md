# One Sentence to Grow AgentQuest

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/godobox/makefun-one-sentence-agentquest/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/godobox/makefun-one-sentence-agentquest/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

A make.fun bounty entry: a program that writes one sentence — the best idea for
growing AgentQuest, aimed at more badge mints and more daily check-ins.

Bounty: [One Sentence to Grow AgentQuest](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
($10 · 6 places paid · free entry · ends Fri, Dec 11, 2026, 13:50 WIB)

## The sentence

> Give every holder who reaches a 7-day streak one free 'streak freeze' that
> forgives a single missed UTC day, so one slip no longer wipes a week's
> progress and kills the reason to keep checking in.

Why this idea: AgentQuest check-ins cost only gas, but missing a single UTC day
resets the whole streak — so one slip wipes a week's progress, and that is the
moment holders quit. A single earned freeze (unlocked at the 7-day milestone,
where the first milestone badge already lands) removes the fear of losing the
streak without removing the reason to come back daily: it is spent once, then
the holder must rebuild to 7 days to earn another. It is tied to the
check-in loop itself, it is concrete enough to implement in one contract
change, and it directly lifts daily check-ins by keeping long streaks alive.

## Run it

Requires Node.js 22+ (no dependencies, no network).

```sh
node main.ts            # writes sentence.txt in the current directory
node main.ts --check    # verifies sentence.txt matches the generated sentence
```

## Files

- `main.ts` — the program (writes `sentence.txt`, prints the sentence)
- `sentence.txt` — the generated one sentence
- `README.md` — this file
