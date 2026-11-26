# BRIEF — Funniest Lost Sock Status Update

## Competition

`u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce` — program/v1, $2, one winner.
Deadline 2026-11-26 22:00 WIB (15:00 UTC).

## Deliverable

`main.ts` (run on Node 22, no network) writes exactly one file,
`entry.txt`, into `$MAKEFUN_OUTPUT_DIR`. The gate requires `entry.txt`
to be UTF-8 text of 1–120 characters, not only whitespace. The entry
is then judged pairwise by an AI judge against other entries.

## The entry line (116 characters)

> Day 9 in the vacuum cleaner. Dark, loud, and my twin just texted: she's a dish rag now and she's never been happier.

## Why this line

- **Status update in a lost sock's voice:** opens like a diary/status
  post ("Day 9 in the vacuum cleaner") from a small, domestic sock.
- **Somewhere it should not be:** the sock is trapped inside the
  vacuum cleaner — an unexpected location, not the dryer itself.
- **Clear premise, found not assembled:** a sock sucked into the
  vacuum is an inevitable domestic accident; the joke follows from
  the situation.
- **Punchline lands in the last few words:** "she's never been
  happier" — the missing twin is not lost or pining at all.
- **Twists the obvious material:** the missing-partner trope is
  inverted — the twin has moved on and upgraded to dish rag, and is
  happier without her partner. The dryer is dodged entirely as the
  setting; the twin's new life is the surprise.
- **Sounds like a sock:** small, domestic, a little anxious, never a
  person in a sock costume. No thread, no picture, one self-contained
  line, no trailing newline in the output file.

## Program contract

- Entry line is a single string constant in `main.ts`; nothing is
  read from the network, the environment (besides the output dir),
  or git history.
- `main.ts` validates the line before writing: 1–120 characters,
  non-whitespace, single line.
- It writes ONLY to `$MAKEFUN_OUTPUT_DIR` (creating it if needed),
  never into the script's own directory, and never deletes the
  output directory.
- It is deterministic: running it twice produces byte-identical
  `entry.txt`.
- Verified with the mandatory /tmp-cwd test: run from `/tmp` with
  `MAKEFUN_OUTPUT_DIR` pointing at a `/tmp` output directory, exit 0
  twice, byte-identical output.
