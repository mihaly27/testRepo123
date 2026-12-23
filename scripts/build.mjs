// Renders templates/index.njk with content/*.json into index.html.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import nunjucks from "nunjucks";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const load = (name) => JSON.parse(readFileSync(join(root, "content", `${name}.json`), "utf8"));

const env = new nunjucks.Environment(new nunjucks.FileSystemLoader(join(root, "templates")), {
  autoescape: true,
});

const html = env.render("index.njk", {
  home: load("home"),
  team: load("team"),
  references: load("references"),
});

writeFileSync(join(root, "index.html"), html);
console.log("index.html built");
