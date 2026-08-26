export default function (_) {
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
  title: "Projects - Joshua M. Hume",
};
