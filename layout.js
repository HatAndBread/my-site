import Head from "./head.js";
import LanguageSwitcher from "./src/partials/language-switcher.js";

export default function ({ _, values, children }) {
  _("doctype");
  _("html", { lang: "en", style: { fontSize: "14px" } }, () => {
    Head({ _, values: { title: values.meta.title || "Joshua M. Hume" } });
    _("body", { style: { padding: "2rem", fontFamily: "monospace" } }, () => {
      LanguageSwitcher(_);
      children(_);
    });
  });
}
