export default function (_) {
  _("header", {}, () => {
    _("h1", {}, () => {
      _("text", "Joshua M. Hume");
    });
  });
  _("div", { class: "x", id: "y" }, () => {
    _("article", { id: "hello" }, () => {
      _("text", "hello");
      _("div", {}, () => {
        _("text", "hello2");
        _("img", { src: "https://example.com/image.png" });
        _("br");
      });
    });
  });
}

export const meta = {
  title: "Joshua M. Hume",
};
