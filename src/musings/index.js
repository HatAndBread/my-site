import Nav from "../partials/nav.js";
import Article from "./article.js";
import musings from "./musings.js";

export default function (_) {
  _("header", { class: "flex column justify-center items-center" }, () => {
    _("h1", { dataJa: ja.title, dataEn: en.title }, en.title);
    Nav(_, {
      homeHref: "../",
      musingsHref: "./",
      projectsHref: "../projects",
    });
  });
  _("main", { class: "content" }, () => {
    Object.values(musings).forEach((musing) => {
      Article(_, musing);
    });
  });
}

const en = {
  title: "Musings",
};

const ja = {
  title: "言葉",
};

export const meta = {
  title: "Musings - Joshua M. Hume",
};
