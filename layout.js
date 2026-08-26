import Head from "./head.js";
export default function ({ _, values, children }) {
  _("doctype");
  _("html", { lang: "en" }, () => {
    Head({ _, values: { title: values.meta.title || "Joshua M. Hume" } });
    _("body", {}, () => {
      children(_);
    });
  });
}
