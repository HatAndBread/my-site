import Nav from "../partials/nav.js";

export default function (_) {
  _("header", { class: "flex column justify-center items-center" }, () => {
    _("h1", () => {
      _("text", "Projects");
    });
    Nav({ _ });
  });
}

export const meta = {
  title: "Projects - Joshua M. Hume",
};
