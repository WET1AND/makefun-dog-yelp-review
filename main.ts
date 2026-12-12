// Dog's one-line Yelp review of its owner (<=199). Judge brief: fresh
// laugh, dog voice end to end (animal reasoning, not a human impression),
// pinned to one household, Yelp rating + verdict, joke early.
// v2 iteration: v1 (orthopedic-bed list, 172 chars) ranked 3209/3906 —
// too listy, verdict in a human reviewer's voice. Parent agrees: one
// doorbell scene, dog-pack logic, crusts as the reason to stay. v2 pairwise
// elimination over 8 new candidates; see ../candidates-v2.md.
// One scene only: the dog judges its owner as a failed fellow guard dog
// (joke in the first five words), £18 is the exact household detail,
// shared crusts are the reason to return, "Staying anyway" is the
// verdict. 151/199.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 199;
const review =
  "★★★☆☆ Worst guard dog I know: doorbell rings, I bark intruder, he opens the door and pays the man £18 for pizza. Staying anyway — he shares the crusts.";
if (review.length > LIMIT) throw new Error("entry too long: " + review.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
console.log(review.length, review);
