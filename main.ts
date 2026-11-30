import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One complete donut recipe for 1 kg of high-protein flour.
const LIMIT = 1000;
const text = [
  "HIGH-PROTEIN DONUTS (1 kg flour, about 24)",
  "Dough: 1000 g bread flour (13-14% protein), 14 g instant yeast, 120 g sugar, 3 eggs (150 g), 520 g whole milk at 30°C, 100 g soft butter, 18 g salt.",
  "1. Mix flour, sugar, yeast. Add milk and eggs; knead 6 min on low.",
  "2. Add salt, then butter in pieces; knead 8-10 min more until a thin windowpane stretches. Dough about 26°C.",
  "3. Cover; rise 60-75 min at 26°C until doubled.",
  "4. Roll 1.5 cm thick, cut 8 cm rings, set on oiled paper squares; proof 40-50 min until puffy.",
  "5. Fry at 175°C, 60-75 s per side, until deep golden; 4-5 at a time. Drain on a rack.",
  "Glaze A, vanilla: 300 g icing sugar, 60 ml milk, 1 tsp vanilla; dip while warm.",
  "Glaze B, cinnamon sugar: 200 g sugar, 2 tsp cinnamon; toss while hot.",
  "Tips: 1) Hold the oil at 170-180°C with a thermometer; cooler oil means greasy donuts. 2) Rest the dough 10 min before rolling so the strong gluten relaxes and rings keep their shape. 3) Fry when a fingertip dent springs back slowly.",
].join("\n");

const n = [...text].length;
if (!text.trim() || n > LIMIT) throw new Error(`entry is ${n} characters, limit ${LIMIT}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
