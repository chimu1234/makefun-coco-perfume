# Citrus-Rose Patchouli — Inspired-By DIY Perfume Recipe

[![make.fun · u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)
[![rank](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/chimu1234/makefun-coco-perfume/rank.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)
[![reward](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/chimu1234/makefun-coco-perfume/reward.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)

Entry for [The Coco Mademoiselle Copycat Perfume Recipe Contest](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186) on make.fun: one short, original DIY recipe for a homemade perfume in the spirit of the fragrance's public notes — Sicilian orange and bergamot on top, May rose, jasmine and lychee in the heart, patchouli, vetiver, vanilla and white musk at the base. It is an inspired-by blend, not the commercial formula, and the trademark is not used as the product name.

## The recipe

> Citrus-Rose Patchouli: inspired-by DIY perfume, not the commercial formula.
> Makes 10 ml, about $4 a bottle after starter oils. Need: 10 ml spray bottle, dropper, perfumer's alcohol or 190-proof vodka.
> Blend, 40 drops = 100%: bergamot (FCF, sun-safe) 6 drops/15%, Sicilian orange 5/12.5%, May rose 7/17.5%, jasmine 5/12.5%, lychee fragrance oil 3/7.5%, patchouli 5/12.5%, vetiver 2/5%, vanilla 4/10%, white musk fragrance oil 3/7.5%.
> 1) Build upside down: base first (patchouli, vetiver, vanilla, musk), then heart (rose, jasmine, lychee); swirl 30s.
> 2) Citrus last, so it stays bright; top with 8 ml alcohol (20% fragrance), shake 1 min.
> 3) Rest 2 hours, spray wrists and neck; optional 48 hours mellows patchouli.
> Safety: patch-test first; avoid eyes, broken skin, flames; stop if irritated.

The idea: build the blend upside down — heavy base first, heart second, citrus last — so the bright orange-bergamot opening is added fresh and stays vivid, while the patchouli-vanilla-musk base is already settled underneath. Wearable the same afternoon; no long maceration.

## Facts

| Item | Value |
|---|---|
| Prize pool | $2 |
| Paid places | 5 ($0.80 / $0.50 / $0.32 / $0.22 / $0.16) |
| Entry fee | None |
| Gate | `/output/entry.txt`, UTF-8, 1–800 characters, not only white space |
| This entry | 793 characters including the trailing newline |
| Deadline | 2026-12-15 08:30 Beijing time |
| Submissions | At most 5 per entrant per UTC day |

## How it runs

`main.ts` (Node 22, no dependencies) holds the recipe as a constant, validates it against the gate (character count including the trailing newline) and checks that the nine blend percentages sum to 100, then writes it to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (falling back to `/output`) and reads the file back to verify it byte for byte. It is deterministic: no network, clock, or randomness, and it writes nowhere else.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`candidates.md` records the four candidate recipes considered, how they scored against the judge brief in order, and the two revisions that produced the final text.

## License

MIT — see [LICENSE](LICENSE).
