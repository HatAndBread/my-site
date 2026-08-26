import Nav from "../partials/nav.js";

export default function (_) {
  _("header", { class: "flex column justify-center items-center" }, () => {
    _("h1", () => {
      _("text", "Musings");
    });
    Nav({ _ });
  });
}

export const meta = {
  title: "Musings - Joshua M. Hume",
};
