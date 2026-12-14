# Candidates — inspired-by DIY perfume recipe

Judge brief, in order: (1) on-subject DIY recipe recreating the scent from its
public notes; (2) clear ordered steps and simple quantities a beginner can
follow at home in an afternoon; (3) public notes used as described — Sicilian
orange and bergamot on top, May rose, jasmine and lychee in the heart,
patchouli, vetiver, vanilla and white musk at the base; (4) ordinary
ingredients and household equipment, no lab gear, no long maceration;
(5) a distinct inspired-by blend with a fresh idea of its own.

Gate: 1–800 characters of UTF-8 text in `/output/entry.txt`.

## Candidate A — drops + percentages, upside-down build

```text
Citrus-Rose Patchouli, an inspired-by DIY perfume (not the commercial formula)
Makes 10 ml: a 10 ml spray bottle, dropper, perfumer's alcohol or 190-proof vodka.
Blend, 40 drops = 100%: bergamot (FCF) 6 drops/15%, sweet orange 5/12.5%, rose 7/17.5%, jasmine 5/12.5%, lychee fragrance oil 3/7.5%, patchouli 5/12.5%, vetiver 2/5%, vanilla 4/10%, white musk fragrance oil 3/7.5%.
1) Build upside down: base first (patchouli, vetiver, vanilla, musk), then heart (rose, jasmine, lychee); swirl 30 seconds.
2) Add citrus last so it stays bright, top with 8 ml alcohol (20% fragrance), shake 1 minute.
3) Rest 2 hours in the dark, then spray wrists and neck; 48 hours mellows the patchouli.
Safety: patch-test first; keep from eyes, broken skin and flames; stop if irritated. About $4 a bottle once you own the oils.
```

## Candidate B — millilitres only, classic order

```text
A homemade perfume in the spirit of the citrus-rose original. For 10 ml, measure with a pipette: 0.3 ml bergamot, 0.25 ml sweet orange, 0.35 ml rose, 0.25 ml jasmine, 0.15 ml lychee fragrance oil, 0.25 ml patchouli, 0.1 ml vetiver, 0.2 ml vanilla, 0.15 ml white musk fragrance oil. Stir into 8 ml perfumer's alcohol, bottle, rest one week in a dark cupboard, shaking daily. Patch-test before wearing; keep away from eyes and flames. Costs roughly $4 per bottle after buying the oils.
```

## Candidate C — solid perfume balm

```text
Citrus-rose solid perfume: melt 1 tablespoon beeswax pellets with 1 tablespoon jojoba oil in a heatproof cup over hot water. Off the heat, stir in 6 drops bergamot, 5 sweet orange, 7 rose, 5 jasmine, 3 lychee fragrance oil, 5 patchouli, 2 vetiver, 4 vanilla, 3 white musk fragrance oil. Pour into a small tin, cool 30 minutes, rub on wrists. Patch-test first; keep from eyes. About $3 a tin once you own the oils.
```

## Candidate D — jojoba rollerball

```text
Easy rollerball, inspired by the citrus-rose-patchouli original: into a 10 ml roller bottle put 6 drops bergamot, 5 sweet orange, 7 rose, 5 jasmine, 3 lychee fragrance oil, 5 patchouli, 2 vetiver, 4 vanilla and 3 white musk fragrance oil, then fill with jojoba oil. Cap, roll between your palms, rest overnight, apply to pulse points. Patch-test first; avoid eyes and broken skin. About $3.50 a bottle once you own the oils.
```

## Scoring against the judge brief (best first per criterion)

| Criterion | A | B | C | D |
|---|---|---|---|---|
| 1. On-subject DIY recipe | Yes, spray like the original | Yes | Yes, but a balm | Yes, but an oil |
| 2. Clear steps, simple quantities, one afternoon | Drops + %, numbered, wear in 2 hours | Pipette ml, one-week wait | Clear, but melting step | Clearest of all |
| 3. Notes as described | All nine, layered top/heart/base | All nine | All nine, unlayered | All nine, unlayered |
| 4. Ordinary gear, no long maceration | Spray bottle + dropper, 2 hours | Pipette, 7 days | Tin + beeswax | Roller bottle, overnight |
| 5. Fresh idea of its own | Upside-down build, citrus last | None | Solid format | None |

Candidate A wins: it is the only spray (truest format), the only one that
layers the notes in the brief's own top/heart/base order, it is wearable the
same afternoon, and the upside-down, citrus-last build is a genuine idea
rather than a relabelled formula. D is easier but an oil roller mutes the
citrus opening that defines the scent; B's week of maceration and pipette
measures lose on criteria 2 and 4; C changes the product entirely.

## Revisions to Candidate A

Revision 1 (accuracy): check the arithmetic. Drops 6+5+7+5+3+5+2+4+3 = 40;
percentages 15+12.5+17.5+12.5+7.5+12.5+5+10+7.5 = 100. 40 drops is about
2 ml, so 2 ml blend + 8 ml alcohol = 10 ml at 20% fragrance — consistent.
Name the orange "Sicilian sweet orange" and the rose "May rose" to match the
public notes word for word (criterion 3), and say "fragrance or essential
oils" so a beginner knows either shelf works.

Revision 2 (clarity and safety): put the equipment list before the blend so
nothing is discovered mid-mix; move the cost next to the yield; add the
photosensitivity reason for FCF bergamot in three words ("FCF, sun-safe");
keep the 48-hour note clearly optional so criterion 4 (no long maceration)
is not undercut; trim filler so the whole text sits comfortably under the
800-character gate with the trailing newline included.

## Final pick

Candidate A as revised — the agent's top pick (Chris unavailable to choose;
judge-rule fallback). The first draft ran 810 characters, over the gate, so
revision 2 also trimmed it to 793 characters including the trailing
newline. Final text is the constant in `main.ts`; character count and
percentage sum are verified by the tests reported with the entry.
