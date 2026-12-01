import { mkdirSync, writeFileSync } from "node:fs";

const review = `One star. Free air, free sun, free water — the locals still found a way to put all three behind a paywall.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(`Wrote /output/entry.txt (${review.length} characters)`);
