import fs from "fs";
import { marked } from "../utils/marked.js";

function musingsAsHtml() {
  try {
    const musings = {};
    fs.readdirSync("./src/musings/articles").forEach((file) => {
      const words = file.split("_");
      const extensions = file.split(".");
      const language = extensions[extensions.length - 2];
      const options = {
        year: "numeric",
        month: "short",
        day: "numeric",
      };
      const rawDate = words[0];
      const date = new Date(rawDate).toLocaleDateString(
        language === "ja" ? "ja-JP" : "en-US",
        options,
      );
      musings[rawDate] ||= {
        ja: {},
        en: {},
      };

      const markdown = fs.readFileSync(
        `./src/musings/articles/${file}`,
        "utf8",
      );
      const html = marked(markdown)
        .replaceAll("&", "&amp;")
        .replaceAll('"', "&quot;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");

      console.log({ html });
      const title = file
        .split(".")
        .shift()
        .split("_")
        .toSpliced(0, 1)
        .join(" ");
      musings[rawDate][language] = {
        title,
        html,
        date,
      };
    });
    return musings;
  } catch (err) {
    console.error(`Unable to parse musings file`);
    console.error(err);
  }
}

const musings = musingsAsHtml();

export default musings;
