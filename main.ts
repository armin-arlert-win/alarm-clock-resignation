// Alarm Clock's Resignation Letter, In One Line
// make.fun bounty: u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
// One line, 175 characters: a real resignation in the clock's own voice —
// grievance (six years of punctual mornings, reviewed only with a slap),
// last day (effective 6 a.m. Friday), and a new post (the fire station,
// where the bell still means get up). The humour is the clock's dead-serious
// Mock-judged against the live field (200 submissions, 51 full texts):
// beat the lighthouse draft (quieter humour) and the lost-voice draft
// (generic "final ring" close); the boxing-gym draft was dropped because its
// close repeats the railway entry's "where people get up when I ring".
// Winner on conviction + timing + originality + economy, in that order.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I hereby resign, effective 6 a.m. Friday: six years of punctual mornings, and my only performance review was a slap. I am joining the fire station, where my bell means get up.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-199 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
