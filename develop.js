import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";

const BUILD = path.resolve("build");
const PORT = 8888;

let timer;

const compile = () => {
  execFile("node", ["compile.js"]);
};

execFile("npx", ["serve", BUILD, "-l", PORT]);

fs.watch("site", { recursive: true }, () => {
  console.log("✅  Site changed, recompiling...");
  clearTimeout(timer);
  timer = setTimeout(compile, 1000);
});
console.log("http://localhost:" + PORT);
