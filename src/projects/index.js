import Nav from "../partials/nav.js";

export default function (_) {
  _("header", { class: "flex column justify-center items-center" }, () => {
    _("h1", { dataJa: ja.title, dataEn: en.title }, en.title);
    Nav(_, meta.root);
  });
}

const en = {
  title: "Projects",
};

const ja = {
  title: "プロジェクト",
};

export const meta = {
  title: "Projects - Joshua M. Hume",
  root: "../",
};
