import fs from "fs";
import path from "path";
import readline from "readline";

const ROOT = "./";
const SRC_PATH = path.join(ROOT, "site");
const IGNORE_DIRS = ["build", ".git", "site/partials"];

const paths = new Set();
const nonHtmlPaths = new Set();
const getPaths = (base) => {
  for (const file of getHtmlFiles(base)) paths.add(path.join(base, file));
  for (const file of getNotHtmlFiles(base))
    nonHtmlPaths.add(path.join(base, file));
  for (const directory of getDirectories(base)) {
    const next = path.join(base, directory);
    if (!IGNORE_DIRS.includes(next)) {
      getPaths(next);
    }
  }
};
getPaths(SRC_PATH);

const buildBase = "./build";
for (const htmlFilePath of paths) {
  const file = fs.createReadStream(htmlFilePath);
  const rl = readline.createInterface({ input: file });
  let newHtml = "";
  for await (const line of rl) {
    const partialText = await findPartial(line);
    if (partialText) {
      newHtml += partialText;
    } else {
      newHtml += line;
    }
  }
  const rawHtmlFilePath = htmlFilePath
    .split("/")
    .filter((_, i) => i)
    .join("/");

  const buildPath = path.join(buildBase, rawHtmlFilePath);
  fs.mkdirSync(path.dirname(buildPath), { recursive: true });
  fs.writeFileSync(buildPath, newHtml);
  console.log(`✅  Wrote html to ${buildPath}`);
}

for (const filePath of nonHtmlPaths) {
  const parts = filePath.split("/");
  parts.shift();
  const newPath = path.join(buildBase, parts.join("/"));
  fs.mkdirSync(path.dirname(newPath), { recursive: true });
  fs.copyFileSync(filePath, newPath);
  console.log(`✅  Copied ${filePath} to ${newPath}`);
}

async function findPartial(line) {
  const partialRegex = /^\s*\{\{\s*[^{}\s/]+\.js(?:\s+\{[^{}]*\})?\s*\}\}\s*$/;
  const result = line.match(partialRegex);
  if (!Array.isArray(result)) return false;
  const partialResult = result[0] || "";
  const fileRegex = /(?<=\{\{\s)[^{}\s/]+\.js/;
  const fileResult = partialResult.match(fileRegex);
  if (!Array.isArray(fileResult)) return false;
  const jsFile = fileResult[0];
  const argsRegex = /\{[^{}]*\}/;
  const argsJson = partialResult.match(argsRegex)?.[0];
  let args;
  if (argsJson) {
    try {
      args = JSON.parse(argsJson);
    } catch {
      console.warn("Unable to parse partial args!");
    }
  }
  let f;
  const modulePath = `./${SRC_PATH}/partials/${jsFile}`;
  try {
    const module = await import(modulePath);
    const maybeFunc = module.default;
    if (typeof maybeFunc !== "function")
      throw new Error("module has no default export!");
    f = maybeFunc;
  } catch (e) {
    console.warn({ e });
    console.warn(`Unable to load module: ${modulePath}`);
  }
  let finalResult = "";
  try {
    finalResult = f(args);
  } catch {
    console.warn("Error calling partial function");
  }
  if (finalResult) {
    return finalResult;
  }
  return false;
}

function getDirectories(srcpath) {
  return fs.readdirSync(srcpath).filter((file) => {
    return fs.statSync(path.join(srcpath, file)).isDirectory();
  });
}

function getHtmlFiles(srcpath) {
  const files = fs.readdirSync(srcpath);
  return files.filter((file) => {
    return file === "index.html";
  });
}

function getNotHtmlFiles(srcpath) {
  const files = fs.readdirSync(srcpath);
  return files.filter((file) => {
    return (
      file !== "index.html" &&
      !fs.statSync(path.join(srcpath, file)).isDirectory()
    );
  });
}
