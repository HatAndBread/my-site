import fs from "fs";
import path from "path";
import App from "./lib.js";
import Layout from "./layout.js";

const SRC_PATH = "./src";
const OUTPUT_PATH = "./output";

const pagePaths = new Set();
const getPaths = (base) => {
  for (const file of getJsIndexFiles(base)) {
    pagePaths.add(path.join(base, file));
  }
  for (const directory of getDirectories(base)) {
    const next = path.join(base, directory);
    getPaths(next);
  }
};
getPaths(SRC_PATH);

for (const pagePath of pagePaths) {
  const module = await import(`./${pagePath}`);
  const maybeFunc = module.default;
  if (typeof maybeFunc !== "function") {
    throw new Error("module has no default export!");
  }

  const root = getRoot(pagePath);
  const meta = module.meta;
  const { _, getTemplate } = App();
  Layout({ _, meta, children: maybeFunc, root });

  const result = getTemplate();
  const outputPath = srcPathToOutputPath(pagePath);

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, result);
  console.log(`✅  Wrote html to ${outputPath}`);
}
fs.cpSync("public/", path.join(OUTPUT_PATH, "public"), { recursive: true });

/*
Helpers
*/

function srcPathToOutputPath(srcPath) {
  const relativePath = path.relative(SRC_PATH, srcPath);
  return path.join(OUTPUT_PATH, relativePath).replace(".js", ".html");
}

function getDirectories(srcpath) {
  return fs.readdirSync(srcpath).filter((file) => {
    return fs.statSync(path.join(srcpath, file)).isDirectory();
  });
}

function getJsIndexFiles(srcpath) {
  return fs.readdirSync(srcpath).filter((file) => file === "index.js");
}

function getRoot(pagePath) {
  const nesting = pagePath.split("/").length;

  return nesting <= 2
    ? "./"
    : [...new Array(nesting - 2)].map(() => "../").join("");
}
