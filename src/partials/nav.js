export default function (_, root) {
  _("nav", () => {
    _("ul", { class: "flex gap-0-5 justify-center w-full unstyled-ul" }, () => {
      _("li", () => {
        _("a", { href: `${root}`, dataJa: ja.home, dataEn: en.home }, en.home);
      });
      _("li", () => {
        _(
          "a",
          {
            href: `${root}projects`,
            dataJa: ja.projects,
            dataEn: en.projects,
          },
          en.projects,
        );
      });
      _("li", () => {
        _(
          "a",
          { href: `${root}musings`, dataJa: ja.musings, dataEn: en.musings },
          en.musings,
        );
      });
    });
  });
}

const en = {
  home: "Home",
  musings: "Musings",
  projects: "Projects",
};
const ja = {
  home: "ホーム",
  musings: "ことば",
  projects: "プロジェクト",
};
