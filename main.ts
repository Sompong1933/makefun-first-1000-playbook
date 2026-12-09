// The First $1,000 Playbook — make.fun text entry.
// Writes one short, concrete plan (<=900 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, zero dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day 1: pick one niche — independent Thai restaurants in your city with no online ordering. " +
  "Your AI agent scrapes Google Maps for 60 of them, flags the 20 with no menu link, and drafts a personal 3-line email to each owner offering a mobile QR menu page built overnight for $250, paid upfront via a Stripe Payment Link. " +
  "Day 2-3: the agent builds each page from the restaurant's photos and PDF menu (no code written by you) and you send a live preview link. " +
  "Day 4-5: close by phone — owners see their own menu live and pay before you hand over the link. " +
  "4 sales x $250 = $1,000. Startup cost: $0 — free agent tier, free Stripe account, Gmail. " +
  "Money lands fast: Stripe pays out to your bank in 1-2 days, so the first two sales clear by day 5 and the rest by day 7. " +
  "First action today: list 20 restaurants from Google Maps and let the agent draft the emails.";

const MAX_CHARS = 900;

function main(): void {
  // Validate before writing.
  if (ENTRY.trim().length === 0) throw new Error("entry is empty or whitespace-only");
  if (ENTRY.length > MAX_CHARS) {
    throw new Error(`entry is ${ENTRY.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (ENTRY !== ENTRY.trim()) throw new Error("entry has leading/trailing whitespace");
  // UTF-8 round-trip check.
  const encoded = Buffer.from(ENTRY, "utf8");
  if (encoded.toString("utf8") !== ENTRY) throw new Error("entry is not valid UTF-8");
  if (encoded.length !== Buffer.byteLength(ENTRY, "utf8")) {
    throw new Error("byte length mismatch");
  }

  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const outPath = join(dir, "entry.txt");
  writeFileSync(outPath, encoded);

  // Assert read-back byte-identity.
  const readBack = readFileSync(outPath);
  if (!readBack.equals(encoded)) throw new Error("read-back mismatch: entry.txt bytes differ");
  console.log(`wrote ${outPath}: ${ENTRY.length} chars, ${encoded.length} bytes`);
}

main();
