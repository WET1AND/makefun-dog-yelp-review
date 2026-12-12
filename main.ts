// Dog's one-line Yelp review of its owner (<=199). Judge brief: rating+complaint+reason to return, one exact household detail, joke early, dog voice not human impression.
// v2/new line chosen by pairwise elimination over 7 candidates;
// see ../candidates.md for candidates and elimination reasons.
// Winning pattern: specific scene + numbers, ending twist, title = the line.
// Parent review: stars first for the Yelp frame, the $90 bed he then
// steals is the exact household detail, sausage is the reason to
// return, and "Rebooked" closes the review in one word. 172/199.
// The complaint list (diagonal sleeping, snoring, blanket theft)
// escalates like a real one-star rant, then the verdict flips:
// terrible hotel, excellent human. That flip is the whole joke,
// and it only works because the dog clearly plans to stay.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 199;
const review =
  "★★★★☆ He bought me a $90 orthopedic bed, then sleeps diagonally across mine; snores, steals the blanket, apologizes with sausage. Terrible hotel, excellent human. Rebooked.";
if (review.length > LIMIT) throw new Error("entry too long: " + review.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
console.log(review.length, review);
