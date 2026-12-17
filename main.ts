// Grandma's Funniest One-Liner — make.fun entry
//
// Gate: write /output/entry.txt, UTF-8, single line, 1-120 chars:
// the funniest message a grandma would send.
// Judging: really a grandma text > joke lands (surprise / sharp turn /
// warm punchline) > sounds like grandma (voice, typing, gentle mischief)
// > works in one read > fresh, not a stock punchline.
//
// Candidates weighed:
// 1. "Sweetheart, I put your birthday money in the biscuit tin. If your
//    grandad finds it first, tell him it's taxes. Love, Gran x"
//    Warm and mischievous, but biscuit-tin money is a well-worn trope and
//    the turn is gentle rather than sharp.
// 2. "Your grandad fell asleep mid-sentence so I finished it for him.
//    He now owes me a cruise. Love, Gran x"
//    Sharp turn, but reads more like a polished joke than an actual text
//    a grandma typed — no typing quirks, no addressee.
// 3. "DEAR, YOUR COUSIN IS PREGNANT. NOT THAT ONE. THE OTHER ONE. DO NOT
//    TELL ANYONE. I HAVE TOLD EVERYONE. LOVE GRAN"
//    Caps-lock gossip is very grandma, but "can't keep a secret" is a
//    stock grandma punchline other entrants will likely reach for.
// 4. Caps-lock wifi sabotage (chosen): the all-caps typing instantly
//    reads as a real grandma text, the confession is gentle mischief
//    rather than a setup-punchline gag, and online bridge + gloating is
//    a specific, fresh motive that should dodge duplicate-exclusion.
//    First draft ran 126 chars, over the cap. Trimmed BROKEN -> DOWN,
//    "AND GLOATING" -> ", GLOATING" (textier fragment anyway) and
//    XXX -> X, keeping DEAR / ONLINE BRIDGE / LOVE, GRAN because those
//    carry the grandma voice and the wifi motive. Final: 119 chars.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "DEAR, GRANDAD SAYS THE WIFI IS DOWN. IT IS NOT, I UNPLUGGED IT. " +
  "HE WAS WINNING AT ONLINE BRIDGE, GLOATING. LOVE, GRAN X";

const length = [...line].length;
if (length < 1 || length > 120) {
  throw new Error(`entry must be 1-120 chars, got ${length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
