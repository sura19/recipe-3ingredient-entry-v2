// Recipe v2 for the make.fun 3-ingredient bounty.
// Node stdlib only, no network: writes the single recipe line to
// /output/entry.txt, ignoring stdin and the environment.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Exactly 159 characters, no trailing newline: three named ingredients
// (lamb chops, anchovy fillets, rosemary) plus the elevating trick —
// anchovies dissolved into the pan juices so they deepen the lamb
// without tasting of fish.
const LINE =
  "8 lamb chops, 4 anchovy fillets, rosemary: render fat rim 4 min till crisp, sear pink, dissolve anchovies + rosemary in pan juices — no fish, just deeper lamb.";

// The gate only judges UTF-8 text of 1-160 characters that is not only
// whitespace, so refuse to leave an invalid entry behind.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error("entry line fails the 1-160 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and confirm the file on disk is exactly the intended line.
if (readFileSync("/output/entry.txt", "utf8") !== LINE) {
  throw new Error("output entry.txt does not match the entry line");
}
