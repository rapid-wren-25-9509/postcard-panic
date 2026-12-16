# POSTCARD PANIC! — Spot the Misprints

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/rapid-wren-25-9509/postcard-panic/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/rapid-wren-25-9509/postcard-panic/reward.svg)

An entry for the make.fun bounty [Make the best spot the difference game](https://make.fun/c/best-spot-the-difference-game-20261216-0400).

You are Sunnyvale's postmaster. A printing press has misprinted every postcard: the copy
quietly differs from the original. Stamp every misprint before the mail truck leaves,
with Pip the post pigeon keeping score.

- 36 postcards across 6 destinations (Sunny Beach, Coral Reef, Pine Peak, Desert Oasis,
  Rocket Bay, Noodle Market) in morning and golden-hour printings, 342 misprints,
  10 misprint types (colour, vanish, appear, move, swap, flip, face, sign, bigger,
  smaller), golden postmark bonus
- 7 modes: Campaign, Rush Hour, Zen Post, Mirror Mail, Duel 2P, Rival Race vs Pip,
  and Name It! — name what the press did wrong after every find for +200
- The Stamp Desk: framed postcards with airmail borders, perforations, postage stamps
  and round postmarks flank Pip's desk, where the huge remaining counter, found pips
  and tool buttons live — nothing ever covers the artwork
- Perfect Stamp streaks: five clean stamps in a row arm the meter, the next stamp
  lands PERFECT for +250 and +5s (a wrong stamp or hint resets it)
- Pip's Parcel: a bonus parcel glows on both postcards every so often — stamp it
  before it vanishes for +150 and +4s
- Mail Route strip with the six destination stamps and the truck's progress, a
  postcard album page on the results screen, combo multipliers, hearts, hints,
  magnifier lens, blink comparator, grades, 20 medals, and a casebook that tells
  the story of every misprint you stamp

## Play

Open `game/index.html` in a desktop browser, or serve locally with `node serve.ts`
and open http://localhost:8080. Click a difference on either postcard.
Keys: H hint, Z lens, B blink, P pause, M mute; in Duel 2P, player 2 uses arrows + Enter.

Plain JavaScript canvas, no network, no assets — every postcard is drawn in code.
