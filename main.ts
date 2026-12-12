// Your Wallet the Day After Payday: One Honest Line
// The wallet speaks for itself, the morning after the salary landed.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised for specificity: the exact amount left, the exact receipt,
// and the exact promise the landlord keeps rereading.
const confession =
  "Yesterday I was a whole salary; today I'm Rp23.500, a minimarket receipt for 'essentials' (snacks), and my fourth 'besok ya, Pak' — tomorrow, promise — to the landlord.";

if (confession.length > 200) {
  throw new Error(`line is ${confession.length} characters, over the 200 limit`);
}
if (confession.includes("\n")) {
  throw new Error("the wallet gets one line, not a speech");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", confession + "\n", "utf8");
console.log(confession);
console.log(`(${confession.length}/200 characters)`);
