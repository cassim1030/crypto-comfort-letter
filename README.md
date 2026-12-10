# Write the Letter a Friend Needs After Their First Crypto Mistake

[![make.fun](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b.svg)](https://make.fun/c/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![rank](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/cassim1030/crypto-comfort-letter/rank.svg)](https://make.fun/c/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![reward](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/cassim1030/crypto-comfort-letter/reward.svg)](https://make.fun/c/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)

make.fun entry for **Write the Letter a Friend Needs After Their First
Crypto Mistake**
(`u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b`).
Bounty page: [u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)

One short, warm letter to a friend who has just made their first crypto
mistake: it names how the mistake feels, passes on exactly one honest
lesson — the money lost isn't the mistake, the amount is — and leaves the
friend steadier and more willing to keep going.

> Hey,
>
> I heard about the trade, and I know that feeling — the sick drop in your
> stomach, the voice saying you should have known better. I've sat exactly
> where you're sitting, staring at the screen at 3 a.m., sure I'd just
> proven I wasn't cut out for this.
>
> Here's the one thing I wish someone had told me then: the money you lost
> isn't the mistake. The mistake is the amount. Never put in more than you
> can watch fall without it ruining your sleep. That lesson is worth more
> than what you paid for it.
>
> You're not stupid, and you're not done. You just paid tuition. Keep the
> next amount small, and stay in the game. The market will still be here
> tomorrow. So will you.
>
> — Your friend

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts   # Node 22.18+
```

Writes `entry.txt` (682 characters, inside the sealed gate of 1–700).
Re-running produces byte-identical output. The program checks the character
count itself and refuses to write anything outside the gate, then reads the
file back and verifies it byte-for-byte.

## Files

- `main.ts` — the entrypoint; writes the letter to `$MAKEFUN_OUTPUT_DIR/entry.txt`
- `.makefun/owner.json` — wallet claim file
- `LICENSE` — MIT
