export default function ({ _, meta, root }) {
  _("head", {}, () => {
    _("meta", { charset: "UTF-8" });
    _("meta", {
      name: "viewport",
      content: "width=device-width, initial-scale=1.0",
    });
    _("meta", { "http-equiv": "X-UA-Compatible", content: "ie=edge" });

    _("title", {}, () => {
      _("text", meta.title);
    });
    _("link", { rel: "stylesheet", href: `${root}public/style.css` });
    _("link", {
      rel: "icon",
      type: "image/x-icon",
      href: "/public/favicon.ico",
    });
  });
}
