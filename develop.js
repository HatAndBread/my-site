import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";

const BUILD = path.resolve("output");
const PORT = 8888;

let timer;

const compile = () => {
  execFile("node", ["compile.js"], (err, _, stdErr) => {
    if (err || stdErr) {
      console.error(err || stdErr);
      return;
    }
  });
};
compile();

execFile("npx", ["serve", BUILD, "-l", PORT]);

fs.watch(".", { recursive: true }, (_, filename) => {
  if (filename?.startsWith("output/")) return;
  console.log("✅  Site changed, recompiling...");
  clearTimeout(timer);
  timer = setTimeout(compile, 1000);
});
console.log("http://localhost:" + PORT);
