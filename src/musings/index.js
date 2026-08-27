import Nav from "../partials/nav.js";
import musings from "./musings.js";

export default function (_) {
  _("header", { class: "flex column justify-center items-center" }, () => {
    _("h1", { dataJa: ja.title, dataEn: en.title }, en.title);
    Nav(_);
  });
  _("main", { class: "content" }, () => {
    musings.forEach((musing) => musing(_));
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
