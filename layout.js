import Head from "./head.js";
import LanguageSwitcher from "./src/partials/language-switcher.js";
import colors from "./src/utils/colors.js";

export default function ({ _, values, children }) {
  _("doctype");
  _("html", { lang: "en", style: { fontSize: "14px" } }, () => {
    Head({ _, values: { title: values.meta.title || "Joshua M. Hume" } });
    _(
      "body",
      {
        style: {
          padding: "2rem",
          fontFamily: "monospace",
          backgroundColor: colors.background,
          color: colors.text,
        },
      },
      () => {
        LanguageSwitcher(_);
        children(_);
      },
    );
  });
}
