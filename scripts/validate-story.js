// Validates the BhootVaani story graph (Kiro hook target).
const fs = require("fs");
const src = fs.readFileSync(__dirname + "/../story.js", "utf8");
const sandbox = { window: {} };
eval(src.replace("window.BHOOTVAANI_STORY", "sandbox.window.BHOOTVAANI_STORY"));
const S = sandbox.window.BHOOTVAANI_STORY;
const KNOWN_ITEMS = new Set(["torn_photo", "brass_key"]);
let errors = [];
if (!S.nodes[S.start]) errors.push("start node missing");
let endings = 0;
for (const [id, node] of Object.entries(S.nodes)) {
  if (!node.en || !node.hi) errors.push(id + ": missing bilingual narration");
  if (node.ending) { endings++; continue; }
  if (!node.choices || node.choices.length === 0) errors.push(id + ": dead end (no choices)");
  for (const c of node.choices || []) {
    if (!S.nodes[c.goto]) errors.push(id + "/" + c.id + ": target " + c.goto + " does not exist");
    if (!c.keywords || c.keywords.length === 0) errors.push(id + "/" + c.id + ": no voice keywords");
    if (!c.en || !c.hi) errors.push(id + "/" + c.id + ": missing bilingual label");
    if (c.requires && !KNOWN_ITEMS.has(c.requires)) errors.push(id + "/" + c.id + ": unknown item " + c.requires);
    if (c.effect && c.effect.item && !KNOWN_ITEMS.has(c.effect.item)) errors.push(id + "/" + c.id + ": grants unknown item");
  }
}
// Reachability from start
const seen = new Set([S.start]); const q = [S.start];
while (q.length) { const n = S.nodes[q.shift()]; for (const c of n.choices || []) if (!seen.has(c.goto)) { seen.add(c.goto); q.push(c.goto); } }
for (const id of Object.keys(S.nodes)) if (!seen.has(id)) errors.push(id + ": unreachable from start");
if (endings < 3) errors.push("need at least 3 endings, found " + endings);
if (errors.length) { console.error("STORY VALIDATION FAILED:\n" + errors.join("\n")); process.exit(1); }
console.log("Story graph OK: " + Object.keys(S.nodes).length + " nodes, " + endings + " endings, all reachable.");
