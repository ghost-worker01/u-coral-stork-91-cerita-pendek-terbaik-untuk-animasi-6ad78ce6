import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// "The Sound Collector" — a short story for AI animation (<=1000 characters).
// Mrs. Hartini, 71, records her condemned apartment block's sounds in jam
// jars and gives them to the new tower's families, so the old building lives on.
const story = `Mrs. Hartini, 71, lives on the 14th floor of the last old block on Jalan Sudirman. Every morning she presses a glass jam jar to the wall and records the building breathing: the lift's groan, the baby on floor three, the satay cart clattering below. The city is tearing the block down in nine days, so she records faster — the dripping tap on floor nine, the guard's evening whistle, her own kettle at dawn. On the last morning, the first hammer falls. She does not keep the jars. She carries them across the street to the new glass tower and presses one into every new family's hands. "So your home already has a sound," she says. At dusk the old block falls. Across the street, a hundred windows glow, and the new tower hums with the lift, the baby, the cart — the whole building, still alive.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, story, { encoding: "utf8" });
chmodSync(outPath, 0o644);
