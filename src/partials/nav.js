export default function ({ _ }) {
  _("nav", () => {
    _("ul", { class: "flex gap-sm justify-center w-full" }, () => {
      _("li", () => {
        _("a", { href: "/" }, () => {
          _("text", "Home");
        });
      });
      _("li", () => {
        _("a", { href: "/musings" }, () => {
          _("text", "Musings");
        });
      });
      _("li", () => {
        _("a", { href: "/projects" }, () => {
          _("text", "Projects");
        });
      });
    });
  });
}
