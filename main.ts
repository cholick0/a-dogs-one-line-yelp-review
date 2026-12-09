import { mkdirSync, writeFileSync } from "node:fs";

// A dog's one-line Yelp review. The dog rates by floor temperature,
// smell, and snack compensation — in that order.
const review =
  "★★☆☆☆ The vet's office: floor too cold, smelled of other dogs' worst days, staff said 'good boy' then stole my dignity with a thermometer — two stars, both for the cheese they paid me to forget.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
