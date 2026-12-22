// Launch gate: fails while any placeholder is still waiting for a company fact.
import { readFileSync } from "node:fs";

const home = readFileSync("src/content/home.ts", "utf8");
const site = readFileSync("src/config/site.ts", "utf8");
const navigation = readFileSync("src/config/navigation.ts", "utf8");

const code = home.replace(/\/\*[\s\S]*?\*\//g, "");
const open = [
  ...[...code.matchAll(/"[^"\n]*(\[[^\]"\n]+\])[^"\n]*"/g)].map((m) => `Text to confirm: ${m[1]}`),
  // Each flag is reported under the closest name, label or title above it.
  ...[...code.matchAll(/sample: true/g)].map((m) => `Sample fact: ${[...code.slice(0, m.index).matchAll(/(?:name|label|title): "([^"]+)"/g)].at(-1)[1]}`),
  ...[...code.matchAll(/standIn\("[^"]+", "([^"]+)"/g)].map((m) => `Stand-in photo: ${m[1]}`),
  ...(code.includes("standIn: true") ? ["Hero film is still the 3D stand-in"] : []),
  ...[...site.matchAll(/^ {2}(email|phone|whatsapp|address): ""/gm)].map((m) => `Contact detail missing: ${m[1]}`),
  ...[...site.matchAll(/^ {2}(email|phone): "[^"]*(?:example\.com|00000)[^"]*"/gm)].map((m) => `Sample contact detail: ${m[1]}`),
  ...[...site.matchAll(/label: "([^"]+)", href: ""/g)].map((m) => `Social link missing: ${m[1]}`),
  ...[...navigation.matchAll(/^ {2}(\w+): null/gm)].map((m) => `Page not built: ${m[1]}`),
  ...(site.includes("draft: true") ? ["site.draft is still true, so search engines are blocked"] : []),
];

if (open.length) {
  console.error(open.map((line) => `- ${line}`).join("\n"));
  console.error(`\n${open.length} items left before launch.`);
  process.exit(1);
}
console.log("Content is complete.");
