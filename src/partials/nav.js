export default function (_) {
  _("nav", () => {
    _("ul", { class: "flex gap-0-5 justify-center w-full unstyled-ul" }, () => {
      _("li", () => {
        _("a", { href: "/", dataJa: ja.home, dataEn: en.home }, en.home);
      });
      _("li", () => {
        _(
          "a",
          {
            href: "projects",
            dataJa: ja.projects,
            dataEn: en.projects,
          },
          en.projects,
        );
      });
      _("li", () => {
        _(
          "a",
          { href: "musings", dataJa: ja.musings, dataEn: en.musings },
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
