// One Sentence, One Unpopular Truth — entry program.
//
// Writes exactly one sentence to /output/entry.txt: a brutally honest,
// slightly unpopular truth about work that everyone quietly agrees with.
// The file called final_final_v2 is never final — every worker has lived
// it, nobody admits the naming ritual is a lie, and the line is short
// enough to repeat from memory.
// Gate: the output is UTF-8 text, 46 characters, one sentence, not only
// whitespace — inside the competition's 1–200 character gate, with no
// trailing newline and no second sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "The file called final_final_v2 is never final.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
