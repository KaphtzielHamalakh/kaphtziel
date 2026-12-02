import fs from "node:fs";
import vm from "node:vm";
import { legacyWords, decodeLegacyWord } from "../src/legacy.js";
const context = { window: {} };
context.window = context;
vm.createContext(context);
vm.runInContext(fs.readFileSync("public/data/core.js", "utf8"), context);
for (const f of fs.readdirSync("public/data/text"))
  vm.runInContext(fs.readFileSync("public/data/text/" + f, "utf8"), context);
const values = Object.values(context.TT_TEXT).flat(3);
const exercises = JSON.parse(
  fs.readFileSync("public/data/legacy-exercises.json", "utf8"),
);
for (const table of Object.values(context.TT_NAMES)) {
  const names = Object.entries(table).map(([id, v]) => ({
    id,
    hebrew_translit: v[1],
  }));
  values.push(...Object.values(table).map((v) => decodeLegacyWord(v[1]).text));
  for (const text of Object.values(exercises))
    values.push(...legacyWords(text, names).map((w) => w.text));
}
const clusters = new Set(
  values.flatMap(
    (s) =>
      String(s)
        .normalize("NFD")
        .match(/[א-ת][\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]*/gu) ||
      [],
  ),
);
process.stdout.write(JSON.stringify([...clusters]));
