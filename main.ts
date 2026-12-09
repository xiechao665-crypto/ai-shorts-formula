// AI Shorts Formula — Lock Hook, Caption & Retention — a make.fun entry.
//
// Running this program writes the Shorts formula to entry.txt in the
// output directory ($MAKEFUN_OUTPUT_DIR, or /output in the grader's
// sandbox). The formula is the text a creator reruns the next day to
// make a 30-second faceless AI Short: the hook template for the first
// two seconds, the caption system, and the retention beats that hold a
// viewer from the first second to the last, applied beat by beat to the
// example Short "I Let My AI Farm a Testnet While I Slept".
//
// The competition gate: entry.txt must be UTF-8 text of 1 to 1000
// characters, not only white space. The program checks the length
// itself and refuses to write an entry the gate would refuse. (No
// length gate is spelled out in this bounty's own requirements text;
// the 1–1000 gate is the one the sibling formula bounty under the same
// program/v1 harness used, and this entry stays inside it either way.)

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FORMULA = `AI SHORTS LOCK — 30s, 9:16, {TOPIC}
HOOK 0–2s: open on the RESULT, not the setup: {RESULT}. Line: "{CLAIM} — proof in 30s." Loop: one number, held until 0:25.
CAPTIONS: word-by-word, 2–3 words, lower-third, Montserrat ExtraBold white + black stroke. Yellow only on numbers, change-verbs, the loop word — max 1 per caption.
RETENTION: 0–2 hook; 2–8 promise + proof; 8–20 three beats, one line each, each ends on a number; re-hooks 0:10 "but then…" 0:20 "the part nobody shows…"; 20–25 the fail; 25–30 payoff: number now + next Short's question.
TOOLS: {LLM} script; ElevenLabs voice, stability 35, speed 1.05; CapCut auto-captions word-by-word; cuts ≤0.4s, 105% zoom every 3s.
EXAMPLE "I Let My AI Farm a Testnet While I Slept": 0–2 alarm 06:00, $0→$41.20 overnight. "My AI made $41 overnight." 02:00 bought 3; 03:30 sold +18%; 05:00 rebalanced. 0:20 "one trade went wrong…" dead token −$6. 25–30 $41.20 now; "Tomorrow: can it beat $50?"
SERIES: same frame, same captions, one question carried over.`;

function main(): void {
  if (FORMULA.trim().length === 0 || FORMULA.length > 1000) {
    throw new Error(
      `formula is ${FORMULA.length} characters; the gate takes 1 to 1000`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), FORMULA, 'utf8');
}

main();
