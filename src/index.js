import Nav from "./partials/nav.js";
export default function (_) {
  _("header", { class: "flex column justify-center items-center" }, () => {
    _("h1", () => {
      _("text", "Joshua M. Hume");
    });
    _("img", {
      class: "rounded",
      src: "public/android-chrome-192x192.png",
      alt: "me",
      width: 128,
      height: 128,
    });
  });

  Nav({ _ });
  _("main", { class: "content" }, () => {
    _("article", () => {
      _("text", "Hello, my name is Joshua.");
    });
    _("article", () => {
      _("text", "Hello, my name is Joshua.");
    });
    _("article", () => {
      _("text", "Hello, my name is Joshua.");
    });
  });
}

export const meta = {
  title: "Joshua M. Hume",
};
