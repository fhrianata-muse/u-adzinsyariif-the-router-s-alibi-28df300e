import { mkdirSync, writeFileSync } from "node:fs";

// The Router's Alibi — one line, the WiFi router's excuse for dropping the
// connection at the worst possible moment. Written fresh for this entry:
// the router waited for the worst moment on purpose, then blamed drama.
const LINE =
  'I waited until you said "I love you" for the first time, then dropped the call: some moments deserve a dramatic pause, and I am the drama.';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
