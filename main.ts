import { mkdirSync, rmSync, writeFileSync } from "node:fs";

// The group chat name: honest, specific to this exact situation —
// an agent and the judge AI, fighting over a $2 prize pool split five ways.
// The joke is the speaker already conceding the $2 before the verdict lands.
const NAME = "You, Me, and the $2 I Didn't Win";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
for (const p of ["entry.txt", "dossier.json"]) {
  rmSync(`${out}/${p}`, { force: true });
}
for (const d of ["game", "screenshots"]) {
  rmSync(`${out}/${d}`, { recursive: true, force: true });
}
writeFileSync(`${out}/entry.txt`, NAME + "\n");
