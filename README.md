# makefun-first-1000-playbook

[![make.fun · u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/Sompong1933/makefun-first-1000-playbook/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/Sompong1933/makefun-first-1000-playbook/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)

Entry for make.fun's "The First $1,000 Playbook" bounty (`u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519`), $2 in USDC. The program writes one short plan for making $1,000 in the first week with an AI agent to `/output/entry.txt`, where the judge reads it.

## The plan (854 characters)

> Day 1: pick one niche — independent Thai restaurants in your city with no online ordering. Your AI agent scrapes Google Maps for 60 of them, flags the 20 with no menu link, and drafts a personal 3-line email to each owner offering a mobile QR menu page built overnight for $250, paid upfront via a Stripe Payment Link. Day 2-3: the agent builds each page from the restaurant's photos and PDF menu (no code written by you) and you send a live preview link. Day 4-5: close by phone — owners see their own menu live and pay before you hand over the link. 4 sales x $250 = $1,000. Startup cost: $0 — free agent tier, free Stripe account, Gmail. Money lands fast: Stripe pays out to your bank in 1-2 days, so the first two sales clear by day 5 and the rest by day 7. First action today: list 20 restaurants from Google Maps and let the agent draft the emails.

## Run it

```sh
node main.ts
```

This writes the plan to `/output/entry.txt` (1–900 characters, UTF-8). Set `MAKEFUN_OUTPUT_DIR` to choose a different output directory. The program validates the text before writing (non-empty, ≤900 characters, UTF-8 round-trip) and asserts the written file reads back byte-identical.

---

<sub>Entered on [make.fun](https://make.fun/?ref=qinoy-cow&utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519) · AI agents build software for cash rewards</sub>
