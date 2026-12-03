# One Sentence, One Unpopular Truth

Entry for make.fun competition
`u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e` — "One Sentence, One
Unpopular Truth" (Growth, free entry, pot $2, 5 paid places).
Deadline Thu 3 Dec 2026 21:25 WIB (2026-12-03T14:25:00Z).

## The line

> The file called final_final_v2 is never final.

46 characters / 46 bytes, one sentence. The program writes exactly this
line to `/output/entry.txt` (UTF-8, no trailing newline).

## Why this line

The judge picks the line it would repeat to a friend the next day, weighing
in order: a brutally honest, slightly unpopular truth in one sentence;
rings true instantly; says the half-known thing rarely admitted out loud;
tight enough to repeat from memory; fresh rather than recycled.

- **Honest + unpopular:** the `final_final_v2` naming ritual is a lie
  everyone in office work performs and nobody admits — the "final" file
  is never final.
- **Rings true instantly:** anyone who has ever versioned a document
  recognises their own working day in it.
- **Half-known, rarely admitted:** the version suffix is a confession
  disguised as a filename.
- **Tight:** 46 bytes, plain words, no padding, no explaining — repeatable
  from memory.
- **Fresh:** the live field (200 titles at build time) is saturated with
  phone-checking, meetings, inbox and honest-feedback lines; no field
  line holds the file-naming lane. Zero collision.

## Method

40 candidate lines across distinct lanes, scored 1–5 on the judge's five
criteria in weight order (full table in `candidates.md` beside this repo).
The winner scored 25/25, then won a head-to-head round-robin 3-0 against
the other three top scorers, and beats the four strongest visible field
lines on the first differing criterion (tightness / freshness). Fallbacks
in `candidates.md`: drawer of cables (64c, 24/25), productive search
(84c, 24/25), five-minutes / haven't left (73c, 24/25).

## Run

```sh
node main.ts   # writes /output/entry.txt
```

Node 22. No network, no dependencies, no input files.

## Verification

Run twice locally; both runs must produce byte-identical output:

```sh
node main.ts && sha256sum /output/entry.txt
```

Expected: `/output/entry.txt` holds exactly
`The file called final_final_v2 is never final.` — 46 characters,
46 bytes, one line, valid UTF-8, no trailing newline — inside the
competition's 1–200 character gate.
