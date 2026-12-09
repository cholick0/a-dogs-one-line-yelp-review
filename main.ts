import { mkdirSync, writeFileSync } from "node:fs";

// A dog's one-line Yelp review of the baby gate. The dog rates by
// smell, nose fit, and tail clearance — and the two stars were
// earned by the cat, not the gate.
const review =
  "★★☆☆☆ Baby gate: smells of snacks on the other side, my nose fits but I don't, zero tail clearance — two stars, both earned by the cat, who slips through like the hallway is hers.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
