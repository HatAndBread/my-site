export default function (_, root) {
  _("div", {}, () => {
    _("select", { id: "language-switcher" }, () => {
      _("option", { value: "en" }, "English");
      _("option", { value: "ja" }, "日本語");
    });
  });
  _("script", { defer: true, src: `${root}public/language-switcher.js` });
}
