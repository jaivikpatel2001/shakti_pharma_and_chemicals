// Launch gate: fails while anything on the site is still made up. See src/lib/sample.ts.
import { readdirSync, readFileSync } from "node:fs";

const read = (path) => {
  const name = path.split("/").at(-1);
  const code = readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, " "));
  const line = (index) => `${name}:${code.slice(0, index).split("\n").length}`;
  // A flag on a whole block is reported under the closest name, label or title above it.
  const owner = (index) => [...code.slice(0, index).matchAll(/(?:name|label|title): "([^"]+)"/g)].at(-1)?.[1] ?? "see file";
  const find = (pattern, say) => [...code.matchAll(pattern)].map((m) => `${line(m.index)} ${say(m)}`);
  return [
    ...find(/\bsample\((?:"((?:[^"\\]|\\.)*)"|([\d.]+)|\[)/g, ([, text, number]) => `Sample: ${text ?? number ?? "the whole list"}`),
    ...find(/sample: true/g, (m) => `Sample block: ${owner(m.index)}`),
    ...find(/standIn\("[^"]+", "([^"]+)"/g, (m) => `Stand-in photo: ${m[1]}`),
    ...find(/draftOnly\("[^"]+", "([^"]+)"/g, (m) => `Generated picture, needs a real photo: ${m[1]}`),
  ];
};

const open = [
  ...["src/config/site.ts", ...readdirSync("src/content").map((file) => `src/content/${file}`)].flatMap(read),
  ...(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ? [] : ["WhatsApp number missing: set NEXT_PUBLIC_WHATSAPP_NUMBER here and in Vercel"]),
  ...(readFileSync("src/config/site.ts", "utf8").includes("draft: true") ? ["site.draft is still true, so search engines are blocked"] : []),
];

if (open.length) {
  console.error(open.map((item) => `- ${item}`).join("\n"));
  console.error(`\n${open.length} items left before launch.`);
  process.exit(1);
}
console.log("Content is complete.");
